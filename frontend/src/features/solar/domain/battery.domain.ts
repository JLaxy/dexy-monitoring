import {
  IconBattery,
  IconBattery1,
  IconBattery2,
  IconBattery3,
  IconBattery4,
  IconBatteryCharging,
  type TablerIcon,
} from "@tabler/icons-react";
import type { MantineColor } from "@mantine/core";

type BatteryConfig = {
  min: number;
  icon: TablerIcon;
  color: MantineColor;
  label: string;
};

const BATTERY_CONFIG: BatteryConfig[] = [
  { min: 80, icon: IconBattery4, color: "green", label: "High" },
  { min: 60, icon: IconBattery3, color: "lime", label: "Good" },
  { min: 40, icon: IconBattery2, color: "yellow", label: "Moderate" },
  { min: 20, icon: IconBattery1, color: "orange", label: "Low" },
  { min: 0, icon: IconBattery, color: "red", label: "Critical" },
];

export const BatteryDomain = {
  getConfig(percentage: number, isCharging?: boolean): BatteryConfig {
    if (isCharging) return { color: "green", icon: IconBatteryCharging, label: "Charging", min: 0 };

    return (
      BATTERY_CONFIG.find((config) => percentage >= config.min) ??
      BATTERY_CONFIG[BATTERY_CONFIG.length - 1]
    );
  },
};
