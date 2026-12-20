# La Quincena 🐷

**Decisiones reales. Consecuencias reales.**
Un juego para aprender a usar tu dinero con situaciones de la vida real en México: la quincena, el aguinaldo, comprar una lavadora, la cuesta de enero, fraudes por WhatsApp, un terreno barato…

Cada decisión mueve tres barras: 💰 **Dinero**, ❤️ **Bienestar** y 🎯 **Metas**. Porque no se trata de gastar menos, sino de gastar en lo que importa.

**Mascota:** Barrito, un cochinito rosa con banda de grecas y una moneda entrando a la alcancía.
**Reto:** Culture is Currency · Rutas **TRANSFORM** + **ACTIVATE**.

Hecho con **React + Vite**.

---

## Publicarlo en GitHub Pages (sin instalar nada)

1. Entra a GitHub y crea un repositorio **público**, por ejemplo `la-quincena`.
2. Pulsa **Add file → Upload files** y **arrastra todo el contenido** de esta carpeta, incluida la carpeta `.github`.
   (No subas `node_modules` ni `dist` si existen.) Pulsa **Commit changes**.
3. Ve a **Settings → Pages** y en **Source** elige **GitHub Actions**.
4. Abre la pestaña **Actions**. Verás "Publicar en GitHub Pages" trabajando; espera a que salga la palomita verde (1–2 minutos).
   Si no arrancó solo, entra a ese flujo y pulsa **Run workflow**.
5. Tu link quedará así:
   `https://TU-USUARIO.github.io/la-quincena/`

Cada vez que cambies algo y lo subas, la página se actualiza sola.

## Probarlo en tu computadora (opcional)

Necesitas [Node.js](https://nodejs.org) 18 o más reciente.

```bash
npm install
npm run dev
```

Abre la dirección que aparece (normalmente `http://localhost:5173`).

## Estructura

```
.github/workflows/deploy.yml   Publicación automática en GitHub Pages
public/favicon.svg             Ícono de la pestaña
src/App.jsx                    Pantallas y lógica del juego
src/Barrito.jsx                La mascota (SVG, 4 estados de ánimo)
src/data.js                    Todas las situaciones, metas, niveles e insignias
src/styles.css                 Diseño
index.html                     Página base
```

## Agregar o cambiar situaciones

Todo está en `src/data.js`. Cada opción tiene:
- `c`: calidad (3 = mejor, 2 = aceptable, 1 = mala)
- `d`: cambios en `[dinero, bienestar, metas]`
- `r`: qué pasó después de decidir

Los montos son ejemplos educativos.
