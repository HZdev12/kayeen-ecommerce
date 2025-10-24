"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const faqData = {
  fr: [
    {
      question: "Qu'est-ce que la genouillère KAYEEN Pro ?",
      answer: "La genouillère KAYEEN Pro est un dispositif médical de haute qualité conçu pour soulager les douleurs du genou. Elle offre un soutien thérapeutique, améliore la circulation sanguine et réduit l'inflammation pour une récupération plus rapide."
    },
    {
      question: "Pour qui est conçue cette genouillère ?",
      answer: "Notre genouillère convient à tous ceux qui souffrent de douleurs au genou : personnes âgées avec arthrose, sportifs en récupération, personnes ayant subi une intervention chirurgicale, ou toute personne ressentant des douleurs articulaires au quotidien."
    },
    {
      question: "Comment choisir la bonne taille ?",
      answer: "Mesurez la circonférence de votre genou au niveau de la rotule. Consultez notre guide des tailles détaillé sur la page 'Guide des tailles' pour trouver la taille parfaite. Si vous hésitez, contactez-nous pour un conseil personnalisé."
    },
    {
      question: "Puis-je porter la genouillère toute la journée ?",
      answer: "Oui, notre genouillère est conçue pour un port prolongé. Le tissu respirant et anti-transpiration assure votre confort toute la journée, même lors d'activités intenses."
    },
    {
      question: "Comment laver et entretenir la genouillère ?",
      answer: "Lavez à la main à l'eau tiède avec un savon doux. Rincez abondamment et laissez sécher à l'air libre. Évitez le sèche-linge et le repassage. La genouillère est résistante et gardera ses propriétés après de nombreux lavages."
    },
    {
      question: "Quels sont les délais de livraison ?",
      answer: "Nous livrons dans tout le Maroc : 24-48h pour les grandes villes (Casablanca, Rabat, Marrakech, Fès, Tanger, Agadir) et 2-5 jours pour les autres régions. La livraison est gratuite partout au Maroc."
    },
    {
      question: "Comment se passe le paiement ?",
      answer: "Nous acceptons uniquement le paiement à la livraison (cash on delivery). Vous payez en espèces lors de la réception du colis, après avoir vérifié que le produit vous convient. Aucun paiement en ligne requis."
    },
    {
      question: "Que faire si je ne suis pas satisfait ?",
      answer: "Nous offrons une garantie 'Satisfait ou Remboursé' de 30 jours. Si vous n'êtes pas entièrement satisfait, contactez-nous et nous vous remboursons intégralement, sans poser de questions."
    },
    {
      question: "La genouillère est-elle certifiée médicalement ?",
      answer: "Oui, notre genouillère respecte les normes médicales internationales. Elle est recommandée par les professionnels de santé et conçue selon les standards de qualité les plus élevés."
    },
    {
      question: "Puis-je échanger ma genouillère si la taille ne convient pas ?",
      answer: "Absolument ! Si la taille ne vous convient pas, contactez-nous dans les 7 jours suivant la livraison. Nous organisons l'échange gratuitement et vous envoyons la bonne taille."
    },
    {
      question: "Comment contacter le service client ?",
      answer: "Notre équipe est disponible du lundi au vendredi de 9h à 18h. Contactez-nous par téléphone au +212 5XX-XXXXXX, par email à contact@kayeen.ma, ou via WhatsApp. Nous répondons rapidement à toutes vos questions."
    },
    {
      question: "Y a-t-il des contre-indications ?",
      answer: "Notre genouillère convient à la plupart des utilisateurs. Cependant, en cas de blessure grave, d'infection cutanée ou de problème circulatoire, consultez votre médecin avant utilisation."
    }
  ],
  ar: [
    {
      question: "ما هي دعامة الركبة KAYEEN Pro؟",
      answer: "دعامة الركبة KAYEEN Pro هي جهاز طبي عالي الجودة مصمم لتخفيف آلام الركبة. توفر دعماً علاجياً، وتحسن الدورة الدموية، وتقلل الالتهاب للتعافي السريع."
    },
    {
      question: "لمن صممت هذه الدعامة؟",
      answer: "دعامتنا مناسبة لجميع من يعانون من آلام الركبة: كبار السن مع التهاب المفاصل، الرياضيون في التعافي، من خضعوا لجراحة، أو أي شخص يعاني من آلام مفصلية يومية."
    },
    {
      question: "كيف أختار المقاس المناسب؟",
      answer: "قم بقياس محيط ركبتك عند مستوى الرضفة. راجع دليل المقاسات المفصل في صفحة 'دليل المقاسات' للعثور على المقاس المثالي. إذا كنت متردداً، اتصل بنا للحصول على نصيحة شخصية."
    },
    {
      question: "هل يمكنني ارتداء الدعامة طوال اليوم؟",
      answer: "نعم، دعامتنا مصممة للارتداء المطول. القماش القابل للتنفس ومضاد العرق يضمن راحتك طوال اليوم، حتى أثناء الأنشطة المكثفة."
    },
    {
      question: "كيف أغسل وأحافظ على الدعامة؟",
      answer: "اغسل باليد بالماء الفاتر مع صابون لطيف. اشطف جيداً واتركها تجف في الهواء. تجنب المجفف والكي. الدعامة مقاومة وتحتفظ بخصائصها بعد العديد من الغسلات."
    },
    {
      question: "ما هي أوقات التسليم؟",
      answer: "نحن نقدم في جميع أنحاء المغرب: 24-48 ساعة للمدن الكبرى (الدار البيضاء، الرباط، مراكش، فاس، طنجة، أكادير) و2-5 أيام للمناطق الأخرى. التسليم مجاني في جميع أنحاء المغرب."
    },
    {
      question: "كيف يتم الدفع؟",
      answer: "نحن نقبل الدفع عند الاستلام فقط. تدفع نقداً عند استلام الطرد، بعد التأكد من أن المنتج يناسبك. لا حاجة للدفع الإلكتروني."
    },
    {
      question: "ماذا لو لم أكن راضياً؟",
      answer: "نحن نقدم ضمان 'راضٍ أو استرداد الأموال' لمدة 30 يوماً. إذا لم تكن راضياً تماماً، اتصل بنا وسنعيد لك أموالك بالكامل، دون طرح أسئلة."
    },
    {
      question: "هل الدعامة معتمدة طبياً؟",
      answer: "نعم، دعامتنا تحترم المعايير الطبية الدولية. موصى بها من قبل المتخصصين في الرعاية الصحية ومصممة وفقاً لأعلى معايير الجودة."
    },
    {
      question: "هل يمكنني استبدال دعامتي إذا لم يناسب المقاس؟",
      answer: "بالطبع! إذا لم يناسبك المقاس، اتصل بنا خلال 7 أيام من التسليم. ننظم الاستبدال مجاناً ونرسل لك المقاس الصحيح."
    },
    {
      question: "كيف أتواصل مع خدمة العملاء؟",
      answer: "فريقنا متاح من الاثنين إلى الجمعة من 9 صباحاً إلى 6 مساءً. اتصل بنا على +212 5XX-XXXXXX، أو بالبريد الإلكتروني على contact@kayeen.ma، أو عبر واتساب. نرد بسرعة على جميع استفساراتك."
    },
    {
      question: "هل هناك موانع للاستخدام؟",
      answer: "دعامتنا مناسبة لمعظم المستخدمين. ومع ذلك، في حالة إصابة خطيرة، أو عدوى جلدية، أو مشكلة في الدورة الدموية، استشر طبيبك قبل الاستخدام."
    }
  ]
};

