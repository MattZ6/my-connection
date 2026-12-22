import { Redirect } from "expo-router";

import { NetworkSimulationScreen } from "@/screens/network-simulation";

import { isTestingBuild } from "@/utils/environment";

export default function NetworkSimulationPage() {
  if (!isTestingBuild) {
    return <Redirect href="/settings" />;
  }

  return <NetworkSimulationScreen />;
}
