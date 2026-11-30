from datetime import datetime
from typing import Literal

from pydantic import BaseModel, computed_field


class BatteryData(BaseModel):
    soc: int
    soh: float | None = None
    temperature: float
    voltage: float
    current: float
    power: int
    input_power: int
    output_power: int
    status: Literal["CHARGING", "DISCHARGING", "IDLE"]


class SolarData(BaseModel):
    power: int
    pv1_power: int
    pv2_power: int


class GridData(BaseModel):
    voltage: float
    power: int
    import_power: int
    export_power: int
    frequency: float
    relay_closed: bool
    daily_import: float
    daily_export: float


class LoadData(BaseModel):
    power: int


class InverterAlert(BaseModel):
    code: str
    description: str
    bit: int


class InverterData(BaseModel):
    status: str
    dc_temperature: float | None
    ac_temperature: float | None
    active_alarms: list[InverterAlert]
    active_faults: list[InverterAlert]
    alarm_words: list[int]
    fault_words: list[int]


class DailyEnergyData(BaseModel):
    solar_generation: float
    load_consumption: float
    battery_charge: float
    battery_discharge: float
    grid_import: float
    grid_export: float

    @computed_field
    @property
    def direct_solar_usage(self) -> float:
        return round(
            max(
                0,
                self.solar_generation
                - self.battery_charge
                - self.grid_export
            ),
            2,
        )


class Telemetry(BaseModel):
    timestamp: datetime
    battery: BatteryData
    solar: SolarData
    grid: GridData
    load: LoadData
    inverter: InverterData
    daily_energy: DailyEnergyData


class SolarStatus(BaseModel):
    online: bool = False
    stale: bool = True
    data: Telemetry | None = None
    error: str | None = None
