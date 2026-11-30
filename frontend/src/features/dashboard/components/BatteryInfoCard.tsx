import { Card, Text } from "@mantine/core";
import { BatteryDomain } from "../../solar/domain/battery.domain";
import { InfoEntry } from "./InfoEntry";

export default function BatteryInfoCard() {
  const batterySOc = 78;
  const { icon: BatteryIcon, color: batteryColor } = BatteryDomain.getConfig(batterySOc);

  return (
    <Card withBorder>
      <div className="flex items-center gap-4">
        <BatteryIcon width="7rem" height="6rem" color={batteryColor} viewBox="2 5 20 14" />
        <div>
          <Text fw={600} size="3xl">
            {batterySOc}%
          </Text>
          <Text c="dimmed" size="sm">
            DISCHARGING
          </Text>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center">
          <InfoEntry label="Charging" value="10W" />
          <InfoEntry label="Discharging" value="15W" />
        </div>
        <div className="flex items-center">
          <InfoEntry label="Voltage" value="10W" />
          <InfoEntry label="Current" value="15W" />
        </div>
        <InfoEntry label="Temperature" value="15W" />
      </div>
    </Card>
  );
}
