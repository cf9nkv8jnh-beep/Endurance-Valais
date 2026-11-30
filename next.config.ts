import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // L'ancienne page « Nos sponsors » est maintenant une section de la page Partenaires
      {
        source: "/:lang(fr|de|en)/sponsors",
        destination: "/:lang/partenaires#sponsors",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
