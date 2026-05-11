import type { Metadata } from "next";
import MenuExperience from "@/components/menu/MenuExperience";

export const metadata: Metadata = {
  title: "Menu — Zelexto Garden Cafe",
  description:
    "Single-origin coffee, garden brunch plates, hand-folded pastries and seasonal desserts — small, slow, made with care.",
};

export default function Page() {
  return <MenuExperience />;
}
