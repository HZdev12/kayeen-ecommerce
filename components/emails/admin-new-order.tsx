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

interface AdminNewOrderEmailProps {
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
}

export const AdminNewOrderEmail = ({ data }: AdminNewOrderEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>
        Nouvelle commande #{data.orderNumber} - {data.customerName}
      </Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <Img
              src="https://kayeen.ma/placeholder-logo.svg"
              width="120"
              height="40"
              alt="Kayeen Admin"
              style={logo}
            />
          </Section>

          {/* Main Content */}
          <Section style={content}>
            <Heading style={h1}>🚨 Nouvelle commande reçue !</Heading>
            
            <Text style={alert}>
              Une nouvelle commande vient d'être passée et nécessite votre attention.
            </Text>

            <Section style={orderBox}>
              <Text style={orderNumber}>
                Commande #{data.orderNumber}
              </Text>
              <Text style={orderTime}>
                Reçue le {new Date().toLocaleDateString("fr-FR")} à {new Date().toLocaleTimeString("fr-FR")}
              </Text>
            </Section>

            <Heading style={h2}>Informations client</Heading>
            <Section style={customerInfo}>
              <Text style={infoRow}>
                <strong>Nom:</strong> {data.customerName}
              </Text>
              <Text style={infoRow}>
                <strong>Téléphone:</strong> {data.customerPhone}
              </Text>
              {data.customerEmail && (
                <Text style={infoRow}>
                  <strong>Email:</strong> {data.customerEmail}
                </Text>
              )}
              <Text style={infoRow}>
                <strong>Adresse:</strong> {data.deliveryAddress}, {data.city}
              </Text>
            </Section>

            <Heading style={h2}>Articles commandés</Heading>
            <Section style={table}>
              <Row style={tableHeader}>
                <Column style={tableHeaderCell}>Article</Column>
                <Column style={tableHeaderCell}>Quantité</Column>
                <Column style={tableHeaderCell}>Prix unitaire</Column>
                <Column style={tableHeaderCell}>Total</Column>
              </Row>
              {data.items.map((item, index) => (
                <Row key={index} style={tableRow}>
                  <Column style={tableCell}>{item.name}</Column>
                  <Column style={tableCell}>{item.quantity}</Column>
                  <Column style={tableCell}>{item.price} DH</Column>
                  <Column style={tableCell}>{item.quantity * item.price} DH</Column>
                </Row>
              ))}
            </Section>

            <Section style={summary}>
              <Row style={summaryRow}>
                <Column style={summaryLabel}>Sous-total</Column>
                <Column style={summaryValue}>{data.totalAmount} DH</Column>
              </Row>
              <Row style={summaryRow}>
                <Column style={summaryLabel}>Livraison</Column>
                <Column style={summaryValue}>Gratuite</Column>
              </Row>
              <Hr style={hr} />
              <Row style={summaryRow}>
                <Column style={totalLabel}>TOTAL</Column>
                <Column style={totalValue}>{data.totalAmount} DH</Column>
              </Row>
            </Section>

            <Section style={actions}>
              <Heading style={h3}>Actions requises</Heading>
              <Text style={actionStep}>
                1. Vérifier la disponibilité des articles
              </Text>
              <Text style={actionStep}>
                2. Confirmer la commande dans le dashboard admin
              </Text>
              <Text style={actionStep}>
                3. Préparer la commande pour l'expédition
              </Text>
              <Text style={actionStep}>
                4. Contacter le client si nécessaire
              </Text>
            </Section>

            <Section style={cta}>
              <Link href={`https://kayeen.ma/admin/orders/${data.orderNumber}`} style={button}>
                Voir la commande dans le dashboard
              </Link>
            </Section>

            <Text style={footer}>
              Cette notification a été envoyée automatiquement par le système Kayeen.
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
  color: "#dc2626",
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

const alert = {
  color: "#dc2626",
  fontSize: "16px",
  fontWeight: "bold",
  lineHeight: "24px",
  margin: "0 0 20px",
  textAlign: "center" as const,
  backgroundColor: "#fef2f2",
  padding: "15px",
  borderRadius: "8px",
  border: "1px solid #fecaca",
};

const orderBox = {
  backgroundColor: "#f8f9fa",
  border: "2px solid #dc2626",
  borderRadius: "8px",
  padding: "20px",
  margin: "20px 0",
  textAlign: "center" as const,
};

const orderNumber = {
  color: "#dc2626",
  fontSize: "20px",
  fontWeight: "bold",
  margin: "0 0 10px",
};

const orderTime = {
  color: "#666",
  fontSize: "14px",
  margin: "0",
};

const customerInfo = {
  backgroundColor: "#f8f9fa",
  border: "1px solid #e9ecef",
  borderRadius: "8px",
  padding: "20px",
  margin: "20px 0",
};

const infoRow = {
  color: "#333",
  fontSize: "14px",
  margin: "8px 0",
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

const actions = {
  backgroundColor: "#fef3c7",
  border: "1px solid #f59e0b",
  borderRadius: "8px",
  padding: "20px",
  margin: "20px 0",
};

const actionStep = {
  color: "#92400e",
  fontSize: "14px",
  lineHeight: "20px",
  margin: "8px 0",
};

const cta = {
  textAlign: "center" as const,
  margin: "30px 0",
};

const button = {
  backgroundColor: "#dc2626",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: "bold",
  textDecoration: "none",
  padding: "12px 24px",
  borderRadius: "8px",
  display: "inline-block",
};

const footer = {
  color: "#666",
  fontSize: "12px",
  lineHeight: "18px",
  margin: "30px 0 0",
  textAlign: "center" as const,
};
