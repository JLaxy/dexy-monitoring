const formatPower = (value: number): string =>
  Math.abs(value) >= 1000 ? `${(value / 1000).toFixed(2)} kW` : `${value.toFixed(0)} W`;

const formatEnergy = (value: number): string => `${value.toFixed(2)} kWh`;

const formatVoltage = (value: number): string => `${value.toFixed(2)} V`;

const formatCurrent = (value: number): string => `${value.toFixed(2)} A`;

const formatTemperature = (value: number | null): string =>
  value === null ? "N/A" : `${value.toFixed(1)} °C`;

const formatFrequency = (value: number): string => `${value.toFixed(2)} Hz`;

const formatPercentage = (value: number | null): string =>
  value === null ? "N/A" : `${value.toFixed(0)}%`;

const formatTimestamp = (value: string): string =>
  new Date(value).toLocaleString("en-PH", {
    timeZone: "Asia/Manila",
  });

export const InverterDataFormatter = {
  formatPower,
  formatEnergy,
  formatVoltage,
  formatCurrent,
  formatTemperature,
  formatFrequency,
  formatPercentage,
  formatTimestamp,
};
