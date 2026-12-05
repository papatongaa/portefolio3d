import type { NextConfig } from "next";

// Site statique : `npm run build` produit le dossier out/ (voir README.md pour le copier dans le portfolio 3D).
const nextConfig: NextConfig = { output: "export", trailingSlash: true, images: { unoptimized: true } };

export default nextConfig;
