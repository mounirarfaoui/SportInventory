# 🏃‍♂️ Gestion de Stock - Articles de Sport

Application web de gestion de stock pour un magasin spécialisé dans la vente d'articles de sport.

## 🚀 Fonctionnalités

- **Tableau de bord** : Vue d'ensemble avec statistiques et alertes de stock faible
- **Liste des produits** : Affichage de tous les produits avec recherche et filtres
- **Ajout de produits** : Formulaire pour ajouter de nouveaux articles
- **Modification/Suppression** : Gestion complète des produits existants
- **Interface française** : Interface 100% en langue française
- **Design responsive** : Interface adaptée à tous les écrans

## 🛠️ Technologies utilisées

- **Next.js 15** : Framework React avec App Router
- **TypeScript** : Typage statique pour une meilleure maintenabilité
- **Tailwind CSS** : Framework CSS utilitaire pour le design
- **React Hooks** : Gestion d'état moderne

## 📦 Installation

1. **Installer les dépendances**
```bash
npm install
```

2. **Lancer le serveur de développement**
```bash
npm run dev
```

3. **Ouvrir l'application**
Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🎯 Utilisation

### Tableau de bord
- Affiche le nombre total de produits
- Montre la quantité totale en stock
- Liste les produits avec un stock faible
- Présente les produits récents

### Gestion des produits
- **Recherche** : Par nom de produit ou fournisseur
- **Filtrage** : Par catégorie
- **Ajout** : Nouveau produit avec validation
- **Modification** : Édition des produits existants
- **Suppression** : Avec confirmation

## 🔧 Scripts disponibles

```bash
npm run dev      # Lance le serveur de développement
npm run build    # Construit l'application pour la production
npm run start    # Lance l'application en mode production
npm run lint     # Vérifie le code avec ESLint
```

## 📊 Données

L'application utilise des données d'exemple stockées dans `src/data/products.json`.

## 🎨 Design

L'interface utilise Tailwind CSS avec un design moderne et épuré, adapté à un usage interne.

## 🚀 Déploiement

Pour déployer l'application :

1. **Build de production**
```bash
npm run build
```

2. **Démarrage en production**
```bash
npm run start
```

---

**Développé avec ❤️ pour la gestion d'inventaire sportif** 