import DivLayout from "../../system/components/containers/DivLayout";
import EnergySourcesCard from "../components/EnergySourcesCard";
import SummaryCard from "../components/SummaryCard";
export default function DashboardScreen() {
  return (
    <DivLayout className="flex min-h-full flex-col gap-3">
      <SummaryCard />
      <EnergySourcesCard />
    </DivLayout>
  );
}
