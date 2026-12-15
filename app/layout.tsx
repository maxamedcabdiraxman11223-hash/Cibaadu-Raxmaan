import type { Metadata } from "next";
import "./globals.css";
import { SCHOOL_CONFIG } from "@/config/schoolConfig";

export const metadata: Metadata = {
  title: `${SCHOOL_CONFIG.softwareName} - ${SCHOOL_CONFIG.institutionName}`,
  description: `Nidaamka Maamulka ee ${SCHOOL_CONFIG.institutionName}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="so">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
