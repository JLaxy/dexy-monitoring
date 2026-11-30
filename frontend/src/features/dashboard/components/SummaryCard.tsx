import { Card, Text } from "@mantine/core";
import { IconHomeBolt, IconPlug, IconSunHigh, type ReactNode } from "@tabler/icons-react";
import { BatteryDomain } from "../../solar/domain/battery.domain";

export default function SummaryCard() {
  const batterySOc = 78;
  const { icon: BatteryIcon, color: batteryColor } = BatteryDomain.getConfig(batterySOc);

  return (
    <Card withBorder styles={{ root: { flexDirection: "column", gap: 8 } }}>
      <div className="flex gap-2">
        <CardEntry icon={<IconSunHigh />} title="Solar Production" value="225W" />
        <CardEntry icon={<IconHomeBolt />} title="Load Consumption" value="125W" />
      </div>
      <div className="flex gap-2">
        <CardEntry
          icon={<BatteryIcon color={batteryColor} />}
          title="Battery SOC"
          value={`${String(batterySOc)}%`}
        />
        <CardEntry icon={<IconPlug />} title="Grid Consumption" value="52W" />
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
