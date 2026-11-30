import { MantineProvider } from "@mantine/core";
import DashboardScreen from "./features/dashboard/screens/Dashboard.screen";
import { theme } from "./features/system/lib/theme";

export default function App() {
  return (
    <MantineProvider theme={theme}>
      <DashboardScreen />
    </MantineProvider>
  );
}
