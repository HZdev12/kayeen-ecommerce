import { Product, Organization, BreadcrumbList, AggregateRating, Review } from "./types/seo";

export function generateProductSchema(product: Product): string {
  const schema: Product = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    brand: {
      "@type": "Brand",
      name: "Kayeen"
    },
    manufacturer: {
      "@type": "Organization",
      name: "Kayeen SARL",
      url: "https://kayeen.ma"
    },
    offers: {
      "@type": "Offer",
      url: "https://kayeen.ma",
      priceCurrency: "MAD",
      price: product.price,
      availability: product.availability || "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Kayeen SARL"
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: "0",
          currency: "MAD"
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 2,
            unitCode: "DAY"
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 1,
            maxValue: 3,
            unitCode: "DAY"
          }
        }
      }
    },
    aggregateRating: product.aggregateRating,
    review: product.review
  };

  return JSON.stringify(schema);
}

export function generateOrganizationSchema(): string {
  const schema: Organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Kayeen SARL",
    url: "https://kayeen.ma",
    logo: "https://kayeen.ma/placeholder-logo.svg",
    description: "Spécialiste des genouillères médicales de haute qualité au Maroc",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Rue Mohammed V",
      addressLocality: "Casablanca",
      addressCountry: "MA"
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+212-5XX-XXXXXX",
      contactType: "customer service",
      availableLanguage: ["French", "Arabic"]
    },
    sameAs: [
      "https://www.facebook.com/kayeen.ma",
      "https://www.instagram.com/kayeen.ma"
    ]
  };

  return JSON.stringify(schema);
}

export function generateBreadcrumbSchema(breadcrumbs: BreadcrumbList): string {
  const schema: BreadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.itemListElement
  };

  return JSON.stringify(schema);
}

export function generateAggregateRatingSchema(rating: AggregateRating): string {
  const schema: AggregateRating = {
    "@context": "https://schema.org",
    "@type": "AggregateRating",
    ratingValue: rating.ratingValue,
    reviewCount: rating.reviewCount,
    bestRating: rating.bestRating || 5,
    worstRating: rating.worstRating || 1
  };

  return JSON.stringify(schema);
}

export function generateReviewSchema(reviews: Review[]): string {
  const schema = reviews.map(review => ({
    "@context": "https://schema.org",
    "@type": "Review",
    author: {
      "@type": "Person",
      name: review.author.name
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: review.reviewRating.ratingValue,
      bestRating: review.reviewRating.bestRating || 5,
      worstRating: review.reviewRating.worstRating || 1
    },
    reviewBody: review.reviewBody,
    datePublished: review.datePublished
  }));

  return JSON.stringify(schema);
}
