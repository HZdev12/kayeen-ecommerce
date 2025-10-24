"use client";

import { useState } from "react";
import { Ruler, CheckCircle, AlertCircle } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const sizeGuideData = {
  fr: {
    title: "Guide des Tailles",
    subtitle: "Trouvez la taille parfaite pour votre genouillère KAYEEN",
    instructions: {
      title: "Comment mesurer",
      steps: [
        "Asseyez-vous confortablement avec votre genou plié à 90°",
        "Mesurez la circonférence de votre genou au niveau de la rotule",
        "Utilisez un mètre ruban souple pour une mesure précise",
        "Prenez la mesure en centimètres"
      ]
    },
    sizes: [
      {
        size: "XS",
        circumference: "30-35 cm",
        description: "Très fine"
      },
      {
        size: "S", 
        circumference: "35-40 cm",
        description: "Fine"
      },
      {
        size: "M",
        circumference: "40-45 cm", 
        description: "Moyenne"
      },
      {
        size: "L",
        circumference: "45-50 cm",
        description: "Large"
      },
      {
        size: "XL",
        circumference: "50-55 cm",
        description: "Très large"
      },
      {
        size: "XXL",
        circumference: "55-60 cm",
        description: "Extra large"
      }
    ],
    tips: [
      "Si vous êtes entre deux tailles, choisissez la plus grande",
      "La genouillère doit être ajustée mais pas trop serrée",
      "Vous devez pouvoir plier et étendre votre genou confortablement",
      "En cas de doute, contactez-nous pour un conseil personnalisé"
    ],
    contact: {
      title: "Besoin d'aide ?",
      description: "Notre équipe est là pour vous conseiller sur le choix de la taille parfaite."
    }
  },
  ar: {
    title: "دليل المقاسات",
    subtitle: "اعثر على المقاس المثالي لدعامة الركبة KAYEEN",
    instructions: {
      title: "كيفية القياس",
      steps: [
        "اجلس بشكل مريح مع ثني ركبتك بزاوية 90 درجة",
        "قم بقياس محيط ركبتك عند مستوى الرضفة",
        "استخدم شريط قياس مرن للحصول على قياس دقيق",
        "خذ القياس بالسنتيمتر"
      ]
    },
    sizes: [
      {
        size: "XS",
        circumference: "30-35 سم",
        description: "نحيفة جداً"
      },
      {
        size: "S",
        circumference: "35-40 سم", 
        description: "نحيفة"
      },
      {
        size: "M",
        circumference: "40-45 سم",
        description: "متوسطة"
      },
      {
        size: "L",
        circumference: "45-50 سم",
        description: "كبيرة"
      },
      {
        size: "XL",
        circumference: "50-55 سم",
        description: "كبيرة جداً"
      },
      {
        size: "XXL",
        circumference: "55-60 سم",
        description: "كبيرة جداً جداً"
      }
    ],
    tips: [
      "إذا كنت بين مقاسين، اختر الأكبر",
      "يجب أن تكون الدعامة مريحة وليس ضيقة جداً",
      "يجب أن تتمكن من ثني ومد ركبتك بسهولة",
      "في حالة الشك، اتصل بنا للحصول على نصيحة شخصية"
    ],
    contact: {
      title: "تحتاج مساعدة؟",
      description: "فريقنا هنا لمساعدتك في اختيار المقاس المثالي."
    }
  }
};

export default function GuideTaillesPage() {
  const { language } = useLanguage();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [circumference, setCircumference] = useState<string>("");

  const data = sizeGuideData[language];

  const getRecommendedSize = (circ: string) => {
    const num = parseInt(circ);
    if (num >= 30 && num <= 35) return "XS";
    if (num >= 35 && num <= 40) return "S";
    if (num >= 40 && num <= 45) return "M";
    if (num >= 45 && num <= 50) return "L";
    if (num >= 50 && num <= 55) return "XL";
    if (num >= 55 && num <= 60) return "XXL";
    return null;
  };

  const recommendedSize = circumference ? getRecommendedSize(circumference) : null;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              {data.title}
            </h1>
            <p className="text-xl text-muted-foreground">
              {data.subtitle}
            </p>
          </div>

          {/* Instructions */}
          <div className="bg-muted/50 rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Ruler className="h-6 w-6 text-accent" />
              {data.instructions.title}
            </h2>
            <ol className="space-y-3">
              {data.instructions.steps.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="bg-accent text-accent-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Size Calculator */}
          <div className="bg-accent/10 border border-accent/30 rounded-lg p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6">
              {language === "fr" ? "Calculateur de taille" : "حاسبة المقاس"}
            </h3>
            <div className="max-w-md">
              <label className="block text-sm font-semibold mb-2">
                {language === "fr" ? "Circonférence de votre genou (cm)" : "محيط ركبتك (سم)"}
              </label>
              <input
                type="number"
                value={circumference}
                onChange={(e) => setCircumference(e.target.value)}
                placeholder={language === "fr" ? "Ex: 42" : "مثال: 42"}
                className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent"
                min="30"
                max="60"
              />
              {recommendedSize && (
                <div className="mt-4 p-4 bg-accent/20 border border-accent/40 rounded-lg">
                  <div className="flex items-center gap-2 text-accent font-semibold">
                    <CheckCircle className="h-5 w-5" />
                    {language === "fr" 
                      ? `Taille recommandée : ${recommendedSize}`
                      : `المقاس المقترح: ${recommendedSize}`
                    }
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Size Chart */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6">
              {language === "fr" ? "Tableau des tailles" : "جدول المقاسات"}
            </h2>
            <div className="grid gap-4">
              {data.sizes.map((size) => (
                <div
                  key={size.size}
                  className={`border rounded-lg p-6 cursor-pointer transition-all ${
                    selectedSize === size.size
                      ? "border-accent bg-accent/10"
                      : "border-border hover:border-accent/50"
                  }`}
                  onClick={() => setSelectedSize(selectedSize === size.size ? null : size.size)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold">{size.size}</h3>
                      <p className="text-muted-foreground">{size.circumference}</p>
                      <p className="text-sm text-muted-foreground">{size.description}</p>
                    </div>
                    <div className="text-right">
                      {selectedSize === size.size && (
                        <CheckCircle className="h-6 w-6 text-accent" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="bg-muted/50 rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6">
              {language === "fr" ? "Conseils d'ajustement" : "نصائح للقياس"}
            </h2>
            <div className="space-y-3">
              {data.tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{tip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="text-center">
            <div className="bg-accent/10 border border-accent/30 rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-4">{data.contact.title}</h3>
              <p className="text-muted-foreground mb-6">{data.contact.description}</p>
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
