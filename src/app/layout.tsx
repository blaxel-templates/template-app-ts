import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "App MyApp",
  description: "A Next.js app running on Blaxel",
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
