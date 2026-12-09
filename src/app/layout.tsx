import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus Human Resource Pvt. Ltd. | Nepal",
  description:
    "Nexus Human Resource is Nepal's leading human resource center: executive search, selection and organised overseas manpower outflow.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${urbanist.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ink font-body text-paper">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
