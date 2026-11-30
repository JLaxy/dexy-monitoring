import { Card, Progress, Text } from "@mantine/core";

export default function OtherMetricsCard() {
  const data: IMetric[] = [
    { title: "Load Consumed", value: 38 },
    { title: "Solar Generation", value: 38 },
    { title: "Battery Discharge", value: 38 },
    { title: "Battery Charge", value: 38 },
    { title: "Grid Import", value: 38 },
  ];
  return (
    <Card withBorder>
      <Text fz={{ base: "sm" }}>Other Metrics</Text>
      <div className="flex flex-col mt-2 gap-2">
        {data.map((entry) => (
          <MetricEntry key={entry.title} />
        ))}
      </div>
    </Card>
  );
}

interface IMetric {
  title: string;
  value: number;
}
function MetricEntry() {
  return (
    <div>
      <div className="flex justify-between">
        <Text size="sm">Solar Generation</Text>
        <Text size="sm">2.5kWh</Text>
      </div>
      <Progress value={50} />
    </div>
  );
}
