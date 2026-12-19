import type { Metadata } from "next";

import { LegalShell } from "@/components/sections/LegalShell";
import { clinic } from "@/lib/content";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité du Centre du Docteur Hannouni : données collectées via le formulaire de rendez-vous, finalités, durée de conservation et vos droits (loi 09-08, RGPD).",
  alternates: { canonical: "/politique-de-confidentialite" },
  robots: { index: true, follow: true },
};

export default function PolitiqueConfidentialite() {
  return (
    <LegalShell
      eyebrow="Protection des données"
      title="Politique de confidentialité"
      lastUpdated="octobre 2026"
    >
      <p>
        Le Centre du Docteur Hannouni accorde une importance primordiale à la protection de
        vos données personnelles et au respect du secret médical. La présente politique
        explique quelles informations nous collectons, pourquoi, comment elles sont
        traitées et quels sont vos droits.
      </p>

      <h2>Responsable du traitement</h2>
      <p>
        Le responsable du traitement est le <strong>Centre du Docteur Hannouni</strong>,
        représenté par le Dr Hannouni Youssef.
      </p>
      <address>
        {clinic.address.line1}, {clinic.address.line2}
        <br />
        {clinic.address.city}, {clinic.address.country}
        <br />
        <a href={`mailto:${clinic.email}`}>{clinic.email}</a> ·{" "}
        <a href={`tel:${clinic.phoneE164}`}>{clinic.phoneDisplay}</a>
      </address>

      <h2>Données que nous collectons</h2>
      <p>
        Lorsque vous remplissez le formulaire de demande de rendez-vous, nous collectons
        uniquement les informations que vous nous transmettez volontairement :
      </p>
      <ul>
        <li>Civilité, prénom et nom</li>
        <li>Date de naissance</li>
        <li>Adresse e-mail et numéro de téléphone</li>
        <li>Date de rendez-vous souhaitée</li>
        <li>Intervention concernée par votre demande</li>
        <li>Adresse, ville et pays (le cas échéant)</li>
        <li>Le message libre que vous rédigez</li>
      </ul>
      <p>
        Nous ne collectons aucune donnée au-delà de ce que vous saisissez. Nous vous
        invitons à ne pas communiquer d&apos;informations médicales sensibles dans le champ
        de message libre : celles-ci seront abordées lors de la consultation.
      </p>

      <h2>Finalités du traitement</h2>
      <ul>
        <li>Traiter et organiser votre demande de rendez-vous ;</li>
        <li>Vous recontacter afin de fixer une consultation ;</li>
        <li>Assurer le suivi de votre dossier dans le respect du secret médical.</li>
      </ul>

      <h2>Base légale</h2>
      <p>
        Le traitement repose sur votre <strong>consentement explicite</strong>, recueilli
        via la case à cocher du formulaire, ainsi que sur l&apos;intérêt légitime du centre
        à répondre à votre demande.
      </p>

      <h2>Cookies et traceurs</h2>
      <p>
        Ce site utilise la balise de mesure <strong>Google Ads</strong>, dont l&apos;unique
        objet est de savoir si une demande de rendez-vous ou un appel fait suite au clic
        sur l&apos;une de nos annonces. Elle dépose à cette fin un cookie de mesure
        publicitaire.
      </p>
      <p>
        Lorsque vous envoyez une demande de rendez-vous, l&apos;adresse e-mail que vous
        avez saisie est transformée <strong>dans votre navigateur</strong> en une empreinte
        irréversible : un code calculé à partir de l&apos;adresse, dont il est impossible
        de retrouver l&apos;adresse d&apos;origine. C&apos;est ce code, et non votre
        adresse, qui est transmis à Google. L&apos;adresse elle-même ne quitte jamais la
        page.
      </p>
      <p>
        Ce code sert uniquement à rattacher votre demande à l&apos;annonce qui vous a
        amené sur le site, en le comparant à celui des adresses déjà connues de Google. Il
        ne sert pas à vous adresser de la publicité, et il n&apos;apprend au centre rien
        que vous ne lui ayez déjà écrit dans le formulaire.
      </p>
      <p>
        <strong>
          Votre nom, votre numéro de téléphone, le motif de votre demande et la date
          souhaitée ne sont transmis à personne d&apos;autre que le centre.
        </strong>{" "}
        Aucun bouton de réseau social et aucun profilage publicitaire ne sont présents
        sur ce site.
      </p>
      <p>
        Nous mesurons par ailleurs la fréquentation du site avec <strong>Umami</strong>,
        un outil installé sur le serveur de notre prestataire technique, en France.
        Il <strong>ne dépose aucun cookie</strong> et ne crée aucun identifiant qui
        permettrait de vous reconnaître d&apos;une visite à l&apos;autre : il compte les
        pages consultées, le type d&apos;appareil, le pays et le site qui vous a amené
        jusqu&apos;à nous. Ces mesures ne sont jamais rapprochées de votre demande de
        rendez-vous, ne sont transmises à aucun tiers et ne servent à aucune publicité.
        Le détail est effacé au bout de six mois ; seuls des totaux mensuels, qui ne
        se rapportent à personne, sont conservés douze mois.
      </p>
      <p>
        Pour vous opposer à l&apos;une ou l&apos;autre de ces mesures, bloquez-les depuis
        les réglages de votre navigateur ou au moyen d&apos;une extension dédiée : ni le
        cookie, ni l&apos;empreinte, ni le comptage des visites ne sont alors transmis. Le
        site, le formulaire de prise de rendez-vous et les liens téléphoniques continuent
        de fonctionner normalement. Vous pouvez également nous écrire à{" "}
        <a href={`mailto:${clinic.email}`}>{clinic.email}</a> pour exercer les droits
        décrits plus bas.
      </p>

      <h2>Destinataires et sous-traitants</h2>
      <p>
        Vos données sont destinées au seul personnel habilité du Centre du Docteur
        Hannouni. Elles peuvent être traitées, pour notre compte et selon nos instructions,
        par des prestataires techniques (hébergement du site, automatisation sécurisée de
        la prise de rendez-vous, mesure de nos campagnes publicitaires). Le site étant
        hébergé par Vercel Inc. (États-Unis) et la mesure de fréquentation par un serveur
        situé en France, un transfert de données en dehors du Maroc peut intervenir ; ce
        transfert est encadré par des garanties appropriées.
      </p>

      <h2>Durée de conservation</h2>
      <p>
        Vos données sont conservées le temps nécessaire au traitement de votre demande,
        puis conservées conformément aux obligations légales applicables aux données de
        santé, ou supprimées sur votre demande lorsqu&apos;aucune obligation de conservation
        ne s&apos;applique.
      </p>

      <h2>Sécurité</h2>
      <p>
        Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour
        protéger vos données : transmission chiffrée (HTTPS), accès restreint aux seules
        personnes habilitées et hébergement sécurisé.
      </p>

      <h2>Vos droits</h2>
      <p>
        Conformément à la loi marocaine n° 09-08 relative à la protection des personnes
        physiques à l&apos;égard du traitement des données à caractère personnel, ainsi
        qu&apos;aux principes du Règlement Général sur la Protection des Données (RGPD), vous
        disposez des droits suivants :
      </p>
      <ul>
        <li>Droit d&apos;accès à vos données ;</li>
        <li>Droit de rectification ;</li>
        <li>Droit de suppression (« droit à l&apos;oubli ») ;</li>
        <li>Droit d&apos;opposition et de limitation du traitement ;</li>
        <li>Droit à la portabilité de vos données.</li>
      </ul>
      <p>
        Pour exercer ces droits, contactez-nous à{" "}
        <a href={`mailto:${clinic.email}`}>{clinic.email}</a>. Vous pouvez également
        introduire une réclamation auprès de la CNDP (Commission Nationale de contrôle de la
        protection des Données à caractère Personnel —{" "}
        <a href="https://www.cndp.ma" target="_blank" rel="noopener noreferrer">
          cndp.ma
        </a>
        ).
      </p>

      <h2>Contact</h2>
      <p>
        Pour toute question relative à cette politique :{" "}
        <a href={`mailto:${clinic.email}`}>{clinic.email}</a> ·{" "}
        <a href={`tel:${clinic.phoneE164}`}>{clinic.phoneDisplay}</a>.
      </p>
    </LegalShell>
  );
}
