import type { Metadata } from "next";
import ContactPage from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact — Zelexto Garden Cafe",
  description:
    "Write to Garden — about a reservation, a private event, a custom cake or simply to say hello. We answer slowly, always with care.",
};

export default function Page() {
  return <ContactPage />;
}
