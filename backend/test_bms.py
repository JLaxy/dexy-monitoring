from pysolarmanv5 import PySolarmanV5

from app.config import settings


def signed(value: int) -> int:
    return value - 65536 if value >= 32768 else value


BLOCKS = [
    (0, 20),
    (59, 1),
    (70, 19),
    (90, 2),
    (101, 8),
    (150, 1),
    (169, 26),
]


client = PySolarmanV5(
    address=settings.deye_host,
    serial=settings.deye_serial,
    port=settings.deye_port,
    mb_slave_id=settings.deye_slave_id,
    socket_timeout=settings.deye_timeout,
)


try:
    for start, quantity in BLOCKS:
        print(f"\nRegisters {start}-{start + quantity - 1}")

        try:
            values = client.read_holding_registers(
                register_addr=start,
                quantity=quantity,
            )

            print(
                f"{'Register':<12}"
                f"{'Unsigned':<12}"
                f"{'Signed':<12}"
                f"{'Hex':<12}"
            )

            for index, value in enumerate(values):
                print(
                    f"{start + index:<12}"
                    f"{value:<12}"
                    f"{signed(value):<12}"
                    f"0x{value:04X}"
                )

        except Exception as exc:
            print(f"Read failed: {exc}")

finally:
    client.disconnect()
