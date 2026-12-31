import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/site-header";
import { person, site, socials } from "@/data/portfolio";
import { siteScript, speculationRules } from "@/lib/site-script";
import { THEME_COLORS } from "@/lib/theme";
import "@/styles/globals.css";

/*
 * Anek Latin, an open-source typeface from Mumbai (assets/fonts/OFL-AnekLatin.txt),
 * cut down to the characters and widths the site uses: a wide bold for
 * headings and a normal width for everything else, 38 KB together.
 */
const text = localFont({
  src: "../assets/fonts/anek-latin-text.woff2",
  weight: "400 700",
  variable: "--font-text",
  display: "swap",
});
const display = localFont({
  src: "../assets/fonts/anek-latin-display.woff2",
  weight: "750",
  variable: "--font-display",
  display: "swap",
});

const xHandle = socials.find((social) => social.id === "x")?.handle;

// Ownership checks for Google Search Console and Bing Webmaster Tools: set
// these in the hosting environment (e.g. Vercel → Settings → Environment
// Variables) to the codes those tools give you, then redeploy.
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${person.name}`,
  },
  description: site.description,
  applicationName: person.name,
  authors: [{ name: person.name, url: `${site.url}/about` }],
  creator: person.name,
  publisher: person.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: person.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
    firstName: person.givenName,
    lastName: person.familyName,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    creator: xHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, address: false, email: false },
  category: "science",
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: THEME_COLORS.light,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${text.variable} ${display.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: siteScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        {/* Tells screen readers that something was copied. */}
        <p id="status" role="status" className="sr-only" />
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: speculationRules }} />
      </body>
    </html>
  );
}
