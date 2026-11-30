import time
from datetime import datetime
from pysolarmanv5 import PySolarmanV5

logger = PySolarmanV5(
    address="192.168.0.84",
    serial=int(input("Logger serial number: ")),
    port=8899,
    mb_slave_id=1,
    socket_timeout=10,
    auto_reconnect=True
)


def signed(value):
    return value - 65536 if value >= 32768 else value


try:
    while True:
        try:
            registers = logger.read_holding_registers(
                register_addr=182,
                quantity=10
            )

            data = {
                "timestamp": datetime.now().isoformat(),
                "battery_soc": registers[2],
                "battery_voltage": registers[1] / 100,
                "battery_temperature": (registers[0] - 1000) / 10,
                "pv1_power": registers[4],
                "pv2_power": registers[5],
                "battery_power": signed(registers[8]),
                "battery_current": signed(registers[9]) / 100
            }

            print(data)

        except Exception as e:
            print("Polling failed:", e)

        time.sleep(5)

except KeyboardInterrupt:
    pass

finally:
    logger.disconnect()
