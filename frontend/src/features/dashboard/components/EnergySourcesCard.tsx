import { Card, Divider, Group, Progress, Text } from "@mantine/core";
import type { Telemetry } from "../../solar/domain/solar.domain";

export default function EnergySourcesCard({ datas }: { datas: Telemetry | null }) {
  const dailyEnergy = datas?.daily_energy;

  const data = [
    { name: "Direct from Sun", value: dailyEnergy?.direct_solar_usage ?? 0, color: "yellow" },
    { name: "Battery Discharge", value: dailyEnergy?.battery_discharge ?? 0, color: "green" },
    { name: "Grid Import", value: dailyEnergy?.grid_import ?? 0, color: "violet" },
  ];
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card withBorder>
      <Text fz={{ base: "sm" }} mb="sm">
        Energy Sources Today
      </Text>
      <EnergySourceVisualizer data={data} total={total} />
      {data.map((source) => (
        <div className="flex justify-between items-center" key={source.name}>
          <div className="flex flex-col">
            <Text size="sm">{source.name}</Text>
            <Text size="md" fw={800}>
              {source.value} kWh
            </Text>
          </div>
          <Text c="dimmed" size="sm">
            {(total > 0 ? (source.value / total) * 100 : 0).toFixed(2)}%
          </Text>
        </div>
      ))}
      <Divider my="xs" />
      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <Text size="sm">Consumption Today</Text>
          <Text size="md" fw={800}>
            {dailyEnergy?.load_consumption} kWh
          </Text>
        </div>
      </div>
    </Card>
  );
}

interface IEnergySource {
  name: string;
  value: number;
  color: string;
}
function EnergySourceVisualizer({ data, total }: { data: IEnergySource[]; total: number }) {
  return (
    <div>
      <Progress.Root size={18} radius="sm">
        {data.map((item) => (
          <Progress.Section
            key={item.name}
            value={total > 0 ? (item.value / total) * 100 : 0}
            color={item.color}
          >
            {/* <Progress.Label>
              {total > 0 ? Math.round((item.value / total) * 100) : 0}%
            </Progress.Label> */}
          </Progress.Section>
        ))}
      </Progress.Root>

      <Group justify="center" gap="md" mt="xs">
        {data.map((item) => (
          <Group key={item.name} gap={5}>
            <Text c={item.color}>●</Text>
            <Text fz="xs">{item.name}</Text>
          </Group>
        ))}
      </Group>
    </div>
  );
}
