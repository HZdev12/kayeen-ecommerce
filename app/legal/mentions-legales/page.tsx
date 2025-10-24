import type { Metadata } from "next";
import { useLanguage } from "@/lib/language-context";

export const metadata: Metadata = {
  title: "Mentions Légales - Kayeen | الشروط القانونية",
  description: "Mentions légales et informations sur Kayeen SARL, société spécialisée dans les genouillères médicales au Maroc.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Mentions Légales</h1>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">1. Informations sur l'entreprise</h2>
              <div className="bg-muted p-6 rounded-lg">
                <p><strong>Raison sociale :</strong> Kayeen SARL</p>
                <p><strong>Forme juridique :</strong> Société à Responsabilité Limitée</p>
                <p><strong>Capital social :</strong> 100 000 MAD</p>
                <p><strong>Siège social :</strong> 123 Rue Mohammed V, Casablanca, Maroc</p>
                <p><strong>Téléphone :</strong> +212 5XX-XXXXXX</p>
                <p><strong>Email :</strong> contact@kayeen.ma</p>
                <p><strong>R.C. :</strong> [Numéro d'enregistrement]</p>
                <p><strong>I.F. :</strong> [Identifiant fiscal]</p>
                <p><strong>Patente :</strong> [Numéro de patente]</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">2. Directeur de publication</h2>
              <p>Le directeur de la publication est le représentant légal de Kayeen SARL.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">3. Hébergement</h2>
              <p>Ce site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">4. Propriété intellectuelle</h2>
              <p>
                L'ensemble de ce site relève de la législation marocaine et internationale sur le droit d'auteur 
                et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour 
                les documents téléchargeables et les représentations iconographiques et photographiques.
              </p>
              <p>
                La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est 
                formellement interdite sauf autorisation expresse du directeur de la publication.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">5. Protection des données personnelles</h2>
              <p>
                Conformément à la loi 09-08 relative à la protection des personnes physiques à l'égard du 
                traitement des données à caractère personnel, Kayeen SARL s'engage à protéger la vie privée 
                de ses utilisateurs.
              </p>
              <p>
                Les données personnelles collectées sur ce site sont utilisées exclusivement pour le traitement 
                des commandes et l'amélioration de nos services. Elles ne sont en aucun cas transmises à des tiers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">6. Cookies</h2>
              <p>
                Ce site utilise des cookies pour améliorer l'expérience utilisateur et analyser le trafic. 
                En continuant à naviguer sur ce site, vous acceptez l'utilisation de cookies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">7. Responsabilité</h2>
              <p>
                Les informations contenues sur ce site sont aussi précises que possible et le site remis à jour 
                à différentes périodes de l'année, mais peut toutefois contenir des inexactitudes ou des omissions.
              </p>
              <p>
                Si vous constatez une lacune, erreur ou ce qui parait être un dysfonctionnement, merci de bien 
                vouloir le signaler par email, à l'adresse contact@kayeen.ma, en décrivant le problème de la 
                manière la plus précise possible.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">8. Droit applicable</h2>
              <p>
                Tout litige en relation avec l'utilisation du site kayeen.ma est soumis au droit marocain. 
                Il est fait attribution exclusive de juridiction aux tribunaux compétents de Casablanca.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">9. Contact</h2>
              <p>
                Pour toute question concernant ces mentions légales, vous pouvez nous contacter :
              </p>
              <div className="bg-muted p-6 rounded-lg mt-4">
                <p><strong>Email :</strong> contact@kayeen.ma</p>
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
