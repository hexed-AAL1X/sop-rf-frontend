import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /api y /health se proxifican en route handlers (src/app/api, src/app/health)
  // para poder saltar el interstitial de Pinggy (User-Agent + X-Pinggy-No-Screen).
  // No uses rewrites a API_URL aquí: reenvían el UA del browser y Pinggy free bloquea.
};

export default nextConfig;