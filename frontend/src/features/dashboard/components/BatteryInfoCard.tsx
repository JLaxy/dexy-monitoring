import { Card, Text } from "@mantine/core";
import { BatteryDomain } from "../../solar/domain/battery.domain";
import { InfoEntry } from "./InfoEntry";
import type { Telemetry } from "../../solar/domain/solar.domain";
import { InverterDataFormatter } from "../../solar/utils/inverterDataFormatter.util";

export default function BatteryInfoCard({ data }: { data: Telemetry | null }) {
  const { icon: BatteryIcon, color: batteryColor } = BatteryDomain.getConfig(
    data?.battery.soc ?? 0,
    data?.battery.status === "CHARGING",
  );

  const batterySOC = InverterDataFormatter.formatPercentage(data?.battery.soc ?? 0);
  const charging = InverterDataFormatter.formatPower(data?.battery.input_power ?? 0);
  const discharging = InverterDataFormatter.formatPower(data?.battery.output_power ?? 0);
  const voltage = InverterDataFormatter.formatVoltage(data?.battery.voltage ?? 0);
  const current = InverterDataFormatter.formatCurrent(data?.battery.current ?? 0);
  const temp = InverterDataFormatter.formatTemperature(data?.battery.temperature ?? 0);

  return (
    <Card withBorder>
      <div className="flex items-center gap-4">
        <BatteryIcon width="7rem" height="6rem" color={batteryColor} viewBox="2 5 20 14" />
        <div>
          <Text fw={600} size="3xl">
            {batterySOC}
          </Text>
          <Text c="dimmed" size="sm">
            {data?.battery.status}
          </Text>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center">
          <InfoEntry label="Charging" value={charging} />
          <InfoEntry label="Discharging" value={discharging} />
        </div>
        <div className="flex items-center">
          <InfoEntry label="Voltage" value={voltage} />
          <InfoEntry label="Current" value={current} />
        </div>
        <InfoEntry label="Temperature" value={temp} />
      </div>
    </Card>
  );
}
