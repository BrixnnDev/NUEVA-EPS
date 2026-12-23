# NUEVA EPS

Interfaz web para agendamiento de turnos (NUEVA EPS), construida con React + Vite.

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Verificación Cloudflare Turnstile

Copia `.env.example` a `.env` y configura la llave del sitio:

```bash
VITE_TURNSTILE_SITE_KEY=tu_site_key
```

Sin llave, el bloque de verificación funciona en modo demostración para probar la interfaz.
