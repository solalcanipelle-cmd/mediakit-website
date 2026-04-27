# Mister IA — Espace apprenants

Site web qui sert deux objectifs :

1. **Récolter les retours** des apprenants après une session de formation ou de coaching
2. **Garder le lien** en partageant les meilleurs conseils Claude & IA

## Pour aller en ligne

Le site est déjà déployé sur **GitHub Pages** dès que tu pushes sur la branche `main`.
URL de prod : `https://<ton-user-github>.github.io/mediakit-website/`

## Activer la collecte des formulaires (5 minutes)

Par défaut, les formulaires sauvegardent les réponses dans le navigateur (mode démo).
Pour recevoir les retours **par email**, il faut connecter Formspree (gratuit, 50 envois / mois).

### Étapes

1. Va sur [https://formspree.io](https://formspree.io) et crée un compte avec ton email Mister IA.
2. Crée un nouveau formulaire — appelle-le « Retours apprenants ».
3. Formspree te donne une URL du type `https://formspree.io/f/abcd1234`. Copie-la.
4. Dans `index.html`, remplace les **deux** occurrences de `REPLACE_WITH_YOUR_FORMSPREE_ID` par ton ID (`abcd1234` dans l'exemple).
5. Sauvegarde, push sur GitHub. C'est en ligne.

À chaque retour reçu, tu reçois un email à l'adresse de ton compte Formspree.

## Personnaliser les conseils Claude & IA

Les 6 cartes « Conseils » se trouvent dans `index.html` autour de la ligne 230, dans la section
`#conseils`. Pour ajouter / modifier un conseil :

```html
<article class="tip-card reveal">
  <div class="tip-meta">
    <span class="tip-tag">Catégorie</span>
    <span class="tip-time">3 min</span>
  </div>
  <h3 class="tip-title">Le titre du conseil.</h3>
  <p class="tip-body">
    Le contenu du conseil. Mets en valeur les mots-clés avec <em>des italiques</em>.
  </p>
  <div class="tip-foot">→ Conseil n°XX</div>
</article>
```

## Structure des fichiers

```
mediakit-website/
├── index.html      ← contenu et structure du site
├── styles.css      ← apparence custom (au-dessus de Tailwind CDN)
├── script.js       ← formulaires multi-étapes, animations
└── README.md       ← ce fichier
```

## Dépendances

- **Tailwind CSS** via CDN (aucun build)
- **Google Fonts** : Inter + Instrument Serif
- **Formspree** (optionnel) : envoi des formulaires par email

Aucune installation, aucun build, aucun framework. Tu peux ouvrir `index.html` directement
dans ton navigateur pour prévisualiser.

## Crédits

Conçu pour Solal Canipelle — Mister IA.
