import "./globals.css";

export const metadata = {
  title: "Portfolio — BSIT & Systems Builder",
  description:
    "Single-page portfolio featuring StudyFlow, SQL Server trigger-based inventory system, and background in game concept & 3D assets.",
};

import type { ReactNode } from "react";

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth motion-reduce:scroll-auto">
      <body className="min-h-screen bg-[#0B1120] text-[#E5EDF7] antialiased selection:bg-[#7299C7] selection:text-[#0B1120]">
        {children}
      </body>
    </html>
  );
}