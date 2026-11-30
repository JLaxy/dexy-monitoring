from pysolarmanv5 import PySolarmanV5

logger = PySolarmanV5(
    address="192.168.0.84",
    serial=int(input("Logger serial number: ")),
    port=8899,
    mb_slave_id=1,
    socket_timeout=10
)

try:
    result = logger.read_holding_registers(
        register_addr=184,
        quantity=1
    )

    print("Raw result:", result)
    print("Battery SOC:", result[0], "%")

finally:
    logger.disconnect()
