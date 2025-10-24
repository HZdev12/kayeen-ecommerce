"use client";

import { generateProductSchema, generateOrganizationSchema, generateBreadcrumbSchema } from "@/lib/seo";

interface StructuredDataProps {
  type: "product" | "organization" | "breadcrumb";
  data: any;
}

export function StructuredData({ type, data }: StructuredDataProps) {
  let schema: string;

  switch (type) {
    case "product":
      schema = generateProductSchema(data);
      break;
    case "organization":
      schema = generateOrganizationSchema();
      break;
    case "breadcrumb":
      schema = generateBreadcrumbSchema(data);
      break;
    default:
      return null;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: schema }}
    />
  );
}

// Product-specific structured data component
export function ProductStructuredData() {
  const productData = {
    name: "Genouillère KAYEEN Pro",
    description: "Solution médicale complète pour soulager les douleurs du genou. Recommandée par les professionnels de santé pour l'arthrose, les entorses et la récupération post-opératoire.",
    image: "https://kayeen.ma/images/design-mode/genouillère.webp",
    price: 69,
    availability: "https://schema.org/InStock",
    aggregateRating: {
      "@context": "https://schema.org",
      "@type": "AggregateRating",
      ratingValue: 4.8,
      reviewCount: 127,
      bestRating: 5,
      worstRating: 1
    },
    review: [
      {
        "@context": "https://schema.org",
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Fatima Zahra"
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: 5,
          bestRating: 5,
          worstRating: 1
        },
        reviewBody: "Après des années de douleurs dues à l'arthrose, j'ai enfin trouvé un soulagement avec KAYEEN. Je peux à nouveau monter les escaliers sans souffrir !",
        datePublished: "2024-01-15"
      },
      {
        "@context": "https://schema.org",
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Mohammed Alami"
        },
        reviewRating: {
          "@type": "Rating",
          ratingValue: 5,
          bestRating: 5,
          worstRating: 1
        },
        reviewBody: "Mon travail me demande de rester assis longtemps. Cette genouillère m'a permis de continuer à travailler sans douleur. Merci KAYEEN !",
        datePublished: "2024-01-10"
      }
    ]
  };

  return <StructuredData type="product" data={productData} />;
}

// Breadcrumb structured data component
export function BreadcrumbStructuredData({ items }: { items: { name: string; url: string }[] }) {
  const breadcrumbData = {
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };

  return <StructuredData type="breadcrumb" data={breadcrumbData} />;
}
