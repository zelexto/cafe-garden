import type { Metadata } from "next";
import StoryPage from "@/components/story/StoryPage";

export const metadata: Metadata = {
  title: "Our Story — Zelexto Garden Cafe",
  description:
    "How a small idea about slow living and a rooftop garden became a botanical cafe — the philosophy, the people, and the rituals behind Garden.",
};

export default function Page() {
  return <StoryPage />;
}
