# Quick overview — source

Page « une page, sans 3D » du portfolio, publiée sur `/overview/` (anglais) et `/overview/fr/` (français).
Next.js 16 en export statique. Ce dossier n'est pas publié : seul le résultat de la construction l'est.

- Textes : `src/components/sites/portfolio/content.ts` (FR + EN) et `data.ts` (FR).
- Images et polices : `public/sites/portfolio/`.

## Mettre à jour la page

```
cd overview-src
npm install        # la première fois
npm run build      # crée out/
```

Puis, depuis la racine du portfolio, remplacer `overview/`, `_next/` et `sites/` par `out/overview`, `out/_next` et `out/sites`, et publier (commit + push).

Basé sur le modèle « ai-website-cloner-template » de JCodesMore (licence MIT, voir LICENSE-template).
