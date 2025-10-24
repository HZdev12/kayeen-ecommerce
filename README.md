# Kayeen E-commerce - Genouillères Médicales

Site e-commerce spécialisé dans la vente de genouillères médicales de haute qualité au Maroc. Développé avec Next.js 16, TypeScript, Prisma et Tailwind CSS.

## 🚀 Fonctionnalités

### ✅ Implémentées
- **Frontend moderne** : Next.js 16 avec App Router
- **Design responsive** : Tailwind CSS avec support RTL pour l'arabe
- **Multilingue** : Support français/arabe avec détection automatique
- **Backend complet** : API REST avec Prisma ORM
- **Base de données** : SQLite (dev) / PostgreSQL (prod)
- **Validation** : Zod pour la validation des données
- **SEO optimisé** : Sitemap, robots.txt, métadonnées complètes
- **Structured Data** : Schema.org pour les produits et organisation
- **Pages légales** : Mentions légales, politique de confidentialité, CGV
- **Pages informatives** : FAQ, guide des tailles, contact
- **Formulaire de commande** : Intégré avec l'API backend
- **Système de stock** : Gestion d'inventaire en temps réel
- **Codes promo** : Système de réduction intégré

### 🔄 En cours de développement
- **Système d'email** : Templates de confirmation FR/AR
- **Analytics** : Google Analytics 4, GTM, Facebook Pixel
- **Dashboard admin** : Interface d'administration complète
- **Authentification** : NextAuth.js pour l'admin
- **Monitoring** : Sentry pour le suivi des erreurs
- **Tests** : Tests unitaires et d'intégration

## 🛠️ Technologies

- **Frontend** : Next.js 16, React 19, TypeScript
- **Styling** : Tailwind CSS 4, shadcn/ui
- **Backend** : Next.js API Routes, Prisma ORM
- **Base de données** : SQLite (dev) / PostgreSQL (prod)
- **Validation** : Zod
- **Email** : Resend (prévu)
- **Auth** : NextAuth.js (prévu)
- **Analytics** : Google Analytics 4, GTM (prévu)
- **Monitoring** : Sentry (prévu)

## 📦 Installation

### Prérequis
- Node.js 18+ 
- npm ou pnpm
- Git

### 1. Cloner le projet
```bash
git clone https://github.com/your-username/kayeen-ecommerce.git
cd kayeen-ecommerce
```

### 2. Installer les dépendances
```bash
npm install
# ou
pnpm install
```

### 3. Configuration de l'environnement
```bash
cp .env.example .env
```

Modifiez le fichier `.env` avec vos configurations :
```env
# Database
DATABASE_URL="file:./dev.db"

# Email Service
RESEND_API_KEY="your-resend-api-key"
FROM_EMAIL="noreply@kayeen.ma"
ADMIN_EMAIL="admin@kayeen.ma"

# App Configuration
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="Kayeen"
```

### 4. Configuration de la base de données
```bash
# Générer le client Prisma
npx prisma generate

# Créer la base de données
npx prisma db push

# Peupler la base de données (optionnel)
npx tsx scripts/seed.ts
```

### 5. Lancer le serveur de développement
```bash
npm run dev
# ou
pnpm dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

## 🗄️ Base de données

### Modèles principaux
- **Customer** : Informations clients
- **Product** : Catalogue produits
- **Order** : Commandes
- **OrderItem** : Détails des commandes
- **PromoCode** : Codes de réduction
- **AdminUser** : Utilisateurs administrateurs
- **Review** : Avis clients
- **Newsletter** : Abonnés newsletter
- **ContactMessage** : Messages de contact

### Commandes utiles
```bash
# Voir la base de données
npx prisma studio

# Réinitialiser la base de données
npx prisma db push --force-reset

