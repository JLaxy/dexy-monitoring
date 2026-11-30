import { Card, Progress, Text } from "@mantine/core";
import type { Telemetry } from "../../solar/domain/solar.domain";

export default function OtherMetricsCard({ datas }: { datas: Telemetry | null }) {
  const energy = datas?.daily_energy;

  const data: IMetric[] = [
    {
      title: "Load Consumed",
      value: energy?.load_consumption ?? 0,
      color: "yellow",
    },
    {
      title: "Battery Charged",
      value: energy?.battery_charge ?? 0,
      color: "green",
    },
    {
      title: "Battery Discharge",
      value: energy?.battery_discharge ?? 0,
      color: "red",
    },
    {
      title: "Grid Import",
      value: energy?.grid_import ?? 0,
      color: "violet",
    },
  ];

  const maxValue = Math.max(0, ...data.map((entry) => entry.value));

  return (
    <Card withBorder>
      <Text fz="sm">Other Metrics</Text>

      <div className="flex flex-col mt-2 gap-2">
        {data.map((entry) => (
          <MetricEntry key={entry.title} {...entry} maxValue={maxValue} />
        ))}
      </div>
    </Card>
  );
}

interface IMetric {
  title: string;
  value: number;
  color: string;
}

interface MetricEntryProps extends IMetric {
  maxValue: number;
}

function MetricEntry({ title, value, color, maxValue }: MetricEntryProps) {
  const percentage = maxValue > 0 ? (value / maxValue) * 100 : 0;

  return (
    <div>
      <div className="flex justify-between">
        <Text size="sm">{title}</Text>
        <Text size="sm">{value.toFixed(2)} kWh</Text>
      </div>

      <Progress value={percentage} color={color} />
    </div>
  );
}
