import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WipeLegacyData from "@/components/WipeLegacyData";

/* One face does prose, headings, labels, and interface — the rezero rule,
   carried over whole. A low-contrast text serif survives a dark ground where
   a high-contrast face's hairlines thin out and glitter; it also holds at
   11px in tracked capitals, the label voice. `next/font` self-hosts it at
   build time: no runtime request, no shape-shift between machines. */

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-source-serif",
});

export const metadata: Metadata = {
  title: {
    default: "AI Agent Simulator",
    template: "%s · AI Agent Simulator",
  },
  description:
    "You run an AI startup: hire the fleet, rent the GPUs, open the mesh. Fully client-side.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sourceSerif.variable} suppressHydrationWarning>
      <head>
        {/* Player preferences (world, sound) are decided before first paint
            or the theme flashes. Bare inline script in the head: next/script
            queues past first paint, which is exactly the flash this prevents.
            Kept in sync with lib/preferences.ts. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{localStorage.removeItem('ai_agent_sim_v1');var w=localStorage.getItem('aasi-v2-world');if(w==='mesh')document.documentElement.dataset.world='mesh';var s=localStorage.getItem('aasi-v2-sound');if(s==='off')document.documentElement.dataset.sound='off'}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-body antialiased">
        <WipeLegacyData />
        <a
          href="#content"
          className="sr-only bg-inverse px-4 py-2 font-sans text-sm font-semibold text-inverse-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50"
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
