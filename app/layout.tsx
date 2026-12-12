import type { Metadata } from "next";
import "./john-elizebath.css";

export const metadata: Metadata = {
  title: "John & Elizebath | Wedding & Engagement",
  description:
    "With the blessings of our families, John and Elizebath invite you to celebrate their engagement and wedding in Kerala.",
  openGraph: {
    title: "John & Elizebath | Wedding & Engagement",
    description: "Join John and Elizebath for their engagement and wedding celebrations in Kerala.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}