import { useDeyeStream } from "../../solar/hooks/useDeyeStream";
import DivLayout from "../../system/components/containers/DivLayout";
import BatteryInfoCard from "../components/BatteryInfoCard";
import EnergySourcesCard from "../components/EnergySourcesCard";
import InverterInfoCard from "../components/InverterInfoCard";
import OtherMetricsCard from "../components/OtherMetricsCard";
import SummaryCard from "../components/SummaryCard";
export default function DashboardScreen() {
  const { data } = useDeyeStream();

  console.log("Data:", data);

  return (
    <DivLayout className="flex min-h-full flex-col gap-3">
      <SummaryCard data={data} />
      <BatteryInfoCard data={data} />
      <EnergySourcesCard />
      <OtherMetricsCard />
      <InverterInfoCard />
    </DivLayout>
  );
}
