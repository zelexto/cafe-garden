import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, Allura } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const allura = Allura({
  subsets: ["latin"],
  variable: "--font-allura",
  display: "swap",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Zelexto Garden Cafe — Coffee in harmony with nature",
  description:
    "A botanical luxury cafe where coffee, sunlight, greenery and slow living blend together. Crafted plates, single-origin coffee, peaceful afternoons.",
  keywords: ["botanical cafe", "garden cafe", "luxury cafe", "Zelexto", "slow living"],
};

const themeScript = `(()=>{try{const t=localStorage.getItem('garden-theme');const d=window.matchMedia('(prefers-color-scheme: dark)').matches;const v=t==='dark'||(!t&&d);document.documentElement.classList.toggle('dark',v);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${jakarta.variable} ${allura.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen overflow-hidden">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
