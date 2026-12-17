import type { NextConfig } from "next";

/** Previous live survey URL: https://clientassociates.com/clientsurvey/ */
// const basePath = "/clientsurvey";

/** Matches the live survey URL: https://clientassociates.com/csat/annual-survey/ */
const basePath = "/csat/annual-survey";

const nextConfig: NextConfig = {
  // Phone testing goes through ngrok. Dev JS is blocked for any other host,
  // which leaves the welcome button as static HTML.
  allowedDevOrigins: ["*.ngrok-free.app", "*.ngrok-free.dev", "*.ngrok.app"],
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
