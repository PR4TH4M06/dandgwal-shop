import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SHOP_CONFIG } from "@/lib/shop";

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: `${SHOP_CONFIG.name} - Leave a Review`,
  description: `${SHOP_CONFIG.name} (${SHOP_CONFIG.parentGroup}) — ${SHOP_CONFIG.brandLine}`,
  formatDetection: {
    telephone: false,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: SHOP_CONFIG.name,
  },
  icons: {
    icon: "/dandgwal-logo.png?v=gold",
    apple: "/dandgwal-logo.png?v=gold",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Jost:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
