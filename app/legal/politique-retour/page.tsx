import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de Retour - Kayeen | سياسة الإرجاع",
  description: "Politique de retour et remboursement de Kayeen SARL pour les genouillères médicales au Maroc.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function PolitiqueRetourPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Politique de Retour et Remboursement</h1>
          <p className="text-muted-foreground mb-8">
            Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
          </p>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">1. Droit de rétractation</h2>
              <p>
                Conformément à la législation marocaine, vous disposez d'un délai de 7 jours 
                pour exercer votre droit de rétractation à compter de la réception du produit.
              </p>
              <div className="bg-accent/10 border border-accent/30 p-6 rounded-lg mt-4">
                <p className="font-semibold text-accent">⚠️ Important :</p>
                <p>
                  Le produit doit être retourné dans son emballage d'origine, non utilisé, 
                  avec tous les accessoires et la documentation.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">2. Conditions de retour</h2>
              <h3 className="text-xl font-semibold mb-3">2.1 Produits éligibles au retour</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Produit non utilisé et dans son emballage d'origine</li>
                <li>Produit non endommagé</li>
                <li>Retour dans les 7 jours suivant la livraison</li>
                <li>Produit accompagné de sa facture</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 mt-6">2.2 Produits non éligibles</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Produits utilisés ou endommagés</li>
                <li>Produits personnalisés</li>
                <li>Produits retournés après le délai de 7 jours</li>
                <li>Produits sans emballage d'origine</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">3. Procédure de retour</h2>
              <h3 className="text-xl font-semibold mb-3">3.1 Demande de retour</h3>
              <p>Pour retourner un produit, vous devez :</p>
              <ol className="list-decimal pl-6 space-y-2">
                <li>Nous contacter par email à contact@kayeen.ma ou par téléphone au +212 5XX-XXXXXX</li>
                <li>Fournir votre numéro de commande</li>
                <li>Expliquer la raison du retour</li>
                <li>Attendre notre confirmation</li>
              </ol>

              <h3 className="text-xl font-semibold mb-3 mt-6">3.2 Préparation du retour</h3>
              <p>Une fois votre demande approuvée :</p>
              <ol className="list-decimal pl-6 space-y-2">
                <li>Remettez le produit dans son emballage d'origine</li>
                <li>Incluez la facture de commande</li>
                <li>Ajoutez une note avec votre nom et numéro de commande</li>
                <li>Contactez-nous pour organiser la récupération</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">4. Remboursement</h2>
              <h3 className="text-xl font-semibold mb-3">4.1 Modalités de remboursement</h3>
              <p>
                Une fois le produit retourné et vérifié, nous procédons au remboursement 
                dans les 5 à 10 jours ouvrables.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Remboursement intégral du montant payé</li>
                <li>Frais de retour à notre charge</li>
                <li>Remboursement par le même moyen de paiement utilisé</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3 mt-6">4.2 Délais de remboursement</h3>
              <div className="bg-muted p-6 rounded-lg">
                <p><strong>Virement bancaire :</strong> 5 à 10 jours ouvrables</p>
                <p><strong>Espèces :</strong> Remboursement immédiat lors de la récupération</p>
                <p><strong>Chèque :</strong> 10 à 15 jours ouvrables</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">5. Échange de produit</h2>
              <p>
                Si vous souhaitez échanger votre produit contre une autre taille ou un autre modèle, 
                contactez-nous dans les 7 jours suivant la livraison.
              </p>
              <p>
                Les frais d'échange sont à notre charge. Nous vous enverrons le nouveau produit 
                dès réception de l'ancien.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">6. Produits défectueux</h2>
              <p>
                Si vous recevez un produit défectueux ou non conforme à votre commande, 
                contactez-nous immédiatement.
              </p>
              <p>
                Nous nous engageons à :
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Récupérer le produit défectueux à nos frais</li>
                <li>Vous envoyer un produit de remplacement</li>
                <li>Vous rembourser si aucun remplacement n'est disponible</li>
                <li>Couvrir tous les frais liés à cette situation</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">7. Garantie satisfait ou remboursé</h2>
              <p>
                Tous nos produits bénéficient de notre garantie "Satisfait ou Remboursé" de 30 jours.
              </p>
              <div className="bg-accent/10 border border-accent/30 p-6 rounded-lg">
                <p className="font-semibold text-accent">🎯 Notre engagement :</p>
                <p>
                  Si vous n'êtes pas entièrement satisfait de votre genouillère KAYEEN, 
                  nous vous remboursons intégralement, sans poser de questions.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">8. Contact et support</h2>
              <p>
                Notre équipe est là pour vous accompagner dans votre démarche de retour :
              </p>
              <div className="bg-muted p-6 rounded-lg mt-4">
                <p><strong>Email :</strong> contact@kayeen.ma</p>
                <p><strong>Téléphone :</strong> +212 5XX-XXXXXX</p>
                <p><strong>WhatsApp :</strong> +212 5XX-XXXXXX</p>
                <p><strong>Horaires :</strong> Lundi - Vendredi, 9h - 18h</p>
                <p><strong>Adresse :</strong> 123 Rue Mohammed V, Casablanca, Maroc</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">9. FAQ Retours</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-accent pl-4">
                  <h4 className="font-semibold">Puis-je retourner un produit après 7 jours ?</h4>
                  <p className="text-muted-foreground">
                    Non, le délai de 7 jours est strict. Cependant, si le produit est défectueux, 
                    contactez-nous pour une solution adaptée.
                  </p>
                </div>
                
                <div className="border-l-4 border-accent pl-4">
                  <h4 className="font-semibold">Qui paie les frais de retour ?</h4>
                  <p className="text-muted-foreground">
                    Les frais de retour sont à notre charge dans tous les cas. 
                    Nous organisons la récupération du produit.
                  </p>
                </div>
                
                <div className="border-l-4 border-accent pl-4">
                  <h4 className="font-semibold">Combien de temps pour le remboursement ?</h4>
                  <p className="text-muted-foreground">
                    Le remboursement est effectué dans les 5 à 10 jours ouvrables 
                    après réception et vérification du produit retourné.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
