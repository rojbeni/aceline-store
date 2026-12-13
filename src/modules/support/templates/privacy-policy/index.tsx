import {
  BarChart3,
  Clock,
  Cookie,
  Database,
  Lock,
  Share2,
  ShieldCheck,
  Target,
} from "lucide-react"

import { PHONE_DISPLAY, SITE_NAME, WHATSAPP_URL } from "@lib/util/seo"
import { SUPPORT_PAGES } from "@lib/util/site-pages"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import InfoCard from "@modules/support/components/info-card"
import PageHeader from "@modules/support/components/page-header"

/** Bump when the policy's substance changes. */
const LAST_UPDATED = "14 décembre 2026"

const linkClassName =
  "font-semibold text-accent-fg underline-offset-4 hover:underline"

const iconProps = { className: "h-4 w-4", "aria-hidden": true } as const

// Legal copy is written in French only: it is the binding version for a
// Tunisian store, so it is not routed through the translation dictionary.
export default function PrivacyPolicyTemplate() {
  return (
    <div className="content-container max-w-3xl py-10 small:py-16">
      <PageHeader
        title="Politique de confidentialité"
        intro={`${SITE_NAME} attache une grande importance à la protection de vos données personnelles. Cette politique explique quelles données nous collectons, pourquoi, et quels sont vos droits, conformément à la loi organique n° 2004-63 du 27 juillet 2004 portant sur la protection des données à caractère personnel.`}
      />
      <div className="flex flex-col gap-4">
        <InfoCard
          icon={<Database {...iconProps} />}
          title="Données que nous collectons"
          data-testid="privacy-data-collected"
        >
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>Identité et contact :</strong> nom, prénom, adresse
              e-mail et numéro de téléphone.
            </li>
            <li>
              <strong>Livraison et facturation :</strong> adresse postale,
              ville et code postal.
            </li>
            <li>
              <strong>Commandes :</strong> articles achetés, montants,
              historique de commandes et échanges avec notre service client.
            </li>
            <li>
              <strong>Compte client :</strong> identifiants de connexion (le
              mot de passe est stocké sous forme chiffrée).
            </li>
            <li>
              <strong>Navigation :</strong> statistiques de visite anonymes
              (pages vues, type d&apos;appareil, pays).
            </li>
          </ul>
          <p className="mt-2">
            Nous ne collectons jamais vos données bancaires : le paiement en
            ligne est traité directement par notre prestataire de paiement
            sécurisé.
          </p>
        </InfoCard>

        <InfoCard
          icon={<Target {...iconProps} />}
          title="Pourquoi nous les utilisons"
          data-testid="privacy-purposes"
        >
          <ul className="list-disc space-y-1 pl-5">
            <li>Traiter, expédier et suivre vos commandes.</li>
            <li>Gérer votre compte client et vos retours.</li>
            <li>
              Vous contacter au sujet d&apos;une commande (téléphone, WhatsApp
              ou e-mail).
            </li>
            <li>Améliorer notre site et la qualité de notre service.</li>
            <li>Respecter nos obligations légales et comptables.</li>
          </ul>
          <p className="mt-2">
            Vos données ne sont jamais vendues ni utilisées à des fins
            publicitaires sans votre consentement.
          </p>
        </InfoCard>

        <InfoCard
          icon={<Share2 {...iconProps} />}
          title="Avec qui nous les partageons"
          data-testid="privacy-sharing"
        >
          <p>
            Vos données ne sont transmises qu&apos;aux prestataires
            strictement nécessaires à l&apos;exécution de votre commande :
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>le transporteur chargé de la livraison ;</li>
            <li>
              notre prestataire de paiement en ligne (par exemple Konnect) ;
            </li>
            <li>notre hébergeur, qui stocke les données du site.</li>
          </ul>
          <p className="mt-2">
            Nous pouvons également communiquer des données aux autorités
            lorsque la loi l&apos;exige.
          </p>
        </InfoCard>

        <InfoCard
          icon={<Cookie {...iconProps} />}
          title="Cookies"
          data-testid="privacy-cookies"
        >
          <p>
            Nous utilisons uniquement des cookies techniques, indispensables au
            fonctionnement du site : mémoriser votre panier, maintenir votre
            session lorsque vous êtes connecté et retenir votre langue
            préférée. Aucun cookie publicitaire ni de traçage tiers n&apos;est
            déposé.
          </p>
        </InfoCard>

        <InfoCard
          icon={<BarChart3 {...iconProps} />}
          title="Mesure d'audience"
          data-testid="privacy-analytics"
        >
          <p>
            Nous mesurons la fréquentation du site avec Umami, un outil
            respectueux de la vie privée qui ne dépose aucun cookie et ne
            collecte aucune donnée permettant de vous identifier
            personnellement.
          </p>
        </InfoCard>

        <InfoCard
          icon={<Clock {...iconProps} />}
          title="Durée de conservation"
          data-testid="privacy-retention"
        >
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Données de compte : tant que votre compte est actif, puis
              supprimées sur demande.
            </li>
            <li>
              Données de commande et de facturation : pendant la durée imposée
              par la législation comptable et fiscale tunisienne.
            </li>
            <li>
              Échanges avec le service client : jusqu&apos;à 3 ans après le
              dernier contact.
            </li>
          </ul>
        </InfoCard>

        <InfoCard
          icon={<Lock {...iconProps} />}
          title="Sécurité"
          data-testid="privacy-security"
        >
          <p>
            Le site est entièrement servi en HTTPS, les mots de passe sont
            chiffrés et l&apos;accès aux données est limité aux seules
            personnes qui en ont besoin pour traiter vos commandes.
          </p>
        </InfoCard>

        <InfoCard
          icon={<ShieldCheck {...iconProps} />}
          title="Vos droits"
          data-testid="privacy-rights"
        >
          <p>
            Conformément à la loi organique n° 2004-63, vous disposez
            d&apos;un droit d&apos;accès, de rectification et
            d&apos;opposition au traitement de vos données, ainsi que du droit
            d&apos;en demander la suppression. Pour exercer ces droits,
            contactez-nous par téléphone ou{" "}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClassName}
            >
              WhatsApp
            </a>{" "}
            au {PHONE_DISPLAY}, ou via notre{" "}
            <LocalizedClientLink
              href={SUPPORT_PAGES.contact}
              className={linkClassName}
              data-testid="privacy-contact-link"
            >
              page de contact
            </LocalizedClientLink>
            .
          </p>
          <p className="mt-2">
            Vous pouvez également adresser une réclamation à l&apos;Instance
            Nationale de Protection des Données Personnelles (INPDP).
          </p>
        </InfoCard>

        <p className="text-small-regular text-surface-on-variant">
          Nous pouvons modifier cette politique pour refléter l&apos;évolution
          de nos services ou de la réglementation. Dernière mise à jour :{" "}
          {LAST_UPDATED}.
        </p>
      </div>
    </div>
  )
}
