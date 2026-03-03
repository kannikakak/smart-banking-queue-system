import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Banking Queue System",
  description: "Intelligent queue management for banking services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
