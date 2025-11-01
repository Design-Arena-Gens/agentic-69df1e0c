import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Investment Agent",
  description: "AI-powered investment analysis and portfolio management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
