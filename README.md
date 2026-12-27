# Jardinero Sabadell Alexandro

Web de jardinerosabadellalexandro.es. Next.js 16 + React 19 + TypeScript.

## Arrancar

```
npm install
npm run dev
```

Producción en Plesk: startup file `server.js`, document root `/httpdocs/public`,
`npm install --include=dev`, `npm run build` y Restart App.

## Dónde se cambia cada cosa

- `lib/site.ts`: nombre, teléfono, email, dirección, horario, años, barrios y datos legales.
- `lib/services.ts`: los 8 servicios (textos, SEO, FAQ) y las FAQ de la home.
- `app/globals.css`: colores y estilos.

## Fotos (provisionales, sustituir con el mismo nombre)

- `public/images/hero.jpg`: cabecera, vertical, 1000x1100.
- `public/images/nosotros.jpg`: bloque "Jardineros de Sabadell", 900x1000.
- `public/images/servicios/*.jpg`: 1200x800 (mantenimiento, diseno, poda, poda-altura, limpieza, cesped, riego, desbroce).

## Pendiente antes de publicar

1. Código postal de la dirección en `lib/site.ts` (address.postalCode).
2. Confirmar los días del horario (ahora: todos los días de 08:00 a 21:00).
3. Fotos reales.
4. Datos legales en `lib/site.ts`.
5. SMTP del formulario (`.env`).
