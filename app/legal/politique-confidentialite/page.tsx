import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de Confidentialité - Kayeen | سياسة الخصوصية",
  description: "Politique de confidentialité de Kayeen SARL concernant la collecte et l'utilisation des données personnelles.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Politique de Confidentialité</h1>
          <p className="text-muted-foreground mb-8">
            Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
          </p>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
              <p>
                Kayeen SARL (ci-après "nous", "notre" ou "nos") s'engage à protéger votre vie privée. 
                Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons 
                vos informations personnelles lorsque vous utilisez notre site web kayeen.ma.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">2. Informations que nous collectons</h2>
              <h3 className="text-xl font-semibold mb-3">2.1 Informations que vous nous fournissez</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Nom complet</li>
                <li>Numéro de téléphone</li>
                <li>Adresse email (optionnel)</li>
                <li>Adresse de livraison</li>
                <li>Ville</li>
                <li>Informations de commande</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 mt-6">2.2 Informations collectées automatiquement</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Adresse IP</li>
                <li>Type de navigateur</li>
                <li>Pages visitées</li>
                <li>Durée de visite</li>
                <li>Données de navigation</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">3. Comment nous utilisons vos informations</h2>
              <p>Nous utilisons vos informations personnelles pour :</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Traiter et expédier vos commandes</li>
                <li>Vous contacter concernant votre commande</li>
                <li>Améliorer nos produits et services</li>
                <li>Vous envoyer des communications marketing (avec votre consentement)</li>
                <li>Respecter nos obligations légales</li>
                <li>Prévenir la fraude et assurer la sécurité</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">4. Partage de vos informations</h2>
              <p>
                Nous ne vendons, ne louons ni ne partageons vos informations personnelles avec des tiers, 
                sauf dans les cas suivants :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Avec votre consentement explicite</li>
                <li>Pour respecter une obligation légale</li>
                <li>Avec nos prestataires de services (transporteurs, services de paiement) dans le cadre de l'exécution de votre commande</li>
                <li>Pour protéger nos droits et notre sécurité</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">5. Sécurité de vos données</h2>
              <p>
                Nous mettons en place des mesures de sécurité appropriées pour protéger vos informations 
                personnelles contre l'accès non autorisé, la modification, la divulgation ou la destruction.
              </p>
              <p>
                Ces mesures incluent :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Chiffrement des données sensibles</li>
                <li>Accès restreint aux informations personnelles</li>
                <li>Formation du personnel sur la protection des données</li>
                <li>Audits de sécurité réguliers</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">6. Conservation des données</h2>
              <p>
                Nous conservons vos informations personnelles aussi longtemps que nécessaire pour :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Fournir nos services</li>
                <li>Respecter nos obligations légales</li>
                <li>Résoudre les litiges</li>
                <li>Faire respecter nos accords</li>
              </ul>
              <p>
                En général, nous conservons les données de commande pendant 5 ans et les données de contact 
                jusqu'à ce que vous demandiez leur suppression.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">7. Vos droits</h2>
              <p>Conformément à la loi marocaine sur la protection des données, vous avez le droit de :</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Accéder à vos données personnelles</li>
                <li>Corriger des informations inexactes</li>
                <li>Demander la suppression de vos données</li>
                <li>Vous opposer au traitement de vos données</li>
                <li>Demander la portabilité de vos données</li>
                <li>Retirer votre consentement à tout moment</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">8. Cookies et technologies similaires</h2>
              <p>
                Notre site utilise des cookies pour améliorer votre expérience. Vous pouvez contrôler 
                l'utilisation des cookies via les paramètres de votre navigateur.
              </p>
              <p>
                Types de cookies utilisés :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Cookies essentiels :</strong> Nécessaires au fonctionnement du site</li>
                <li><strong>Cookies analytiques :</strong> Pour comprendre l'utilisation du site</li>
                <li><strong>Cookies marketing :</strong> Pour personnaliser les publicités</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">9. Modifications de cette politique</h2>
              <p>
                Nous pouvons mettre à jour cette politique de confidentialité de temps à autre. 
                Nous vous informerons de tout changement important par email ou via notre site web.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">10. Contact</h2>
              <p>
                Pour toute question concernant cette politique de confidentialité ou pour exercer vos droits, 
                contactez-nous :
              </p>
              <div className="bg-muted p-6 rounded-lg mt-4">
                <p><strong>Email :</strong> privacy@kayeen.ma</p>
                <p><strong>Téléphone :</strong> +212 5XX-XXXXXX</p>
                <p><strong>Adresse :</strong> 123 Rue Mohammed V, Casablanca, Maroc</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
