import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://investcore.example"),
  title: { default: "InvestCore — Invest with clarity", template: "%s | InvestCore" },
  description: "A clearer way to understand markets, explore investment themes and make informed long-term decisions.",
  applicationName: "InvestCore",
  keywords: ["InvestCore", "investing", "markets", "investment research", "financial education"],
  openGraph: {
    type: "website",
    title: "InvestCore — Invest with clarity",
    description: "Research-led perspective for a more considered approach to investing.",
    siteName: "InvestCore"
  },
  twitter: {
    card: "summary_large_image",
    title: "InvestCore — Invest with clarity",
    description: "Research-led perspective for a more considered approach to investing."
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f8f6"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
