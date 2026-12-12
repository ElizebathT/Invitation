import type { Metadata } from "next";
import JohnAndElizebathInvitation from "../john-elizebath-page";

export const metadata: Metadata = {
  title: "John & Elizebath | Wedding Invitation",
  description: "Celebrate John and Elizebath's wedding in Thrissur on 9 January 2027.",
};

export default function WeddingPage() {
  return <JohnAndElizebathInvitation eventType="wedding" />;
}
