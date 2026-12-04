# SITEGEN AI — MVP 1.0

Prototype front-end d'un générateur de sites vitrines.

## Lancer
Ouvrir `index.html` dans un navigateur récent. Aucune installation n'est nécessaire.

## Fonctions incluses
- Formulaire de description d'entreprise
- Génération d'une maquette de site vitrine à partir d'un modèle local
- Aperçu intégré et mode mobile
- Export du site en fichier HTML
- Quelques modifications simples par instruction

## Limites importantes
Cette version est un prototype front-end : elle ne fait pas encore appel à un véritable modèle d'IA, ne stocke pas les projets, ne gère pas les comptes clients, les paiements ou l'hébergement/publication. Les textes d'avis sont des exemples et doivent être remplacés par des avis authentiques.

## Étape suivante pour une vraie IA
Créer un backend (par exemple Node.js) qui appelle un fournisseur de modèle IA avec une clé API conservée côté serveur, valide le HTML/CSS produit, puis sauvegarde les projets. Ne jamais placer une clé API secrète dans le code du navigateur.
