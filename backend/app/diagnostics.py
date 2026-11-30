from app.schemas import InverterAlert


INVERTER_STATES = {
    0: "STANDBY",
    1: "SELF_TEST",
    2: "NORMAL",
    3: "ALARM",
    4: "FAULT",
}


ALARM_DESCRIPTIONS = {
    1: "Fan malfunction",
    2: "Grid phase abnormality",
    3: "Meter communication error",
    30: "Battery connection lost",
    31: "Parallel communication issue",
}


FAULT_DESCRIPTIONS = {
    6: "DC/DC soft-start error",
    9: "Auxiliary power supply error",
    12: "Operating mode changed",
    17: "AC overcurrent",
    18: "Integrated protection fault",
    19: "DC overcurrent",
    22: "AC leakage current detected",
    63: "Excessive inverter temperature",
}


def decode_alerts(
    words: list[int],
    descriptions: dict[int, str],
    prefix: str,
) -> list[InverterAlert]:

    alerts = []

    for word_index, word in enumerate(words):
        for bit_index in range(16):

            if not (word & (1 << bit_index)):
                continue

            bit = word_index * 16 + bit_index

            alerts.append(
                InverterAlert(
                    code=f"{prefix}{bit:02d}",
                    description=descriptions.get(
                        bit,
                        f"Unmapped {prefix} bit {bit}",
                    ),
                    bit=bit,
                )
            )

    return alerts
