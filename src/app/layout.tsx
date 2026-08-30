import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Font utama untuk teks biasa
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans",
});

// Font khusus untuk elemen programmer/hacker
const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Ihsan Hafidz | Portfolio",
  description: "Full-stack Web Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-[#090d16] text-zinc-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}