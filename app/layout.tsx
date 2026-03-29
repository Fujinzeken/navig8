import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Navig8 ELD — Enhancing Fleet Safety, Compliance, and Efficiency",
  description:
    "Navig8 ELD provides advanced electronic logging devices designed to ensure compliance, boost safety, and improve operational efficiency for commercial fleets.",
  keywords:
    "ELD, electronic logging device, fleet management, HOS tracking, FMCSA compliance, GPS tracking, driver safety",
  openGraph: {
    title: "Navig8 ELD — Fleet Safety & Compliance",
    description:
      "Advanced ELD solutions for FMCSA compliance, HOS tracking, and fleet efficiency.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
