import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "D2B Interiors Studio | Tamil Nadu's Trusted Interior Designers",
  description: "D2B Interiors Studio — Tamil Nadu's leading interior design company for homes, offices and commercial spaces. 500+ projects across Chennai, Coimbatore, Rajapalayam, Tenkasi. 10 Year Warranty. 45-Day Move-in Guarantee.",
  keywords: "interior designers Tamil Nadu, home interiors Chennai, office interiors Coimbatore, luxury interiors Rajapalayam, D2B Interiors, interior design Tenkasi",
  openGraph: {
    title: "D2B Interiors Studio | Tamil Nadu's Trusted Interior Designers",
    description: "Luxury Interiors at unbelievable prices. 10 Year Warranty. 45-Day Move-in Guarantee.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
