import type { NextConfig } from "next";

/** Matches the live survey URL: https://clientassociates.com/clientsurvey/ */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/clientsurvey";

const nextConfig: NextConfig = {
  basePath,
  // Static hosting on the Client Associates server
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
