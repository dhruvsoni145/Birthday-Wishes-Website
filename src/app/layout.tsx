import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Playfair_Display,
  DM_Sans,
  Dancing_Script,
} from "next/font/google";
import "./globals.css";
import { MusicProvider } from "@/components/providers/MusicProvider";
import { FloatingAmbience } from "@/components/decorations/FloatingAmbience";
import { EditorialLoader } from "@/components/layout/EditorialLoader";
import { IntroProvider } from "@/components/intro/IntroContext";
import { IntroGateShell } from "@/components/intro/IntroGateShell";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-dancing-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Our Little World ♡ — Happy Birthday, Kashish Shah",
  description:
    "A luxury romantic birthday keepsake created for Kashish Shah on 09 December.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${dmSans.variable} ${dancingScript.variable}`}
    >
      <body className="paper-texture min-h-screen flex flex-col font-sans text-cocoa antialiased">
        <MusicProvider>
          <IntroProvider>
            <EditorialLoader />
            <FloatingAmbience />
            <IntroGateShell>{children}</IntroGateShell>
          </IntroProvider>
        </MusicProvider>
      </body>
    </html>
  );
}
