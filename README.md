# Patch by NimboxSRE

Web de producto estática, Astro 7 + Tailwind 4. Español en `/`, traducción completa en `/en/`. Repositorio: `aitorroma/patchsre.com`. Publicación mediante GitHub Pages.

## Desarrollo

Node 24 recomendado (Astro 7.4.7 requiere Node >=22.23.4). Se incluye Node 24 como dependencia de desarrollo para que `npm run build` funcione también en este entorno; Actions usa Node 24.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

`dist/` contiene el sitio listo para cualquier alojamiento estático. La compilación no requiere servidor de aplicación, variables de entorno ni claves.

## Estado de precios

`config.pricingPublished: false` muestra «Próximamente» / «Coming soon», sin tarifas, checkout ni ofertas de precio en JSON-LD. Los planes y el configurador se conservan para una futura publicación; requieren aprobación comercial antes de activar la bandera.

## Contenido y estructura

- `src/data/es.ts`, `src/data/en.ts`: textos de portada, navegación y FAQ por idioma.
- `src/data/legal.ts`: titular compartido y contenido bilingüe de aviso legal, privacidad y cookies.
- `src/data/config.ts`: **único fichero de precios, límites, cifras de ejemplo y URLs**. Cambia aquí checkout, alta gratuita, precio por servidor, mínimo, clientes incluidos y cifras. Los CTA de alta gratuita usan correo hasta que haya una ruta pública de registro que funcione; el inicio de sesión sigue en el panel.
- `src/components/`: un componente Astro por sección; mockups en HTML/SVG/CSS, no capturas del producto.
- `src/layouts/Layout.astro`: cabecera/pie comunes, metadatos, canonical, idiomas y CSP.
- `src/styles/global.css`: diseño fiel a referencias, Inter local, oscuro automático, responsive y movimiento reducido.
- `src/scripts/main.ts`: menú, copiar y mejora progresiva del configurador. FAQ y verificación usan `details` nativo; animaciones CSS.
- `public/og.png`: mockup aprobado redimensionado a 1200×630; no se ha recreado.

### Decisiones

1. Retícula cálida, rojo de marca y tipografía Inter servida localmente (licencia OFL en `public/fonts/OFL.txt`), siguiendo los mockups por encima de preferencias estilísticas generales.
2. Dos idiomas estáticos, sin detección automática ni scripts de traducción. Precios/cifras compartidos para evitar divergencias.
3. Formulario POST nativo, válido sin JavaScript. JS sincroniza servidores, estima su coste y activa marca blanca al elegir dominio propio. El checkout debe aplicar también esa inclusión al recibir el POST sin JS.
4. **No se inventan precios de extras**: el total muestra el coste base y «extras desde presupuesto · consúltanos» cuando proceda. El pago confirma el importe. Clientes ilimitados: no se ha inventado recargo para clientes por encima de los incluidos.
5. CSP sin JavaScript ejecutable inline. El JSON-LD es de SEO, no ejecutable. El layout carga el beacon externo de NimWAF y su CSP permite la conexión correspondiente. El beacon comunica datos de visita y puede usar almacenamiento local; no es un script de pago.
6. Conversación ilustrativa completa y progresiva: una hora por fila; firma con clave de agente aprobada. Los mensajes se leen incluso sin JS o con movimiento reducido. En móvil se muestra el resumen de dos filas del mockup y la actividad completa queda en un desplegable nativo.
7. Datos y métricas de mockups etiquetados como ejemplos; sin nombres de clientes reales. «Verificación» es desplegable con teclado.

## Revisar antes de publicar

- Confirmar vigencia comercial de 1,50 €/servidor MSP, 1 € MSP Pro, mínimos 50/1.000, 5 servidores/1 empresa gratis, cuota de IA, 10 primeros clientes y significado comercial de «clientes ilimitados».
- Aprobar importes y condiciones de extras, y textos «desde»; hoy no hay importes inventados.
- Validar cifras 359/545 y postura 96/100, tiempos «en minutos», escenario de 7/4/3 servidores, identificador CVE y kernel ilustrativos. No son telemetría en directo.
- Revisar las afirmaciones de firma, snapshots, deshacer, aislamiento y ubicación europea con el responsable de producto.
- Validar la URL de alta si se vuelve a activar el registro directo, y revisar URL y contrato POST de checkout (`hosts`, `clients`, `whitelabel`, `domain`, `company`, `email`). No se ha enviado una compra real durante las pruebas.
- El titular de Patch utiliza los datos confirmados del aviso público de NimBox SRE. Antes de desplegar, validar con el responsable los plazos reales de conservación, proveedores y transferencias, y si la configuración de NimWAF justifica el almacenamiento sin solicitar consentimiento. El aviso público no sustituye las condiciones del panel ni un acuerdo de tratamiento. Si se activa checkout, actualizar la política para ese flujo.
- Revisión editorial de la traducción inglesa y las mismas condiciones comerciales.

## Pruebas

```sh
npx playwright install chromium
npm run build
npm test
```

Playwright prueba ambos idiomas en 360, 390, 768, 1280, 1586 y 1920 px, ausencia de desbordamiento, errores de consola/CSP, accesibilidad AA con axe en claro/oscuro, menú y Escape, copiar, configurador y datos POST sin comprar, acordeón, enlaces locales y formulario sin JS. Capturas en `artifacts/`.

Lighthouse puede ejecutarse sobre `npm run preview`; los resultados de la verificación se documentan en `artifacts/verification.md`. Las puntuaciones locales no garantizan idénticos resultados en el dominio publicado.

## GitHub Pages

Workflow `.github/workflows/deploy.yml`: en push a `main`, la acción oficial `withastro/action` instala, construye y sube `dist/`; `actions/deploy-pages` publica. Sigue el [flujo oficial de Astro](https://github.com/withastro/action).

1. Repositorio → **Settings → Pages → Source: GitHub Actions**.
2. Dominio personalizado: **patchsre.com** y activar **Enforce HTTPS** cuando esté disponible.
3. En Cloudflare, dominio raíz (`@`):

| Tipo | Destino |
|---|---|
| A | 185.199.108.153 |
| A | 185.199.109.153 |
| A | 185.199.110.153 |
| A | 185.199.111.153 |
| AAAA | 2606:50c0:8000::153 |
| AAAA | 2606:50c0:8001::153 |
| AAAA | 2606:50c0:8002::153 |
| AAAA | 2606:50c0:8003::153 |

4. `www`: CNAME a `<usuario>.github.io` (sustituir por el usuario/organización real).
5. Mientras GitHub emite el certificado, mantener registros en **solo DNS (nube gris)**. Después se puede activar el proxy.

`astro.config.mjs` fija `site: 'https://patchsre.com'`, sin `base`, y `output: 'static'`. `public/CNAME` y `public/.nojekyll` se copian al resultado. Pages no admite cabeceras propias: CSP y referrer se declaran mediante meta. Nunca pongas claves en el sitio estático.
