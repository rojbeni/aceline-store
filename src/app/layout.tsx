import { getBaseURL } from "@lib/util/env"
import { DEFAULT_DESCRIPTION, SITE_NAME } from "@lib/util/seo"
import { Metadata, Viewport } from "next"
import { Barlow_Condensed, Geist } from 'next/font/google';
import "styles/globals.css"
import Script from "next/script"
import { getLocale } from "@lib/data/locale-actions"
import { TranslationProvider } from "@lib/context/translation-context"
import { THEME_COLORS } from "@lib/util/theme-colors"

// Variable font — every weight from 100–900 is available, so font-semibold /
// font-bold render true weights instead of browser-faked bold.
const font = Geist({ subsets: ['latin'], variable: '--font-geist' });
// Condensed display face for headlines only (font-display); body/UI stay Geist.
const displayFont = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "fr_TN",
  },
}

// viewport-fit=cover lets fixed bars reach the screen edge; they pad
// themselves back with env(safe-area-inset-*). resizes-content makes the
// Android keyboard shrink the layout so bottom-pinned UI stays visible.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const locale = await getLocale()
  const langCode = locale ? locale.split("-")[0].toLowerCase() : "en"

  return (
    <html lang={langCode} className={`${font.variable} ${displayFont.variable}`} suppressHydrationWarning>
      <head>
        {/* Browser chrome / status bar colour. The theme is a class, not the
            OS setting, so the value is set from the theme, not a media query. */}
        <meta name="theme-color" content={THEME_COLORS.dark} />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t="dark"}var r=document.documentElement;r.classList.toggle("dark",t==="dark");r.setAttribute("data-mode",t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==="dark"?"${THEME_COLORS.dark}":"${THEME_COLORS.light}"}catch(e){document.documentElement.classList.add("dark")}})();`,
          }}
        />
      </head>
      <body className={font.className}>
        <TranslationProvider locale={locale}>
          <main className="relative flex flex-col min-h-screen">{props.children}</main>
        </TranslationProvider>
      </body>
      {/* Umami analytics. data-domains limits tracking to the live hostnames,
          so local dev and preview builds don't pollute the stats. */}
      {process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID && (
        <Script
          src={`${process.env.NEXT_PUBLIC_UMAMI_URL || "https://umami.iochi.online"}/script.js`}
          data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
          data-domains={process.env.NEXT_PUBLIC_UMAMI_DOMAINS || "aceline.online,store.aceline.online"}
          strategy="afterInteractive"
        />
      )}
    </html>
  )
}
