import type { Metadata } from "next";
import "./globals.css";
import { ClientLayout } from "@/components/ClientLayout";

export const metadata: Metadata = {
  title: "HELLEIN SILVER | Luxury Biotech Skincare",
  description: "Where molecular science meets luxury aesthetics. HELLEIN SILVER harnesses biotech innovation to create skincare that transforms at the cellular level.",
  keywords: ["luxury skincare", "biotech", "molecular skincare", "HELLEIN SILVER", "premium beauty"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
