import { Alert, Badge, Card, Group, SimpleGrid, Stack, Text } from "@mantine/core";

import { IconAlertTriangle, IconCircleX, IconShieldCheck, IconWifiOff } from "@tabler/icons-react";
import type { InverterData } from "../../solar/domain/solar.domain";

interface InverterAlertsProps {
  inverter: InverterData | null;
  stale: boolean;
}

export function InverterAlerts({ inverter, stale }: InverterAlertsProps) {
  if (!inverter) {
    return (
      <Alert color="gray" icon={<IconWifiOff />} title="Diagnostics unavailable">
        Waiting for inverter telemetry.
      </Alert>
    );
  }

  const faults = inverter.active_faults;
  const alarms = inverter.active_alarms;

  const hasFaults = faults.length > 0;
  const hasAlarms = alarms.length > 0;

  const isNormal = !hasFaults && !hasAlarms && inverter.status === "NORMAL";

  const color = stale
    ? "gray"
    : hasFaults || inverter.status === "FAULT"
      ? "red"
      : hasAlarms || inverter.status === "ALARM"
        ? "yellow"
        : isNormal
          ? "green"
          : "gray";

  return (
    <Card withBorder radius="md" padding="lg">
      <Stack gap="md">
        <Group justify="space-between">
          <Group gap="xs">
            {isNormal && !stale ? <IconShieldCheck color="green" /> : <IconAlertTriangle />}

            <Text fw={600}>Inverter Diagnostics</Text>
          </Group>

          <Badge color={color}>{stale ? "STALE" : inverter.status}</Badge>
        </Group>

        <SimpleGrid cols={2}>
          <Stack gap={0}>
            <Text size="sm" c="dimmed">
              Active Faults
            </Text>

            <Text size="xl" fw={700} c={hasFaults ? "red" : "dimmed"}>
              {faults.length}
            </Text>
          </Stack>

          <Stack gap={0}>
            <Text size="sm" c="dimmed">
              Active Alarms
            </Text>

            <Text size="xl" fw={700} c={hasAlarms ? "yellow" : "dimmed"}>
              {alarms.length}
            </Text>
          </Stack>
        </SimpleGrid>

        {stale && (
          <Alert color="gray" icon={<IconWifiOff />}>
            Displaying last known diagnostics.
          </Alert>
        )}

        {isNormal && !stale && (
          <Alert color="green" icon={<IconShieldCheck />}>
            No active faults or alarms.
          </Alert>
        )}

        {!hasFaults && !hasAlarms && !isNormal && (
          <Alert color={color}>
            Inverter status: {inverter.status}. No decoded alerts reported.
          </Alert>
        )}

        {faults.map((fault) => (
          <Alert
            key={`fault-${fault.bit}`}
            color="red"
            icon={<IconCircleX />}
            title={`${fault.code} — Active Fault`}
          >
            {fault.description}

            <Text size="xs" c="dimmed" mt={4}>
              Fault bit: {fault.bit}
            </Text>
          </Alert>
        ))}

        {alarms.map((alarm) => (
          <Alert
            key={`alarm-${alarm.bit}`}
            color="yellow"
            icon={<IconAlertTriangle />}
            title={`${alarm.code} — Active Alarm`}
          >
            {alarm.description}

            <Text size="xs" c="dimmed" mt={4}>
              Alarm bit: {alarm.bit}
            </Text>
          </Alert>
        ))}
      </Stack>
    </Card>
  );
}
