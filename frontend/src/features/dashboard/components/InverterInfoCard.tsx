import { Card, Text } from "@mantine/core";
import { IconDeviceDesktopBolt } from "@tabler/icons-react";
import { InfoEntry } from "./InfoEntry";

export default function InverterInfoCard() {
  return (
    <Card withBorder>
      <div className="flex gap-2 items-center">
        <IconDeviceDesktopBolt size="4rem" />
        <div>
          <Text size="sm" c="dimmed">
            Inverter
          </Text>
          <Text fw={600}>Deye SUN-6K-SG06LP1-EU-CM2</Text>
        </div>
      </div>
      <div className="mt-2 flex flex-col gap-2">
        <div className="flex items-center">
          <InfoEntry label="AC Heatsink Temp" value="10W" />
          <InfoEntry label="DC Transformer Temp" value="15W" />
        </div>
        <div className="flex items-center">
          <InfoEntry label="Active Faults" value="10W" />
          <InfoEntry label="Active Alarms" value="15W" />
        </div>
      </div>
    </Card>
  );
}
