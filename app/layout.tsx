import type { Metadata } from "next";
import { Inter, Red_Hat_Mono } from "next/font/google";
import "./globals.css";
import Loader from "@/components/Loader";

// Display face: Red Hat Mono (free, SIL Open Font License), a close stand-in for Colossal's NB Architekt.
const display = Red_Hat_Mono({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-head" });

// shortcut: Inter stands in for Telegraf (Colossal's body font), swap in Telegraf once licensed.
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "K.A.N.I | Kinetic Adaptive Neural Interface",
  description:
    "A general-purpose intelligence for digital and physical environments. One brain, any body.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`}>
      <body>
        <Loader />
        {children}
      </body>
    </html>
  );
}
