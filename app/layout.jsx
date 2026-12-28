import { Poppins, Inter } from "next/font/google"; 
import "./globals.css";
import { siteUrl, title, description } from "./site";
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
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Muhammad Abdullah", url: siteUrl }],
  twitter: { card: "summary_large_image" },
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
