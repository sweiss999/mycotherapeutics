import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  metadataBase: new URL("https://tenacea.com"),
  title: "TENACEA | Premium Nutraceuticals — Nature-Inspired Cellular Support",
  description:
    "TENACEA premium mushroom-based nutraceuticals. Rooted in nature, backed by science. Supporting your body's innate cellular health.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "TENACEA | Premium Nutraceuticals — Nature-Inspired Cellular Support",
    description:
      "TENACEA premium mushroom-based nutraceuticals. Rooted in nature, backed by science.",
    url: "https://tenacea.com",
    siteName: "TENACEA",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
