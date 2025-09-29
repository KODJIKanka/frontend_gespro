# Gestion des Produits - Application React

Une application React moderne pour la gestion de produits avec authentification JWT et interface utilisateur élégante.

## Fonctionnalités

### 🔐 Authentification
- Connexion et inscription avec JWT
- Gestion automatique des tokens (refresh)
- Protection des routes
- Déconnexion sécurisée

### 📦 Gestion des Produits
- **Créer** : Ajouter de nouveaux produits
- **Lire** : Afficher la liste des produits avec recherche
- **Modifier** : Éditer les informations des produits
- **Supprimer** : Supprimer des produits avec confirmation

### 🎨 Interface Utilisateur
- Design moderne inspiré de Vercel
- Thème sombre élégant
- Interface responsive (mobile-first)
- Composants réutilisables avec shadcn/ui
- Validation des formulaires en temps réel

### 🔧 Fonctionnalités Techniques
- Gestion d'état avec hooks personnalisés
- Client API robuste avec gestion d'erreurs
- Boundary d'erreurs pour la stabilité
- Indicateur de statut de connexion
- Validation côté client et serveur

## Structure du Projet

\`\`\`
├── app/                    # Pages Next.js App Router
│   ├── login/             # Page de connexion
│   ├── register/          # Page d'inscription
│   ├── products/          # Page de gestion des produits
│   └── layout.tsx         # Layout principal
├── components/            # Composants React
│   ├── auth/             # Composants d'authentification
│   ├── products/         # Composants de gestion des produits
│   ├── layout/           # Composants de mise en page
│   └── ui/               # Composants UI réutilisables
├── hooks/                # Hooks personnalisés
│   ├── use-auth.ts       # Hook d'authentification
│   └── use-products.ts   # Hook de gestion des produits
├── lib/                  # Utilitaires et services
│   ├── auth.ts           # Service d'authentification
│   ├── api.ts            # Service API
│   ├── api-client.ts     # Client HTTP
│   └── validation.ts     # Validation des formulaires
└── public/               # Assets statiques
\`\`\`

## Configuration Backend Requise

L'application s'attend à ce que votre backend Django expose les endpoints suivants :

### Authentification
- `POST /token/` - Obtenir les tokens JWT
- `POST /token/refresh/` - Rafraîchir le token
- `POST /api/register/` - Inscription utilisateur

### Produits
- `GET /api/products/` - Liste des produits
- `POST /api/products/` - Créer un produit
- `GET /api/products/{id}/` - Détails d'un produit
- `PUT /api/products/{id}/` - Modifier un produit
- `DELETE /api/products/{id}/` - Supprimer un produit

### Format des Données

**Produit :**
\`\`\`json
{
  "id": 1,
  "intitule": "Haricot",
  "description": "Il s'agit de l'haricot rouge.",
  "seller": "Mael",
  "image": "https://exemple.com/image.jpg"
}
\`\`\`

## Installation et Démarrage

1. **Installer les dépendances :**
   \`\`\`bash
   npm install
   \`\`\`

2. **Configurer l'URL de l'API :**
   Modifiez `API_BASE_URL` dans `lib/auth.ts` et `lib/api-client.ts` si nécessaire.

3. **Démarrer l'application :**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Accéder à l'application :**
   Ouvrez [http://localhost:3000](http://localhost:3000)

## Utilisation

1. **Inscription :** Créez un compte avec nom d'utilisateur, email et mot de passe
2. **Connexion :** Connectez-vous avec vos identifiants
3. **Gestion des produits :** 
   - Ajoutez des produits avec le bouton "Ajouter un produit"
   - Recherchez dans vos produits avec la barre de recherche
   - Modifiez ou supprimez des produits via les boutons sur chaque carte

## Technologies Utilisées

- **React 18** avec Next.js App Router
- **TypeScript** pour la sécurité des types
- **Tailwind CSS** pour le styling
- **shadcn/ui** pour les composants UI
- **JWT** pour l'authentification
- **Hooks personnalisés** pour la gestion d'état

## Sécurité

- Tokens JWT stockés en localStorage
- Refresh automatique des tokens expirés
- Protection des routes authentifiées
- Validation des données côté client et serveur
- Gestion sécurisée des erreurs d'API
