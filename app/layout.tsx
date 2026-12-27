import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { JsonLd } from "@/components/JsonLd";
import { businessSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const display = localFont({
  src: [
    { path: "./fonts/fraunces-latin-wght-normal.woff2", style: "normal" },
    { path: "./fonts/fraunces-latin-ext-wght-normal.woff2", style: "normal" },
  ],
  weight: "100 900",
  variable: "--font-head",
  display: "swap",
});

const text = localFont({
  src: [
    { path: "./fonts/nunito-sans-latin-wght-normal.woff2", style: "normal" },
    { path: "./fonts/nunito-sans-latin-ext-wght-normal.woff2", style: "normal" },
  ],
  weight: "200 1000",
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: "Jardinero en Sabadell | Alexandro", template: "%s" },
  description:
    "Jardinero en Sabadell con 27 años de experiencia: mantenimiento, diseño de jardines, poda, césped artificial, riego y desbroce. Tel. 931 22 38 83.",
  applicationName: site.name,
  openGraph: { type: "website", locale: "es_ES", siteName: site.name },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#24331B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${text.variable}`}>
      <body>
        <a href="#contenido" className="skip-link">Saltar al contenido</a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <MobileCallBar />
        <JsonLd data={businessSchema} />
      </body>
    </html>
  );
}
