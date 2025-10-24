export interface Product {
  "@context": string;
  "@type": "Product";
  name: string;
  description: string;
  image: string;
  brand: {
    "@type": "Brand";
    name: string;
  };
  manufacturer: {
    "@type": "Organization";
    name: string;
    url: string;
  };
  offers: {
    "@type": "Offer";
    url: string;
    priceCurrency: string;
    price: number;
    availability: string;
    seller: {
      "@type": "Organization";
      name: string;
    };
    shippingDetails: {
      "@type": "OfferShippingDetails";
      shippingRate: {
        "@type": "MonetaryAmount";
        value: string;
        currency: string;
      };
      deliveryTime: {
        "@type": "ShippingDeliveryTime";
        handlingTime: {
          "@type": "QuantitativeValue";
          minValue: number;
          maxValue: number;
          unitCode: string;
        };
        transitTime: {
          "@type": "QuantitativeValue";
          minValue: number;
          maxValue: number;
          unitCode: string;
        };
      };
    };
  };
  aggregateRating?: AggregateRating;
  review?: Review[];
  price?: number;
  availability?: string;
}

export interface Organization {
  "@context": string;
  "@type": "Organization";
  name: string;
  url: string;
  logo: string;
  description: string;
  address: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressCountry: string;
  };
  contactPoint: {
    "@type": "ContactPoint";
    telephone: string;
    contactType: string;
    availableLanguage: string[];
  };
  sameAs: string[];
}

export interface BreadcrumbList {
  "@context": string;
  "@type": "BreadcrumbList";
  itemListElement: {
    "@type": "ListItem";
    position: number;
    name: string;
    item: string;
  }[];
}

export interface AggregateRating {
  "@context": string;
  "@type": "AggregateRating";
  ratingValue: number;
  reviewCount: number;
  bestRating?: number;
  worstRating?: number;
}

export interface Review {
  "@context": string;
  "@type": "Review";
  author: {
    "@type": "Person";
    name: string;
  };
  reviewRating: {
    "@type": "Rating";
    ratingValue: number;
    bestRating?: number;
    worstRating?: number;
  };
  reviewBody: string;
  datePublished: string;
}
