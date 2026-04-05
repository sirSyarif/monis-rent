import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "monis.rent — Build Your Dream Workspace",
  description:
    "Design and rent your perfect workspace in Bali. Choose desks, chairs, and accessories — see it live, rent it instantly.",
  keywords: [
    "workspace rental",
    "Bali",
    "digital nomad",
    "desk rental",
    "chair rental",
    "coworking",
    "monis.rent",
  ],
  openGraph: {
    title: "monis.rent — Build Your Dream Workspace",
    description:
      "Design and rent your perfect workspace in Bali. Interactive builder with live preview.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark`}>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
