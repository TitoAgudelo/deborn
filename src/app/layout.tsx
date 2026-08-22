import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

const prisma = localFont({ src: "../../public/assets/fonts/Prisma.ttf", variable: "--font-prisma" });

export const metadata: Metadata = {
  title: { default: "DeBorn Construction | Heavy Civil Contractor", template: "%s | DeBorn Construction" },
  description: "Class A heavy civil contractor delivering site development, utilities, stormwater and public infrastructure across Virginia, Maryland and Washington, DC.",
  keywords: ["heavy civil contractor", "Virginia infrastructure", "site development", "utility construction", "municipal construction"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${prisma.variable} font-sans`}><Header /><main className="flex min-h-screen flex-col">{children}</main><Footer /></body></html>;
}
