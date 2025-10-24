import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
  Hr,
  Row,
  Column,
} from "@react-email/components";

interface OrderConfirmationEmailProps {
  data: {
    orderNumber: string;
    customerName: string;
    customerEmail?: string;
    customerPhone: string;
    totalAmount: number;
    items: Array<{
      name: string;
      quantity: number;
      price: number;
    }>;
    deliveryAddress: string;
    city: string;
    estimatedDelivery?: Date;
  };
  language: "fr" | "ar";
  statusUpdate?: boolean;
}

const translations = {
  fr: {
    title: "Confirmation de commande",
    greeting: "Bonjour",
    orderConfirmed: "Votre commande a été confirmée !",
    orderNumber: "Numéro de commande",
    orderDetails: "Détails de votre commande",
    item: "Article",
    quantity: "Quantité",
    price: "Prix",
    subtotal: "Sous-total",
    delivery: "Livraison",
    total: "Total",
    deliveryAddress: "Adresse de livraison",
    estimatedDelivery: "Livraison estimée",
    paymentMethod: "Mode de paiement",
    cashOnDelivery: "Paiement à la livraison",
    nextSteps: "Prochaines étapes",
    processing: "Nous préparons votre commande",
    shipping: "Nous vous enverrons un numéro de suivi",
    deliveryTime: "Livraison sous 24-48h",
    questions: "Des questions ?",
    contactUs: "Contactez-nous",
    phone: "Téléphone",
    email: "Email",
    website: "Site web",
    thankYou: "Merci pour votre confiance !",
    team: "L'équipe Kayeen",
  },
  ar: {
    title: "تأكيد الطلب",
    greeting: "مرحبا",
    orderConfirmed: "تم تأكيد طلبك!",
    orderNumber: "رقم الطلب",
    orderDetails: "تفاصيل طلبك",
    item: "المنتج",
    quantity: "الكمية",
    price: "السعر",
    subtotal: "المجموع الفرعي",
    delivery: "التوصيل",
    total: "المجموع",
    deliveryAddress: "عنوان التوصيل",
    estimatedDelivery: "التوصيل المتوقع",
    paymentMethod: "طريقة الدفع",
    cashOnDelivery: "الدفع عند الاستلام",
    nextSteps: "الخطوات التالية",
    processing: "نحن نحضر طلبك",
    shipping: "سنرسل لك رقم التتبع",
    deliveryTime: "التوصيل خلال 24-48 ساعة",
    questions: "لديك أسئلة؟",
    contactUs: "اتصل بنا",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    website: "الموقع",
    thankYou: "شكرا لثقتك!",
    team: "فريق Kayeen",
  },
};

