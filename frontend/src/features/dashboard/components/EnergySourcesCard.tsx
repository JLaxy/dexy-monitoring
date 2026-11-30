import { Card, Group, Progress, Text } from "@mantine/core";

export default function EnergySourcesCard() {
  const data = [
    { name: "Direct", value: 10, color: "yellow" },
    { name: "Battery", value: 50, color: "green" },
    { name: "Grid", value: 40, color: "violet" },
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
              {source.value}
            </Text>
          </div>
          <Text c="dimmed" size="sm">
            {total > 0 ? (source.value / total) * 100 : 0}%
          </Text>
        </div>
      ))}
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
