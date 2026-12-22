# KingBurger – Borne client

Interface de commande de KingBurger : le client compose son panier, paie par carte et reçoit un numéro de ticket. Projet réalisé avec la stack MERN (MongoDB, Express, React, Node.js).

> Projet de formation. L'enseigne et les produits sont fictifs, et le paiement fonctionne en mode test.

## 🌐 Le projet en ligne

| Application | Lien | Code |
|---|---|---|
| Borne client | https://king-burger-client.netlify.app | ce dépôt |
| Administration | https://king-burger-admin.netlify.app | [king-burger-admin](https://github.com/Mohnolog/king-burger-admin) |
| API | https://king-burger-back-end.onrender.com/api/products | [king-burger-back-end](https://github.com/Mohnolog/king-burger-back-end) |

Le premier chargement peut prendre environ une minute : l'API, hébergée gratuitement, se met en veille quand personne ne l'utilise.

### Tester une commande

1. Ajouter des produits au panier avec le bouton **+**.
2. Valider la sélection, puis accéder au paiement.
3. Payer avec la carte de test `4242 4242 4242 4242`, date `12/34`, CVC `123`. Aucun argent n'est débité.
4. Le numéro de ticket s'affiche, et la commande apparaît dans l'administration.

## ✨ Fonctionnalités

- Menu classé par catégories, chargé depuis l'API
- Panier avec quantités et total mis à jour en direct
- Récapitulatif, paiement par carte avec Stripe et numéro de ticket
- Inscription et connexion (facultatives pour commander)
- Message d'attente pendant le réveil du serveur

## 🛠️ Technologies

React 18, Vite, React Router, Axios, Stripe Elements, React Toastify.

## 🚀 Démarrage en local

Prérequis : Node.js 20, Yarn et le [back-end](https://github.com/Mohnolog/king-burger-back-end) lancé sur le port 3000 avec `npx nodemon index.js`.

```bash
git clone https://github.com/Mohnolog/king-burger-client.git
cd king-burger-client
yarn
```

Créer un fichier `.env` à la racine :

```env
VITE_REACT_APP_BASE_URL=http://localhost:3000
VITE_STRIPE_PUBLIC_KEY=pk_test_...
```

| Variable | Rôle |
|---|---|
| `VITE_REACT_APP_BASE_URL` | Adresse de l'API, sans `/` à la fin. Sans cette variable, l'API en ligne est utilisée |
| `VITE_STRIPE_PUBLIC_KEY` | Clé publique Stripe, en mode test, du même compte que celle du back-end |

Lancer l'application :

```bash
yarn dev
```

La borne s'ouvre sur http://localhost:5173.

| Commande | Effet |
|---|---|
| `yarn dev` | Lance l'application en développement |
| `yarn build` | Prépare la version de production dans `dist` |
| `yarn preview` | Affiche localement la version de production |
| `yarn lint` | Vérifie le code avec ESLint |

## 🧭 Pages

| Adresse | Page |
|---|---|
| `/` | Menu et panier |
| `/order` | Récapitulatif de la commande |
| `/payment` | Paiement |
| `/orders` | Numéro de ticket après le paiement |
| `/login`, `/signup` | Connexion et inscription |

## 📁 Structure

```text
client
├─ docs             Schémas d'architecture
├─ public           Fichiers statiques et redirections Netlify
└─ src
   ├─ assets        Logo et icônes
   ├─ components    Cart, CheckoutForm, DemoBanner, FoodDisplay, FoodItem, Header, Navbar
   ├─ pages         Home, Login, Payment, PlaceOrder, Signup
   ├─ App.jsx       Routes, panier et chargement du menu
   └─ main.jsx      Point d'entrée
```

![Architecture du client](./docs/schema-architecture-client.png)
