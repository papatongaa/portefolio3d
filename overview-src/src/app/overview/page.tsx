import type { Metadata } from "next";
import { contentEn } from "@/components/sites/portfolio/content";
import { Portfolio } from "@/components/sites/portfolio/Portfolio";

// « Quick overview » du portfolio 3D (version anglaise, par défaut). Non indexé : le lien est donné directement.
export const metadata: Metadata = {
  title: "Tanguy Pavat · Quick overview",
  description: "Motorsport management and logistics: CarZero, Paddon Racing Group, Master's in International Sport Administration at the University of Lille.",
  robots: { index: false, follow: false },
};

export default function OverviewPage() {
  return <Portfolio c={contentEn} />;
}