export default function FAQPage() {
  const { language } = useLanguage();
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const faqs = faqData[language];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              {language === "fr" ? "Questions Fréquentes" : "الأسئلة الشائعة"}
            </h1>
            <p className="text-xl text-muted-foreground">
              {language === "fr" 
                ? "Trouvez les réponses à vos questions sur nos genouillères KAYEEN"
                : "اعثر على إجابات لأسئلتك حول دعامات الركبة KAYEEN"
              }
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-border rounded-lg overflow-hidden hover:border-accent/30 transition-colors"
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <span className="font-semibold text-lg pr-4">{faq.question}</span>
                  {openItems.includes(index) ? (
                    <ChevronUp className="h-5 w-5 text-accent flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  )}
                </button>
                
                {openItems.includes(index) && (
                  <div className="px-6 pb-4">
                    <div className="border-t border-border pt-4">
                      <p className="text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-accent/10 border border-accent/30 rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4">
                {language === "fr" ? "Vous avez d'autres questions ?" : "هل لديك أسئلة أخرى؟"}
              </h3>
              <p className="text-muted-foreground mb-6">
                {language === "fr" 
                  ? "Notre équipe est là pour vous aider. Contactez-nous et nous vous répondrons rapidement."
                  : "فريقنا هنا لمساعدتك. اتصل بنا وسنرد عليك بسرعة."
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+2125XXXXXXXX"
                  className="inline-flex items-center justify-center px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors"
                >
                  📞 {language === "fr" ? "Appeler maintenant" : "اتصل الآن"}
                </a>
                <a
                  href="mailto:contact@kayeen.ma"
                  className="inline-flex items-center justify-center px-6 py-3 border border-accent text-accent rounded-lg font-semibold hover:bg-accent/10 transition-colors"
                >
                  ✉️ {language === "fr" ? "Envoyer un email" : "إرسال بريد إلكتروني"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
