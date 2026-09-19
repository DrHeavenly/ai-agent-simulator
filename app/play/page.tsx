"use client";

import GameProvider from "@/components/GameProvider";
import Hud from "@/components/Hud";
import DispatchConsole from "@/components/DispatchConsole";
import FleetPanel from "@/components/FleetPanel";
import LabUpgradesPanel from "@/components/LabUpgradesPanel";
import { ClusterPanel, TrainPanel, EmergencePanel } from "@/components/ResetPanels";
import FrontierPanel from "@/components/FrontierPanel";
import { MeshGatewayPanel, HostsPanel, ChartersPanel, JobsPanel, RelicsPanel, SchismPanel } from "@/components/MeshPanels";
import BenchmarksPanel from "@/components/BenchmarksPanel";
import StatsPanel from "@/components/StatsPanel";

/* The game: HUD, dispatch log, fleet, upgrades, three resets, frontier,
   mesh gateway + hosts + charters + jobs + relics + schism, benchmarks,
   stats. One scrolling console, hairline-separated. */

export default function PlayPage() {
  return (
    <GameProvider>
      <main className="mx-auto max-w-3xl px-5 pb-20 sm:px-6">
        <header className="pt-10 pb-6 sm:pt-14">
          <Hud />
        </header>
        <DispatchConsole />
        <FleetPanel />
        <LabUpgradesPanel />
        <ClusterPanel />
        <TrainPanel />
        <EmergencePanel />
        <FrontierPanel />
        <MeshGatewayPanel />
        <HostsPanel />
        <ChartersPanel />
        <JobsPanel />
        <RelicsPanel />
        <SchismPanel />
        <BenchmarksPanel />
        <StatsPanel />
      </main>
    </GameProvider>
  );
}
