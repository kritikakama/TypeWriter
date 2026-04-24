import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TypeWriter.io — Write Like It's 1999",
  description:
    "A real-time typewriter for the romantics of the internet. Y2K pastel aesthetic meets the tactile joy of vintage writing.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-cream text-ink overflow-x-hidden">{children}</body>
    </html>
  );
}
