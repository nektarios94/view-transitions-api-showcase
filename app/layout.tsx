import type { Metadata } from "next";
import "./globals.css";
import { VtaProvider } from "@/components/VtaProvider";

export const metadata: Metadata = {
  title: "View Transitions API (VTA) Showcase",
  description: "A simple Next.js app that showcases the power and magic of the native browser View Transitions API.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <VtaProvider>
          {children}
        </VtaProvider>
      </body>
    </html>
  );
}
