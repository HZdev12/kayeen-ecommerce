import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions Générales de Vente - Kayeen | الشروط والأحكام",
  description: "Conditions générales de vente de Kayeen SARL pour l'achat de genouillères médicales au Maroc.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ConditionsGeneralesPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Conditions Générales de Vente</h1>
          <p className="text-muted-foreground mb-8">
            Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
          </p>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">1. Objet</h2>
              <p>
                Les présentes conditions générales de vente (CGV) régissent les relations contractuelles 
                entre Kayeen SARL et ses clients pour la vente de genouillères médicales via le site 
                kayeen.ma.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">2. Informations sur l'entreprise</h2>
              <div className="bg-muted p-6 rounded-lg">
                <p><strong>Kayeen SARL</strong></p>
                <p>123 Rue Mohammed V, Casablanca, Maroc</p>
                <p>Téléphone : +212 5XX-XXXXXX</p>
                <p>Email : contact@kayeen.ma</p>
                <p>R.C. : [Numéro d'enregistrement]</p>
                <p>I.F. : [Identifiant fiscal]</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">3. Produits</h2>
              <p>
                Kayeen SARL commercialise des genouillères médicales de haute qualité, 
                destinées au soulagement des douleurs articulaires et à la récupération.
              </p>
              <p>
                Les caractéristiques, prix et disponibilités des produits sont indiqués sur le site. 
                Nous nous réservons le droit de modifier ces informations à tout moment.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">4. Commandes</h2>
              <h3 className="text-xl font-semibold mb-3">4.1 Processus de commande</h3>
              <p>Pour passer commande, le client doit :</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Remplir le formulaire de commande en ligne</li>
                <li>Fournir ses informations de livraison</li>
                <li>Choisir le mode de paiement</li>
                <li>Confirmer sa commande</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 mt-6">4.2 Confirmation de commande</h3>
              <p>
                Toute commande fait l'objet d'une confirmation par email. Cette confirmation 
                vaut acceptation de la commande par Kayeen SARL.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">5. Prix et modalités de paiement</h2>
              <h3 className="text-xl font-semibold mb-3">5.1 Prix</h3>
              <p>
                Les prix sont indiqués en dirhams marocains (MAD), toutes taxes comprises. 
                Ils sont fermes et non révisables pendant leur période de validité.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">5.2 Modalités de paiement</h3>
              <p>Nous acceptons uniquement le paiement à la livraison (cash on delivery).</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Paiement en espèces à la réception du colis</li>
                <li>Vérification du produit avant paiement</li>
                <li>Pas de frais de livraison supplémentaires</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">6. Livraison</h2>
              <h3 className="text-xl font-semibold mb-3">6.1 Zones de livraison</h3>
              <p>Nous livrons dans toutes les villes du Maroc :</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Casablanca, Rabat, Marrakech</li>
                <li>Fès, Tanger, Agadir</li>
                <li>Meknès, Oujda, Kénitra</li>
                <li>Et toutes les autres villes marocaines</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 mt-6">6.2 Délais de livraison</h3>
              <p>
                Les délais de livraison sont de 24 à 48 heures pour les grandes villes 
                et de 2 à 5 jours pour les autres régions.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">6.3 Frais de livraison</h3>
              <p>
                La livraison est gratuite sur tout le territoire marocain pour toutes les commandes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">7. Droit de rétractation</h2>
              <p>
                Conformément à la législation marocaine, vous disposez d'un délai de 7 jours 
                pour exercer votre droit de rétractation à compter de la réception du produit.
              </p>
              <p>
                Pour exercer ce droit, contactez-nous par email à contact@kayeen.ma 
                ou par téléphone au +212 5XX-XXXXXX.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">8. Garantie et SAV</h2>
              <h3 className="text-xl font-semibold mb-3">8.1 Garantie produit</h3>
              <p>
                Tous nos produits bénéficient d'une garantie de 30 jours satisfait ou remboursé.
              </p>

              <h3 className="text-xl font-semibold mb-3 mt-6">8.2 Service après-vente</h3>
              <p>
                Notre équipe SAV est disponible du lundi au vendredi de 9h à 18h pour vous accompagner.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">9. Responsabilité</h2>
              <p>
                Kayeen SARL s'engage à livrer des produits conformes à leur description. 
                Notre responsabilité ne saurait être engagée en cas de :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Utilisation inappropriée du produit</li>
                <li>Non-respect des instructions d'utilisation</li>
                <li>Force majeure</li>
                <li>Retard de livraison dû au transporteur</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">10. Protection des données</h2>
              <p>
                Le traitement de vos données personnelles est régi par notre politique de confidentialité, 
                accessible sur le site. Nous nous engageons à protéger vos informations personnelles.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">11. Droit applicable et juridiction</h2>
              <p>
                Les présentes CGV sont soumises au droit marocain. En cas de litige, 
                les tribunaux de Casablanca seront seuls compétents.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">12. Contact</h2>
              <p>
                Pour toute question concernant ces conditions générales de vente :
              </p>
              <div className="bg-muted p-6 rounded-lg mt-4">
                <p><strong>Email :</strong> contact@kayeen.ma</p>
                <p><strong>Téléphone :</strong> +212 5XX-XXXXXX</p>
                <p><strong>Adresse :</strong> 123 Rue Mohammed V, Casablanca, Maroc</p>
                <p><strong>Horaires :</strong> Lundi - Vendredi, 9h - 18h</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
