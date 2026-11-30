import { Card, Text } from "@mantine/core";
import { IconDeviceDesktopBolt } from "@tabler/icons-react";
import { InfoEntry } from "./InfoEntry";
import type { Telemetry } from "../../solar/domain/solar.domain";
import { InverterDataFormatter } from "../../solar/utils/inverterDataFormatter.util";

export default function InverterInfoCard({ data }: { data: Telemetry | null }) {
  const acHeatsinkTemp = InverterDataFormatter.formatTemperature(
    data?.inverter.ac_temperature ?? 0,
  );
  const dcTransformerTemp = InverterDataFormatter.formatTemperature(
    data?.inverter.dc_temperature ?? 0,
  );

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
          <InfoEntry label="AC Heatsink Temp" value={acHeatsinkTemp} />
          <InfoEntry label="DC Transformer Temp" value={dcTransformerTemp} />
        </div>
      </div>
    </Card>
  );
}
