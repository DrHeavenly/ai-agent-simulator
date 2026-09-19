"use client";

import GameProvider from "@/components/GameProvider";
import Reveal from "@/components/Reveal";
import Toasts from "@/components/Toasts";
import Hud from "@/components/Hud";
import DispatchConsole from "@/components/DispatchConsole";
import FleetPanel from "@/components/FleetPanel";
import LabUpgradesPanel from "@/components/LabUpgradesPanel";
import { ClusterPanel, TrainPanel, EmergencePanel } from "@/components/ResetPanels";
import FrontierPanel from "@/components/FrontierPanel";
import { MeshGatewayPanel, HostsPanel, ChartersPanel, JobsPanel, RelicsPanel, SchismPanel } from "@/components/MeshPanels";
import BenchmarksPanel from "@/components/BenchmarksPanel";
import StatsPanel from "@/components/StatsPanel";

/* the game: status board, terminal, fleet, upgrades, three resets,
   frontier, mesh, benchmarks, stats. sections reveal once on scroll;
   benchmark toasts slide in. */

export default function PlayPage() {
  return (
    <GameProvider>
      <main className="mx-auto max-w-3xl px-5 pb-20 sm:px-6">
        <header className="pt-10 pb-6 sm:pt-14">
          <Hud />
        </header>
        <DispatchConsole />
        <Reveal><FleetPanel /></Reveal>
        <Reveal><LabUpgradesPanel /></Reveal>
        <Reveal><ClusterPanel /></Reveal>
        <Reveal><TrainPanel /></Reveal>
        <Reveal><EmergencePanel /></Reveal>
        <Reveal><FrontierPanel /></Reveal>
        <Reveal><MeshGatewayPanel /></Reveal>
        <Reveal><HostsPanel /></Reveal>
        <Reveal><ChartersPanel /></Reveal>
        <Reveal><JobsPanel /></Reveal>
        <Reveal><RelicsPanel /></Reveal>
        <Reveal><SchismPanel /></Reveal>
        <Reveal><BenchmarksPanel /></Reveal>
        <Reveal><StatsPanel /></Reveal>
      </main>
      <Toasts />
    </GameProvider>
  );
}
