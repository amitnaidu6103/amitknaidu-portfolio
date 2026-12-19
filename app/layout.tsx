import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Figtree, IBM_Plex_Mono, Inter } from "next/font/google";
import { PortfolioAnalytics } from "@/components/analytics/portfolio-analytics";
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

const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Amitkumar Naidu",
  title: {
    default: "Amitkumar Naidu | Cloud & DevOps Engineer",
    template: "%s",
  },
  description:
    "Portfolio of Amitkumar Naidu — AWS Certified Solutions Architect, DevOps & Cloud Engineer, and Java Full Stack Developer based in Mumbai, India.",
  keywords: [
    "Amitkumar Naidu",
    "AWS Solutions Architect",
    "DevOps Engineer",
    "Cloud Engineer",
    "Terraform",
    "Kubernetes",
    "Docker",
    "CI/CD",
    "Java Full Stack",
    "Spring Boot",
    "Next.js Portfolio",
  ],
  authors: [{ name: "Amitkumar Naidu", url: SITE_URL }],
  creator: "Amitkumar Naidu",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  verification: GOOGLE_SITE_VERIFICATION
    ? { google: GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    title: "Amitkumar Naidu — Cloud, DevOps & Full Stack Engineer",
    description:
      "Portfolio of Amitkumar Naidu — AWS Certified Solutions Architect, DevOps & Cloud Engineer, and Java Full Stack Developer based in Mumbai, India.",
    url: SITE_URL,
    siteName: "Amitkumar Naidu",
    locale: "en_IN",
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
        <PortfolioAnalytics />
      </body>
    </html>
  );
}
