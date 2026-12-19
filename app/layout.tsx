import { Suspense } from "react";
import type { Metadata } from "next";
import { Figtree, IBM_Plex_Mono, Inter } from "next/font/google";
import { NavigationProgress } from "@/components/portfolio/navigation-progress";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-figtree",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Amitkumar Naidu — Cloud, DevOps & Full Stack Engineer",
  description:
    "Portfolio of Amitkumar Naidu — AWS Certified Solutions Architect, DevOps & Cloud Engineer, and Java Full Stack Developer based in Mumbai, India.",
  openGraph: {
    title: "Amitkumar Naidu — Cloud, DevOps & Full Stack Engineer",
    description:
      "Portfolio of Amitkumar Naidu — AWS Certified Solutions Architect, DevOps & Cloud Engineer, and Java Full Stack Developer based in Mumbai, India.",
    url: SITE_URL,
    siteName: "Amitkumar Naidu",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amitkumar Naidu — Cloud, DevOps & Full Stack Engineer",
    description:
      "Portfolio of Amitkumar Naidu — AWS Certified Solutions Architect, DevOps & Cloud Engineer, and Java Full Stack Developer based in Mumbai, India.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`h-full antialiased ${inter.variable} ${figtree.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-full flex flex-col bg-[#f6f4f0] text-[#171412]">
        <Suspense fallback={null}>
          <NavigationProgress />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
