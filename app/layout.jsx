import { Poppins, Inter } from "next/font/google"; 
import "./globals.css";
import LayoutProviders from "@/providers/LayoutProviders";

// ✅ Headings font
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"], // mostly headings
});

// ✅ Body font
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"], // readability
});

export const metadata = {
  title: "Muhammad Abdullah | Full Stack Developer",
  description:
    "Full Stack Developer in Islamabad, Pakistan. Explore my work with React, Next.js, Node.js, Python, Shopify and AI-powered document search.",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} antialiased`}
      >
        <LayoutProviders>{children}</LayoutProviders>
      </body>
    </html>
  );
}
