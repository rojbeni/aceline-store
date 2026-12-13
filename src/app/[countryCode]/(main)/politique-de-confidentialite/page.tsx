import { Metadata } from "next"

import { buildAlternates, SITE_NAME } from "@lib/util/seo"
import { SUPPORT_PAGES } from "@lib/util/site-pages"
import { getBreadcrumbJsonLd } from "@lib/util/structured-data"
import JsonLd from "@modules/common/components/json-ld"
import PrivacyPolicyTemplate from "@modules/support/templates/privacy-policy"

type Props = {
  params: Promise<{ countryCode: string }>
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { countryCode } = await props.params

  return {
    title: "Politique de confidentialité",
    description: `Comment ${SITE_NAME} collecte, utilise et protège vos données personnelles, conformément à la loi organique n° 2004-63 sur la protection des données à caractère personnel.`,
    alternates: await buildAlternates(countryCode, SUPPORT_PAGES.privacy),
  }
}

export default async function PrivacyPolicyPage(props: Props) {
  const { countryCode } = await props.params

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd(countryCode, [
          {
            name: "Politique de confidentialité",
            path: SUPPORT_PAGES.privacy,
          },
        ])}
      />
      <PrivacyPolicyTemplate />
    </>
  )
}
