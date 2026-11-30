import { Card, Text } from "@mantine/core";
import { IconHomeBolt, IconPlug, IconSunHigh, type ReactNode } from "@tabler/icons-react";
import { BatteryDomain } from "../../solar/domain/battery.domain";
import type { Telemetry } from "../../solar/domain/solar.domain";
import { InverterDataFormatter } from "../../solar/utils/inverterDataFormatter.util";

export default function SummaryCard({ data }: { data: Telemetry | null }) {
  const { icon: BatteryIcon, color: batteryColor } = BatteryDomain.getConfig(
    data?.battery.soc ?? 0,
  );

  const solarProduction = InverterDataFormatter.formatPower(data?.solar.power ?? 0);
  const loadConsumption = InverterDataFormatter.formatPower(data?.load.power ?? 0);
  const batterySOC = InverterDataFormatter.formatPercentage(data?.battery.soc ?? 0);
  const gridConsumption = InverterDataFormatter.formatPower(data?.grid.power ?? 0);

  return (
    <Card withBorder styles={{ root: { flexDirection: "column", gap: 8 } }}>
      <div className="flex gap-2">
        <CardEntry icon={<IconSunHigh />} title="Solar Production" value={solarProduction} />
        <CardEntry icon={<IconHomeBolt />} title="Load Consumption" value={loadConsumption} />
      </div>
      <div className="flex gap-2">
        <CardEntry
          icon={<BatteryIcon color={batteryColor} />}
          title="Battery SOC"
          value={batterySOC}
        />
        <CardEntry icon={<IconPlug />} title="Grid Consumption" value={gridConsumption} />
      </div>
    </Card>
  );
}

function CardEntry({ icon, title, value }: { icon: ReactNode; title: string; value: string }) {
  return (
    <Card
      styles={{ root: { width: "100%", flexDirection: "column", justifyContent: "space-between" } }}
      p="xs"
      withBorder
    >
      <div className="flex items-center gap-2">
        {icon}
        <Text fz={{ base: "xs", xs: "sm" }}>{title}</Text>
      </div>
      <Text size="2xl" fw={700}>
        {value}
      </Text>
    </Card>
  );
}
