
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Genera los archivos necesarios para ejecutar
  // Next.js mediante su servidor standalone.
  output: "standalone",

  // Configuraciones experimentales.
  experimental: {
    // Conservamos la configuración que generó Next.js.
    agentFeedback: true,
  },

  // Desactivamos Cache Components.
  cacheComponents: false,

  // La precarga parcial requiere Cache Components.
  // Por eso también la desactivamos.
  partialPrefetching: false,

  // Configuración de Turbopack para Tailwind CSS.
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
