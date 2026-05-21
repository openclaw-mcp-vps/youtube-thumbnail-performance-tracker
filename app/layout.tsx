import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ThumbnailAB – Track Which Thumbnails Drive More Clicks",
  description:
    "A/B test YouTube thumbnails and track CTR performance over time with automated switching. Built for creators with 1K+ subscribers."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="b00147bf-7565-4ffb-ac29-cf273adc37fe"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
