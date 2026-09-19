import type { Metadata } from "next";
import { Source_Serif_4, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WipeLegacyData from "@/components/WipeLegacyData";

/* Two voices, agent-console order: mono runs the console (numbers, buttons,
   feeds, labels); the serif survives for the title voice and relic flavor —
   the journal inside the machine. Both self-hosted: no runtime request. */

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-source-serif",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: {
    default: "AI Agent Simulator",
    template: "%s \u00b7 AI Agent Simulator",
  },
  description:
    "You run an AI startup: hire the fleet, rent the GPUs, open the mesh. Fully client-side.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{localStorage.removeItem('ai_agent_sim_v1');var w=localStorage.getItem('aasi-v2-world');if(w==='mesh')document.documentElement.dataset.world='mesh';var s=localStorage.getItem('aasi-v2-sound');if(s==='off')document.documentElement.dataset.sound='off'}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col bg-paper font-mono text-body antialiased">
        <WipeLegacyData />
        <a
          href="#content"
          className="sr-only bg-inverse px-4 py-2 font-mono text-sm font-semibold text-inverse-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50"
        >
          Skip to content
        </a>
        <Header />
        <div id="content" className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
