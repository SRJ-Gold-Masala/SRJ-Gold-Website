import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/globals.css";
import { Providers } from "./providers";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

// Fonts are kept inside the project (variable woff2 files, latin subset) instead of
// next/font/google: on Vercel the build failed while downloading them from Google
// ("Cannot read properties of null (reading '1')" in next/font).
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond.woff2",        weight: "300 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display:  "swap",
});

const dmSans = localFont({
  src: [{ path: "./fonts/dm-sans.woff2", weight: "100 1000", style: "normal" }],
  variable: "--font-dm-sans",
  display:  "swap",
});

export const metadata: Metadata = {
  title: {
    default:  "SRJ Gold Spices — Taste Beyond the Limit",
    template: "%s | SRJ Gold Spices",
  },
  description:
    "Premium stone-ground, sun-dried spices from India's finest farms. Pure, unadulterated flavour since 1981.",
  keywords:  ["spices", "masala", "indian spices", "srj gold", "byadgi chilli", "turmeric powder", "coriander powder"],
  authors:   [{ name: "SRJ Gold Spices" }],
  openGraph: {
    type:        "website",
    locale:      "en_IN",
    url:         "https://srjgoldmasala.in",
    siteName:    "SRJ Gold Spices",
    title:       "SRJ Gold Spices — Taste Beyond the Limit",
    description: "Premium pure spices since 1981.",
  },
  twitter: {
    card:  "summary_large_image",
    title: "SRJ Gold Spices",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        <Providers>{children}</Providers>
        <WhatsAppButton />
        
        <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "SRJ Gold Spices",
            url: "https://srjgoldmasala.in",
            logo: "https://srjgoldmasala.in/images/v2/logo.jpeg",
            image: "https://srjgoldmasala.in/images/v2/logo.jpeg",
            description:
            "Premium stone-ground, sun-dried spices from India's finest farms. Pure, unadulterated flavour since 1981.",
          
          }),
        }}
        />
        </body>
    </html>
  );
}
