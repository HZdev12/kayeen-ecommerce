"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/lib/language-context";
import { contactSchema } from "@/lib/validation/order.schema";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const contactData = {
  fr: {
    title: "Contactez-nous",
    subtitle: "Notre équipe est là pour vous aider. N'hésitez pas à nous contacter !",
    form: {
      name: "Nom complet",
      email: "Email",
      phone: "Téléphone",
      subject: "Sujet",
      message: "Message",
      send: "Envoyer le message",
      success: "Message envoyé avec succès !",
      error: "Erreur lors de l'envoi du message."
    },
    info: {
      title: "Informations de contact",
      address: "123 Rue Mohammed V, Casablanca, Maroc",
      phone: "+212 5XX-XXXXXX",
      email: "contact@kayeen.ma",
      hours: "Lundi - Vendredi, 9h - 18h"
    }
  },
  ar: {
    title: "اتصل بنا",
    subtitle: "فريقنا هنا لمساعدتك. لا تتردد في الاتصال بنا!",
    form: {
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      subject: "الموضوع",
      message: "الرسالة",
      send: "إرسال الرسالة",
      success: "تم إرسال الرسالة بنجاح!",
      error: "خطأ في إرسال الرسالة."
    },
    info: {
      title: "معلومات الاتصال",
      address: "123 شارع محمد الخامس، الدار البيضاء، المغرب",
      phone: "+212 5XX-XXXXXX",
      email: "contact@kayeen.ma",
      hours: "الاثنين - الجمعة، 9 ص - 6 م"
    }
  }
};

export default function ContactPage() {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const data = contactData[language];

  const validateForm = () => {
    try {
      contactSchema.parse(formData);
      setErrors({});
      return true;
    } catch (error: any) {
      const newErrors: Record<string, string> = {};
      error.errors.forEach((err: any) => {
        newErrors[err.path[0]] = err.message;
      });
      setErrors(newErrors);
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, you would send the data to your API
      console.log("Contact form submitted:", formData);
      
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      console.error("Contact form error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <CardContent className="pt-12 pb-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center">
                <CheckCircle className="h-12 w-12 text-accent" />
              </div>
            </div>
            <h3 className="text-3xl font-bold text-foreground mb-4">
              {data.form.success}
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              {language === "fr" 
                ? "Nous vous répondrons dans les plus brefs délais."
                : "سنجيب عليك في أقرب وقت ممكن."
              }
            </p>
            <Button 
              onClick={() => setIsSubmitted(false)}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {language === "fr" ? "Envoyer un autre message" : "إرسال رسالة أخرى"}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              {data.title}
            </h1>
            <p className="text-xl text-muted-foreground">
              {data.subtitle}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="border-2 border-border shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl">{data.form.send}</CardTitle>
                  <CardDescription>
                    {language === "fr" 
                      ? "Remplissez le formulaire ci-dessous et nous vous répondrons rapidement."
                      : "املأ النموذج أدناه وسنجيب عليك بسرعة."
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-base font-semibold">
                          {data.form.name}
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`h-12 text-base ${errors.name ? "border-destructive" : ""}`}
                          placeholder={language === "fr" ? "Ex: Ahmed Benali" : "مثال: أحمد بنعلي"}
                        />
                        {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-base font-semibold">
                          {data.form.email}
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`h-12 text-base ${errors.email ? "border-destructive" : ""}`}
                          placeholder="exemple@email.com"
                        />
                        {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-base font-semibold">
                        {data.form.phone}
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`h-12 text-base ${errors.phone ? "border-destructive" : ""}`}
                        placeholder="+212 5XX-XXXXXX"
                      />
                      {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-base font-semibold">
                        {data.form.subject}
                      </Label>
                      <Input
                        id="subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className={`h-12 text-base ${errors.subject ? "border-destructive" : ""}`}
                        placeholder={language === "fr" ? "Ex: Question sur la taille" : "مثال: سؤال حول المقاس"}
                      />
                      {errors.subject && <p className="text-sm text-destructive">{errors.subject}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-base font-semibold">
                        {data.form.message}
                      </Label>
                      <textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent min-h-[120px] resize-none ${errors.message ? "border-destructive" : ""}`}
                        placeholder={language === "fr" 
                          ? "Décrivez votre question ou votre demande..."
                          : "اوصف سؤالك أو طلبك..."
                        }
                      />
                      {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-lg h-16 font-bold"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin" />
                          {language === "fr" ? "Envoi en cours..." : "جاري الإرسال..."}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <Send className="h-5 w-5" />
                          {data.form.send}
                        </div>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="border-2 border-border shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl">{data.info.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">
                        {language === "fr" ? "Adresse" : "العنوان"}
                      </h3>
                      <p className="text-muted-foreground">{data.info.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">
                        {language === "fr" ? "Téléphone" : "الهاتف"}
                      </h3>
                      <p className="text-muted-foreground">{data.info.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-muted-foreground">{data.info.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">
                        {language === "fr" ? "Horaires" : "الأوقات"}
                      </h3>
                      <p className="text-muted-foreground">{data.info.hours}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-accent/30 bg-accent/5">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-bold mb-4">
                    {language === "fr" ? "Réponse rapide garantie" : "استجابة سريعة مضمونة"}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {language === "fr" 
                      ? "Nous nous engageons à vous répondre dans les 24 heures ouvrées."
                      : "نلتزم بالرد عليك خلال 24 ساعة عمل."
                    }
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="tel:+2125XXXXXXXX"
                      className="inline-flex items-center justify-center px-4 py-2 bg-accent text-accent-foreground rounded-lg font-semibold hover:bg-accent/90 transition-colors"
                    >
                      📞 {language === "fr" ? "Appeler" : "اتصل"}
                    </a>
                    <a
                      href="https://wa.me/2125XXXXXXXX"
                      className="inline-flex items-center justify-center px-4 py-2 border border-accent text-accent rounded-lg font-semibold hover:bg-accent/10 transition-colors"
                    >
                      💬 WhatsApp
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
