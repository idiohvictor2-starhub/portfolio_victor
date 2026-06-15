import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Victor Peter | CEO & Founder of OptiFlow | Full Stack Developer & Cloud Ops Engineer",
  description: "Portfolio of Victor Peter, an executive tech founder and systems architect based in Lagos, Nigeria, specializing in operational efficiency, full-stack web applications, automated workflows, and AWS/DevOps cloud solutions.",
  keywords: ["Victor Peter", "OptiFlow", "Full Stack Developer", "Cloud Operations Specialist", "DevOps Engineer", "Lagos Nigeria Tech Founder", "Operations Automation", "IT Auditor"],
  authors: [{ name: "Victor Peter" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

