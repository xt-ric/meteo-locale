# Météo Locale

Application web de météo locale en temps réel, 100 % statique (HTML / CSS / JavaScript vanilla) et hébergée sur **GitHub Pages**.

## Fonctionnalités

- **Météo en direct** via [Open-Meteo](https://open-meteo.com/) (aucune clé API requise)
- **Géolocalisation** du navigateur avec identification automatique de la ville
- **Recherche mondiale** avec autocomplétion et gestion des **villes favorites** (`localStorage`)
- **Courbe interactive sur 24 heures** (température + probabilité de pluie)
- **Prévisions sur 7 jours** avec plages min/max et détails par journée (vent, UV, pluie, lever/coucher du soleil)
- **Bascule °C / °F** et **thème clair / sombre** automatique ou manuel

## Démo en ligne

Une fois GitHub Pages déployé, l'application est accessible à l'adresse :
`https://xt-ric.github.io/meteo-locale/`

## Lancer en local

Ouvrez simplement `index.html` dans votre navigateur ou lancez un serveur local :

```bash
python3 -m http.server 8000
```
