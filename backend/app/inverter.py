from datetime import datetime, timezone

from pysolarmanv5 import PySolarmanV5

from app.config import settings
from app.registers import Register
from app.schemas import (
    BatteryData,
    DailyEnergyData,
    SolarData,
    GridData,
    LoadData,
    Telemetry,
    InverterData
)
from app.diagnostics import (
    INVERTER_STATES,
    ALARM_DESCRIPTIONS,
    FAULT_DESCRIPTIONS,
    decode_alerts,
)


class DeyeClient:

    def __init__(self):
        self._client = None

    def connect(self):
        if self._client is not None:
            return

        self._client = PySolarmanV5(
            address=settings.deye_host,
            serial=settings.deye_serial,
            port=settings.deye_port,
            mb_slave_id=settings.deye_slave_id,
            socket_timeout=settings.deye_timeout,
        )

    def disconnect(self):
        client = self._client
        self._client = None

        if client is not None:
            client.disconnect()

    @staticmethod
    def _signed(value: int) -> int:
        return value - 65536 if value >= 32768 else value

    def _read(
        self,
        start: int,
        end: int,
    ) -> dict[int, int]:

        self.connect()

        quantity = end - start + 1

        values = self._client.read_holding_registers(
            register_addr=int(start),
            quantity=quantity,
        )

        if len(values) != quantity:
            raise ValueError("Incomplete register response")

        return {
            start + index: value
            for index, value in enumerate(values)
        }

    @staticmethod
    def _temperature(value: int) -> float | None:
        temperature = (value - 1000) / 10

        # Application-level plausibility check
        if not -20 <= temperature <= 150:
            return None

        return temperature

    def read_telemetry(self) -> Telemetry:

        registers = {}

        registers.update(self._read(59, 59))
        registers.update(self._read(70, 91))
        registers.update(self._read(101, 108))
        registers.update(self._read(150, 150))
        registers.update(self._read(169, 194))

        # Battery

        battery_power = self._signed(
            registers[Register.BATTERY_POWER]
        )

        battery_current = self._signed(
            registers[Register.BATTERY_CURRENT]
        ) / 100

        battery_soc = registers[Register.BATTERY_SOC]

        if not 0 <= battery_soc <= 100:
            raise ValueError("Invalid battery SOC")

        if battery_power < -20:
            battery_status = "CHARGING"
        elif battery_power > 20:
            battery_status = "DISCHARGING"
        else:
            battery_status = "IDLE"

        battery = BatteryData(
            soc=battery_soc,
            soh=None,
            temperature=(
                registers[Register.BATTERY_TEMPERATURE] - 1000
            ) / 10,
            voltage=registers[Register.BATTERY_VOLTAGE] / 100,
            current=battery_current,
            power=battery_power,
            input_power=max(0, -battery_power),
            output_power=max(0, battery_power),
            status=battery_status,
        )

        # Solar

        pv1 = registers[Register.PV1_POWER]
        pv2 = registers[Register.PV2_POWER]

        solar = SolarData(
            power=pv1 + pv2,
            pv1_power=pv1,
            pv2_power=pv2,
        )

        # Grid

        grid_power = self._signed(
            registers[Register.GRID_POWER]
        )

        grid = GridData(
            voltage=registers[Register.GRID_VOLTAGE] / 10,
            power=grid_power,
            import_power=max(0, grid_power),
            export_power=max(0, -grid_power),
            frequency=registers[Register.GRID_FREQUENCY] / 100,
            relay_closed=registers[Register.GRID_RELAY] == 1,
            daily_import=registers[Register.GRID_DAILY_IMPORT] / 10,
            daily_export=registers[Register.GRID_DAILY_EXPORT] / 10,
        )

        # Load
        load = LoadData(
            power=self._signed(
                registers[Register.LOAD_POWER]
            ),
        )

        daily_energy = DailyEnergyData(
            solar_generation=(
                registers[Register.SOLAR_DAILY_ENERGY] / 10
            ),
            load_consumption=(
                registers[Register.LOAD_DAILY_ENERGY] / 10
            ),
            battery_charge=(
                registers[Register.BATTERY_DAILY_CHARGE] / 10
            ),
            battery_discharge=(
                registers[Register.BATTERY_DAILY_DISCHARGE] / 10
            ),
            grid_import=(
                registers[Register.GRID_DAILY_IMPORT] / 10
            ),
            grid_export=(
                registers[Register.GRID_DAILY_EXPORT] / 10
            ),
        )

        alarm_words = [
            registers[Register.ALARM_WORD_1],
            registers[Register.ALARM_WORD_2],
        ]

        fault_words = [
            registers[Register.FAULT_WORD_1],
            registers[Register.FAULT_WORD_2],
            registers[Register.FAULT_WORD_3],
            registers[Register.FAULT_WORD_4],
        ]

        inverter = InverterData(
            status=INVERTER_STATES.get(
                registers[Register.INVERTER_STATUS],
                "UNKNOWN",
            ),
            dc_temperature=self._temperature(
                registers[Register.DC_TEMPERATURE]
            ),
            ac_temperature=self._temperature(
                registers[Register.AC_TEMPERATURE]
            ),
            active_alarms=decode_alerts(
                alarm_words,
                ALARM_DESCRIPTIONS,
                "A",
            ),
            active_faults=decode_alerts(
                fault_words,
                FAULT_DESCRIPTIONS,
                "F",
            ),
            alarm_words=alarm_words,
            fault_words=fault_words,
        )

        return Telemetry(
            timestamp=datetime.now(timezone.utc),
            daily_energy=daily_energy,
            battery=battery,
            solar=solar,
            grid=grid,
            load=load,
            inverter=inverter,
        )
