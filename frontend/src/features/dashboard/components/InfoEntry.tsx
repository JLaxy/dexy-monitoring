import { Text } from "@mantine/core";

interface IInfoEntry {
  label: string;
  value: string;
}
export function InfoEntry({ label, value }: IInfoEntry) {
  return (
    <div className="flex flex-col w-full">
      <Text size="sm">{label}</Text>
      <Text size="xl" fw={600}>
        {value}
      </Text>
    </div>
  );
}