# Créer une migration
npx prisma migrate dev --name nom-de-la-migration
```

## 🚀 Déploiement

### Vercel (Recommandé)
1. Connectez votre repository GitHub à Vercel
2. Configurez les variables d'environnement
3. Déployez automatiquement

### Variables d'environnement de production
```env
DATABASE_URL="postgresql://username:password@host:port/database"
RESEND_API_KEY="your-production-resend-key"
NEXTAUTH_SECRET="your-secret-key"
NEXT_PUBLIC_APP_URL="https://kayeen.ma"
```

## 📁 Structure du projet

```
kayeen-ecommerce/
├── app/                    # App Router Next.js
│   ├── api/               # Routes API
│   ├── legal/             # Pages légales
│   ├── admin/             # Dashboard admin (à venir)
│   └── globals.css        # Styles globaux
├── components/             # Composants React
│   ├── ui/                # Composants UI (shadcn/ui)
│   └── structured-data.tsx # Données structurées SEO
├── lib/                   # Utilitaires
│   ├── prisma.ts          # Client Prisma
│   ├── validation/        # Schémas Zod
│   ├── seo.ts             # Utilitaires SEO
│   └── translations.ts    # Traductions
├── prisma/                # Schéma Prisma
├── public/                # Assets statiques
└── scripts/               # Scripts utilitaires
```

## 🔧 Scripts disponibles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Démarrer en production
npm run start

# Linting
npm run lint

# Type checking
npm run type-check
```

## 🌐 Internationalisation

Le site supporte le français et l'arabe avec :
- Détection automatique de la langue
- Support RTL pour l'arabe
- Traductions complètes
- Métadonnées SEO multilingues

### Ajouter une traduction
1. Modifiez `lib/translations.ts`
2. Ajoutez la nouvelle clé dans les deux langues
3. Utilisez `useLanguage()` dans vos composants

## 📊 SEO et Performance

### Optimisations implémentées
- **Métadonnées complètes** : Open Graph, Twitter Cards
- **Sitemap dynamique** : Génération automatique
- **Robots.txt** : Configuration pour les moteurs de recherche
- **Structured Data** : Schema.org pour les produits
- **Images optimisées** : Next.js Image Optimization
- **Lazy loading** : Chargement différé des composants

### Métriques à surveiller
- Core Web Vitals
- Temps de chargement
- Taux de conversion
- SEO score

## 🛡️ Sécurité

### Mesures implémentées
- **Rate limiting** : Protection contre les abus
- **Validation** : Zod pour toutes les entrées
- **Headers de sécurité** : CSP, HSTS, etc.
- **Protection CSRF** : Middleware de sécurité
- **Sanitization** : Nettoyage des données

## 📈 Analytics et Monitoring

### Intégrations prévues
- **Google Analytics 4** : Suivi des conversions
- **Google Tag Manager** : Gestion des tags
- **Facebook Pixel** : Retargeting
- **Sentry** : Monitoring des erreurs
- **Uptime monitoring** : Surveillance de disponibilité

## 🤝 Contribution

### Workflow
1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/amazing-feature`)
3. Committez vos changements (`git commit -m 'Add amazing feature'`)
4. Push vers la branche (`git push origin feature/amazing-feature`)
5. Ouvrez une Pull Request

### Standards de code
- **ESLint** : Configuration stricte
- **Prettier** : Formatage automatique
- **TypeScript** : Typage strict
- **Conventional Commits** : Messages de commit standardisés

## 📞 Support

### Contact
- **Email** : contact@kayeen.ma
- **Téléphone** : +212 5XX-XXXXXX
- **Adresse** : 123 Rue Mohammed V, Casablanca, Maroc

### Documentation
- [Guide de déploiement](./docs/deployment.md)
- [Architecture technique](./docs/architecture.md)
- [API Documentation](./docs/api.md)

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 🙏 Remerciements

- [Next.js](https://nextjs.org/) - Framework React
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [shadcn/ui](https://ui.shadcn.com/) - Composants UI
- [Prisma](https://prisma.io/) - ORM
- [Vercel](https://vercel.com/) - Plateforme de déploiement

---

**Développé avec ❤️ pour Kayeen SARL**