import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orderify — Shopify Email Template Editor",
  description: "Customise Shopify email notification templates with a live visual editor",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full antialiased">{children}</body>
    </html>
  );
}
