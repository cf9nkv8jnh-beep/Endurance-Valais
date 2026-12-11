import type { NextConfig } from "next";

// Site 100 % statique, hébergé gratuitement sur GitHub Pages.
// `npm run build` produit le dossier out/, publié par .github/workflows/deploy.yml.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
  experimental: {
    agentFeedback: true,
  },
};

export default nextConfig;
