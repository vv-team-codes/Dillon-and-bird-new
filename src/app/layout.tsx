import { ClientShell } from "@/components/ClientShell";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dillonandbird.com"),
  title: "Dillon & Bird | Strategy Consulting UAE & GCC",
  description:
    "Dillon & Bird is a UAE-based strategy consulting partner helping founders and enterprises build sustainable growth across the GCC.",
  keywords: ["strategy consulting", "UAE", "GCC", "business growth", "market entry"],
  openGraph: {
    title: "Dillon & Bird | Strategy Consulting UAE & GCC",
    description:
      "A UAE-based strategy partner helping founders and enterprises unlock sustainable growth across the GCC.",
    url: "https://dillonandbird.com",
    type: "website"
  },
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: ["/dillonbird/images/logo.png", "/dillonbird/images/logo-transparent.png"],
    shortcut: "/dillonbird/images/logo.png"
  }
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
