export type BatteryStatus = "CHARGING" | "DISCHARGING" | "IDLE";

export type InverterStatus = "STANDBY" | "SELF_TEST" | "NORMAL" | "ALARM" | "FAULT" | "UNKNOWN";

export interface BatteryData {
  soc: number; // %
  soh: number | null; // %
  temperature: number; // °C
  voltage: number; // V
  current: number; // A (signed)
  power: number; // W (signed)
  input_power: number; // W
  output_power: number; // W
  status: BatteryStatus;
}

export interface SolarData {
  power: number; // W
  pv1_power: number; // W
  pv2_power: number; // W
}

export interface GridData {
  voltage: number; // V
  power: number; // W (signed)
  import_power: number; // W
  export_power: number; // W
  frequency: number; // Hz
  relay_closed: boolean;
  daily_import: number; // kWh
  daily_export: number; // kWh
}

export interface LoadData {
  power: number; // W
}

export interface InverterAlert {
  code: string;
  description: string;
  bit: number;
}

export interface InverterData {
  status: InverterStatus;
  dc_temperature: number | null; // °C
  ac_temperature: number | null; // °C
  active_alarms: InverterAlert[];
  active_faults: InverterAlert[];
  alarm_words: number[];
  fault_words: number[];
}

export interface DailyEnergyData {
  solar_generation: number; // kWh
  load_consumption: number; // kWh
  battery_charge: number; // kWh
  battery_discharge: number; // kWh
  grid_import: number; // kWh
  grid_export: number; // kWh
  direct_solar_usage: number; // kWh (estimated)
}

export interface Telemetry {
  timestamp: string; // ISO 8601 UTC
  battery: BatteryData;
  solar: SolarData;
  grid: GridData;
  load: LoadData;
  inverter: InverterData;
  daily_energy: DailyEnergyData;
}

export interface SolarStatus {
  online: boolean;
  stale: boolean;
  data: Telemetry | null;
  error: string | null;
}
