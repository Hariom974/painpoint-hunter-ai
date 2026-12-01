import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PainPoint Hunter AI",
    template: "%s · PainPoint Hunter AI",
  },
  description:
    "Discover real customer frustrations, identify untapped opportunities, and turn meaningful problems into startup ideas with AI.",
};

export const viewport: Viewport = {
  themeColor: "#090B10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
