# SOP-RF Frontend (PNP)

Next.js App Router — mapa Lima, predicción RF, medidor de riesgo.

## Deploy (Vercel)

1. Importa este repo en Vercel.
2. Root: `.` (raíz del repo).
3. Variables:
   - `NEXT_PUBLIC_API_URL` → URL pública del backend
   - `NEXT_PUBLIC_MAPBOX_TOKEN` → token Mapbox
4. Deploy.

## Local

```bash
cp .env.example .env.local
npm i
npm run dev
```
