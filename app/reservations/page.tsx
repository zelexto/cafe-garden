import type { Metadata } from "next";
import ReservationsPage from "@/components/reservations/ReservationsPage";

export const metadata: Metadata = {
  title: "Reservations — Zelexto Garden Cafe",
  description:
    "Reserve a quiet corner at Garden. Window for the morning, terrace for the afternoon, fig-tree table for the long lunch.",
};

export default function Page() {
  return <ReservationsPage />;
}