export const OrderConfirmationEmail = ({
  data,
  language,
  statusUpdate = false,
}: OrderConfirmationEmailProps) => {
  const t = translations[language];
  const isRTL = language === "ar";

  return (
    <Html dir={isRTL ? "rtl" : "ltr"} lang={language}>
      <Head />
      <Preview>
        {t.orderConfirmed} #{data.orderNumber}
      </Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <Img
              src="https://kayeen.ma/placeholder-logo.svg"
              width="120"
              height="40"
              alt="Kayeen"
              style={logo}
            />
          </Section>

          {/* Main Content */}
          <Section style={content}>
            <Heading style={h1}>{t.title}</Heading>
            
            <Text style={greeting}>
              {t.greeting} {data.customerName},
            </Text>

            <Text style={paragraph}>
              {t.orderConfirmed}
            </Text>

            <Section style={orderBox}>
              <Text style={orderNumber}>
                {t.orderNumber}: <strong>#{data.orderNumber}</strong>
              </Text>
            </Section>

            <Heading style={h2}>{t.orderDetails}</Heading>

            {/* Order Items */}
            <Section style={table}>
              <Row style={tableHeader}>
                <Column style={tableHeaderCell}>{t.item}</Column>
                <Column style={tableHeaderCell}>{t.quantity}</Column>
                <Column style={tableHeaderCell}>{t.price}</Column>
              </Row>
              {data.items.map((item, index) => (
                <Row key={index} style={tableRow}>
                  <Column style={tableCell}>{item.name}</Column>
                  <Column style={tableCell}>{item.quantity}</Column>
                  <Column style={tableCell}>{item.price} DH</Column>
                </Row>
              ))}
            </Section>

            {/* Order Summary */}
            <Section style={summary}>
              <Row style={summaryRow}>
                <Column style={summaryLabel}>{t.subtotal}</Column>
                <Column style={summaryValue}>{data.totalAmount} DH</Column>
              </Row>
              <Row style={summaryRow}>
                <Column style={summaryLabel}>{t.delivery}</Column>
                <Column style={summaryValue}>Gratuite</Column>
              </Row>
              <Hr style={hr} />
              <Row style={summaryRow}>
                <Column style={totalLabel}>{t.total}</Column>
                <Column style={totalValue}>{data.totalAmount} DH</Column>
              </Row>
            </Section>

            {/* Delivery Information */}
            <Section style={deliveryInfo}>
              <Text style={sectionTitle}>{t.deliveryAddress}</Text>
              <Text style={address}>
                {data.deliveryAddress}<br />
                {data.city}
              </Text>
              
              <Text style={sectionTitle}>{t.paymentMethod}</Text>
              <Text style={payment}>{t.cashOnDelivery}</Text>

              {data.estimatedDelivery && (
                <>
                  <Text style={sectionTitle}>{t.estimatedDelivery}</Text>
                  <Text style={deliveryDate}>
                    {new Date(data.estimatedDelivery).toLocaleDateString(
                      language === "fr" ? "fr-FR" : "ar-MA"
                    )}
                  </Text>
                </>
              )}
            </Section>

            {/* Next Steps */}
            <Section style={nextSteps}>
              <Heading style={h3}>{t.nextSteps}</Heading>
              <Text style={step}>1. {t.processing}</Text>
              <Text style={step}>2. {t.shipping}</Text>
              <Text style={step}>3. {t.deliveryTime}</Text>
            </Section>

            {/* Contact */}
            <Section style={contact}>
              <Heading style={h3}>{t.questions}</Heading>
              <Text style={contactText}>
                {t.contactUs}:<br />
                {t.phone}: +212 5XX-XXXXXX<br />
                {t.email}: contact@kayeen.ma<br />
                {t.website}: https://kayeen.ma
              </Text>
            </Section>

            <Text style={footer}>
              {t.thankYou}<br />
              {t.team}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

// Styles
const main = {
  backgroundColor: "#f6f9fc",
  fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Ubuntu,sans-serif",
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
};

const header = {
  padding: "32px 24px 0",
  textAlign: "center" as const,
};

const logo = {
  margin: "0 auto",
};

const content = {
  padding: "0 24px",
};

const h1 = {
  color: "#333",
  fontSize: "24px",
  fontWeight: "bold",
  margin: "40px 0 20px",
  padding: "0",
  textAlign: "center" as const,
};

const h2 = {
  color: "#333",
  fontSize: "20px",
  fontWeight: "bold",
  margin: "30px 0 15px",
  padding: "0",
};

const h3 = {
  color: "#333",
  fontSize: "18px",
  fontWeight: "bold",
  margin: "25px 0 10px",
  padding: "0",
};

const greeting = {
  color: "#333",
  fontSize: "16px",
  lineHeight: "24px",
  margin: "0 0 20px",
};

const paragraph = {
  color: "#333",
  fontSize: "16px",
  lineHeight: "24px",
  margin: "0 0 20px",
};

const orderBox = {
  backgroundColor: "#f8f9fa",
  border: "1px solid #e9ecef",
  borderRadius: "8px",
  padding: "20px",
  margin: "20px 0",
  textAlign: "center" as const,
};

const orderNumber = {
  color: "#333",
  fontSize: "18px",
  fontWeight: "bold",
  margin: "0",
};

const table = {
  width: "100%",
  borderCollapse: "collapse" as const,
  margin: "20px 0",
};

const tableHeader = {
  backgroundColor: "#f8f9fa",
};

const tableHeaderCell = {
  color: "#333",
  fontSize: "14px",
  fontWeight: "bold",
  padding: "12px",
  textAlign: "left" as const,
  borderBottom: "1px solid #e9ecef",
};

const tableRow = {
  borderBottom: "1px solid #f1f3f4",
};

const tableCell = {
  color: "#333",
  fontSize: "14px",
  padding: "12px",
  textAlign: "left" as const,
};

const summary = {
  margin: "20px 0",
};

const summaryRow = {
  display: "flex",
  justifyContent: "space-between",
  margin: "8px 0",
};

const summaryLabel = {
  color: "#666",
  fontSize: "14px",
};

const summaryValue = {
  color: "#333",
  fontSize: "14px",
  fontWeight: "bold",
};

const totalLabel = {
  color: "#333",
  fontSize: "16px",
  fontWeight: "bold",
};

const totalValue = {
  color: "#333",
  fontSize: "16px",
  fontWeight: "bold",
};

const hr = {
  borderColor: "#e9ecef",
  margin: "20px 0",
};

const deliveryInfo = {
  backgroundColor: "#f8f9fa",
  border: "1px solid #e9ecef",
  borderRadius: "8px",
  padding: "20px",
  margin: "20px 0",
};

const sectionTitle = {
  color: "#333",
  fontSize: "16px",
  fontWeight: "bold",
  margin: "15px 0 5px",
};

const address = {
  color: "#666",
  fontSize: "14px",
  margin: "0 0 15px",
};

const payment = {
  color: "#666",
  fontSize: "14px",
  margin: "0 0 15px",
};

const deliveryDate = {
  color: "#666",
  fontSize: "14px",
  margin: "0 0 15px",
};

const nextSteps = {
  margin: "30px 0",
};

const step = {
  color: "#333",
  fontSize: "14px",
  lineHeight: "20px",
  margin: "8px 0",
};

const contact = {
  backgroundColor: "#f8f9fa",
  border: "1px solid #e9ecef",
  borderRadius: "8px",
  padding: "20px",
  margin: "30px 0",
};

const contactText = {
  color: "#666",
  fontSize: "14px",
  lineHeight: "20px",
  margin: "0",
};

const footer = {
  color: "#666",
  fontSize: "12px",
  lineHeight: "18px",
  margin: "30px 0 0",
  textAlign: "center" as const,
};
