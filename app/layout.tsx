import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Self Tracker 2026",
  description: "Track your personal metrics throughout the year",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
