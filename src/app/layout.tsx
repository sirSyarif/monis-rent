import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Workspace Builder | monis.rent — Rent Your Dream Setup in Bali",
  description:
    "Build your perfect remote workspace in Bali. Choose monitors, desks, chairs, and accessories — rent monthly with free delivery.",
  keywords: [
    "rent monitors bali",
    "workspace rental",
    "remote work bali",
    "office equipment rental",
    "monis rent",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
