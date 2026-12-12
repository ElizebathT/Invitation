import type { Metadata } from "next";
import JohnAndElizebathInvitation from "../john-elizebath-page";

export const metadata: Metadata = {
  title: "John & Elizebath | Engagement Invitation",
  description: "Celebrate John and Elizebath's engagement with their families in Elanji on 2 January 2027.",
};

export default function EngagementPage() {
  return <JohnAndElizebathInvitation eventType="engagement" />;
}
