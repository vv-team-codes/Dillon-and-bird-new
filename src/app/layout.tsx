import { ClientShell } from "@/components/ClientShell";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dillon & Bird | Strategy Consulting UAE & GCC",
  description:
    "Dillon & Bird is a UAE-based strategy consulting partner helping founders and enterprises build sustainable growth across the GCC."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
