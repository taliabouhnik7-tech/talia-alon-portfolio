import type { Metadata } from "next";
import localFont from "next/font/local";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// Schibsted Grotesk (SIL OFL), self-hosted so the build and the page never wait on Google Fonts.
const grotesk = localFont({
  src: "../fonts/SchibstedGrotesk-latin.woff2",
  variable: "--font-grotesk",
  weight: "400 900",
  display: "swap",
});

const description =
  "Portfolio of Talia Alon, a UX/UI designer in Israel with a degree in cognitive and brain sciences. Case studies, real screens and one live product.";

export const metadata: Metadata = {
  metadataBase: new URL("https://talia-alon-portfolio.vercel.app"),
  title: "Talia Alon, UX/UI designer",
  description,
  openGraph: {
    title: "Talia Alon, UX/UI designer",
    description,
    url: "/",
    siteName: "Talia Alon",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Talia Alon, UX/UI designer" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grotesk.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-frame font-sans text-graphite">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-graphite focus:px-4 focus:py-2 focus:text-[15px] focus:font-medium focus:text-frame"
        >
          Skip to content
        </a>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
