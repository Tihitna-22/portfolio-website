import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Name - Frontend Developer Portfolio",
  description:
    "Professional frontend developer specializing in React, Next.js, and modern web technologies. Available for freelance projects on Upwork and Fiverr.",
  keywords: [
    "frontend developer",
    "react",
    "next.js",
    "freelance",
    "web development",
    "UI/UX",
  ],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Your Name - Frontend Developer Portfolio",
    description:
      "Professional frontend developer specializing in React, Next.js, and modern web technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        {children}
      </body>
    </html>
  );
}
