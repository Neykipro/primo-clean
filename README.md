# Primo Clean — Site vitrine

Site vitrine premium pour **Primo Clean**, service de nettoyage textile à domicile à Rennes et ses alentours (35). Canapés, matelas, tapis, moquettes, fauteuils et sièges auto nettoyés en profondeur, pour les particuliers comme pour les professionnels.

> Landing page mono‑page, responsive et animée, avec formulaire de devis fonctionnel (email + WhatsApp).

---

## ✨ Aperçu

- **Hero cinématique** avec image plein écran, titre animé et halo lumineux
- **Animations au scroll** (GSAP + ScrollTrigger) : révélations, compteurs, parallax
- **Comparateur avant / après** interactif (curseur glissant)
- **Grille de prestations** épurée et **avis clients** vérifiés
- **FAQ** en accordéon
- **Formulaire de devis** avec upload de photos (glisser‑déposer), envoi par **email** (Web3Forms) et **contact WhatsApp** pré‑rempli
- **Optimisé mobile** : barre d'action fixe (Appeler / Devis), carrousel d'avis, grilles compactes
- **Politique de confidentialité** (RGPD) intégrée

---

## 🛠️ Technologies

| Domaine | Outils |
|---|---|
| Structure | HTML5 sémantique |
| Style | CSS3 (variables, Grid, Flexbox, `clamp()`, media queries) |
| Interactions | JavaScript (Vanilla, ES6+) |
| Animations | [GSAP](https://greensock.com/gsap/) + ScrollTrigger (CDN) |
| Typographie | Google Fonts — Fraunces, Inter, Jost |
| Formulaire | [Web3Forms](https://web3forms.com) (email) + lien WhatsApp |
| Carte | OpenStreetMap (iframe) |
| Hébergement | [Netlify](https://www.netlify.com) |

Aucune dépendance à installer : le site est **100 % statique**.

---

## 📁 Structure du projet

```
primo-clean/
├── index.html          # Point d'entrée du site
├── css/
│   └── style.css       # Styles principaux
├── js/
│   └── main.js         # Interactions, animations, formulaire
├── assets/
│   ├── canape-avant.jpg
│   └── canape-apres.jpg
├── netlify.toml        # Configuration de déploiement
├── .gitignore
└── README.md
```

---

## 🚀 Installation & lancement en local

Le projet ne nécessite aucune compilation. Pour le prévisualiser localement avec un serveur statique :

```bash
# Cloner le dépôt
git clone https://github.com/<votre-utilisateur>/primo-clean.git
cd primo-clean

# Lancer un serveur local (au choix)
python -m http.server 5500          # Python 3
# ou
npx serve .                          # Node.js
```

Puis ouvrir **http://localhost:5500** dans le navigateur.

> Ouvrir `index.html` directement (`file://`) fonctionne aussi, mais un serveur local reproduit fidèlement l'environnement de production.

---

## ⚙️ Configuration

Deux paramètres se trouvent en haut de `js/main.js` :

```js
const WEB3FORMS_KEY = "votre-cle-web3forms"; // reçoit les demandes par email
const WA_NUMBER     = "33761276423";         // numéro WhatsApp (format international, sans +)
```

- **WEB3FORMS_KEY** : clé gratuite obtenue sur [web3forms.com](https://web3forms.com) (liée à l'adresse de réception des devis).
- **WA_NUMBER** : numéro au format international sans le `+`.

---

## 🌐 Déploiement sur Netlify

### Déploiement continu (recommandé)

1. Pousser le projet sur GitHub (voir la section Git ci‑dessous).
2. Sur [Netlify](https://app.netlify.com) : **Add new site → Import an existing project**.
3. Choisir **GitHub** puis le dépôt `primo-clean`.
4. Laisser les réglages par défaut :
   - **Build command** : *(vide)*
   - **Publish directory** : `.`
5. Cliquer **Deploy**. Chaque `git push` redéploie automatiquement le site.

### Déploiement rapide (glisser‑déposer)

Alternative sans Git : déposer le dossier du projet sur [app.netlify.com/drop](https://app.netlify.com/drop).

---

## 📄 Licence

Projet réalisé sur mesure pour **Primo Clean**.
Le code source est présenté à des fins de démonstration (portfolio). La marque, le logo, les photographies et les avis clients appartiennent à Primo Clean et ne peuvent être réutilisés sans autorisation.

© 2026 — Tous droits réservés.
