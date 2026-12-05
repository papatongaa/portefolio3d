import type { Metadata } from "next";
import { contentFr } from "@/components/sites/portfolio/content";
import { Portfolio } from "@/components/sites/portfolio/Portfolio";

// Version française du « Quick overview ». Non indexée.
export const metadata: Metadata = {
  title: "Tanguy Pavat · Aperçu rapide",
  description:
    "Management et logistique du sport automobile : CarZero, Paddon Racing Group, Master International Sport Administration à l'Université de Lille.",
  robots: { index: false, follow: false },
};

export default function OverviewFrPage() {
  return <Portfolio c={contentFr} />;
}
