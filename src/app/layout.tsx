import { getBaseURL } from "@lib/util/env"
import { DEFAULT_DESCRIPTION, SITE_NAME } from "@lib/util/seo"
import { Metadata } from "next"
import { Barlow_Condensed, Geist } from 'next/font/google';
import "styles/globals.css"
import { GoogleAnalytics } from "@next/third-parties/google"
import { getLocale } from "@lib/data/locale-actions"
import { TranslationProvider } from "@lib/context/translation-context"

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

export default async function RootLayout(props: { children: React.ReactNode }) {
  const locale = await getLocale()
  const langCode = locale ? locale.split("-")[0].toLowerCase() : "en"

  return (
    <html lang={langCode} className={`${font.variable} ${displayFont.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t="dark"}var r=document.documentElement;r.classList.toggle("dark",t==="dark");r.setAttribute("data-mode",t)}catch(e){document.documentElement.classList.add("dark")}})();`,
          }}
        />
      </head>
      <body className={font.className}>
        <TranslationProvider locale={locale}>
          <main className="relative flex flex-col min-h-screen">{props.children}</main>
        </TranslationProvider>
      </body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ""} />
    </html>
  )
}
