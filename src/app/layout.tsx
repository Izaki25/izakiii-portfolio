import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Izakiii | Portfolio",
  description: "Personal portfolio of Kenneth Ybañez Padilla",
};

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