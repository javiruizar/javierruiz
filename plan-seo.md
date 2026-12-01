# Plan SEO — javierruiz.org

> Objetivo: posicionar en las búsquedas con más volumen que encajan con nuestra zona (Pozoblanco, Los Pedroches, provincia de Córdoba) y nuestros servicios (diseño web, SEO y Google Business).
> Creado: 2026-11-26 · Se marca cada punto al hacerlo.

---

## 1. Palabras clave objetivo

Los volúmenes son **estimaciones relativas**. Pozoblanco tiene unos 17.000 habitantes y la comarca unos 50.000, así que las cifras absolutas serán bajas. Hay que validarlas en la semana 1 con Google Keyword Planner (gratis con una cuenta de Google Ads, sin campañas) y, más adelante, con Search Console.

| Prioridad | Palabra clave (y variantes) | Volumen | Dificultad | Página destino |
|---|---|---|---|---|
| ⭐ 1 | **páginas web Pozoblanco** · diseño web Pozoblanco · hacer página web Pozoblanco | Medio (local) | Baja | Home |
| ⭐ 1 | **diseño web Córdoba** · páginas web Córdoba · diseño de páginas web Córdoba | **Alto** | Alta | `/diseno-web` |
| ⭐ 2 | **SEO Córdoba** · posicionamiento web Córdoba · posicionamiento SEO Córdoba | Alto | Alta | `/seo` |
| 2 | SEO Pozoblanco · posicionamiento web Pozoblanco | Bajo-medio | Baja | `/seo` |
| 2 | **cuánto cuesta una página web** · precio página web | Muy alto (nacional) | Muy alta → se ataca con el ángulo local | `/diseno-web#precios` + artículo |
| 3 | Google Business Pozoblanco · aparecer en Google Maps · ficha de Google negocio | Bajo-medio | Baja | `/google-business` |
| 3 | diseño web Los Pedroches · páginas web Villanueva de Córdoba / Hinojosa del Duque | Bajo | Muy baja | Home (FAQ con los pueblos) y menciones en cada servicio |
| 3 | mantenimiento web · dominio y hosting · correo profesional + Córdoba | Bajo | Media | `/diseno-web` |

**Criterio:** en Pozoblanco y Los Pedroches ganamos rápido porque casi no hay competencia, pero el volumen está en **Córdoba** y en las búsquedas de **precio**. Primero aseguramos lo local (meses 1-2) y, con esa base, empujamos Córdoba (meses 2-6).

**Regla de vocabulario:** la gente busca "**página web**" y "**diseño web**", no "desarrollo web". Usamos esas dos expresiones en títulos y H1, y dejamos "desarrollo web" para el cuerpo del texto.

---

## 2. Fase 0 — Fundamentos fuera de la web (semana 1)

Es lo que más rinde en búsqueda local, y casi nada depende del código.

- [ ] **Search Console**: verificar el dominio (TXT en Cloudflare) y enviar `sitemap.xml`.
- [ ] **Keyword Planner**: validar los volúmenes de la tabla y reordenar prioridades si hace falta.
- [ ] **Google Business Profile** (en cuanto te des de alta como autónomo):
  - Negocio de zona de servicio (dirección oculta). Zona: Pozoblanco, Los Pedroches y la provincia de Córdoba.
  - Categoría principal **"Diseñador de sitios web"**. Secundarias: "Servicio de marketing en Internet" y "Consultor de marketing".
  - Los 3 servicios con su descripción, fotos reales (tú y tu trabajo), web y teléfono.
  - Una publicación cada 2 semanas (consejo, caso o novedad).
- [ ] **NAP idéntico** (nombre, zona, teléfono, web) en 6-8 directorios: Páginas Amarillas, QDQ, Cylex, Infobel, Hotfrog, Bing Places y Apple Business Connect.
- [ ] **Enlaces locales fáciles**: asociación de comerciantes o empresarios de Pozoblanco, Cámara de Comercio de Córdoba, perfiles de LinkedIn y GitHub apuntando a la web.

---

## 3. Fase 1 — Ajustes rápidos en la home (semana 1-2) ✅ 2026-11-26

- [x] **Title**: `Diseño de páginas web y SEO en Pozoblanco | Javier Ruiz`.
- [x] **H1**: recuperar "Diseño web" (hoy dice "Desarrollo web" en un cambio sin commitear). Propuesta: *"Diseño de páginas web y SEO en Pozoblanco para impulsar la visibilidad de tu negocio"*.
- [x] **Meta description** con "páginas web", "Pozoblanco", "Los Pedroches" y "Córdoba", más la llamada a la acción (auditoría gratuita).
- [x] Incluir "página web" de forma natural en servicios y FAQ (hoy no aparece ni una vez).
- [x] Una línea con los pueblos de la comarca en la FAQ "¿Trabajáis solo en Pozoblanco?": Villanueva de Córdoba, Hinojosa del Duque, Dos Torres, Añora, Pedroche, Torrecampo, Villanueva del Duque…
- [x] Desde cada tarjeta de servicio, enlazar a su página propia (Fase 2).

---

## 4. Fase 2 — Páginas que posicionan (mes 1-2) ✅ 2026-11-26 (falta poner precios)

Una página por servicio. Así pasamos de 1 URL capaz de posicionar a 4.

| URL | Title | H1 | Palabras clave |
|---|---|---|---|
| `/diseno-web` | Diseño de páginas web en Pozoblanco y Córdoba \| Javier Ruiz | Diseño de páginas web para negocios en Córdoba | diseño web Córdoba/Pozoblanco, precio página web, hosting, mantenimiento |
| `/seo` | Posicionamiento SEO en Córdoba y Pozoblanco \| Javier Ruiz | Posicionamiento SEO para negocios de Córdoba | SEO Córdoba/Pozoblanco, posicionamiento web, auditoría SEO |
| `/google-business` | Google Business Profile y SEO local en Pozoblanco \| Javier Ruiz | Aparece en Google Maps cuando te buscan | Google Business, Google Maps, ficha de Google, SEO local |

Cada página de servicio lleva:
- [x] 700-1.000 palabras útiles: qué incluye, para quién es, proceso, plazos y **sección de precios orientativos** ("desde X €"). Los precios son la palabra clave con más volumen y lo que más convierte.
  - [ ] **Pendiente (Javier):** rellenar `from` en `src/content/landing-pages.ts`. Mientras sea `null` se muestra "Presupuesto a medida".
- [x] FAQ propia (4-6 preguntas reales) con schema `FAQPage`, más schema `Service` enlazado al `ProfessionalService` actual.
- [x] Un CTA a la auditoría gratuita arriba y otro abajo, y enlaces internos a los otros servicios.
- [x] Alta en `sitemap.ts` y canonical propio.

Los Pedroches no tiene página propia porque no es un servicio. La comarca se trabaja con las menciones en la home y en cada servicio, y con la zona de servicio de la ficha de Google Business. No hacemos páginas por pueblo con el mismo texto: Google lo trata como *doorway pages* y lo penaliza.

---

## 5. Fase 3 — Autoridad y contenido (mes 2-6)

- [ ] **Reseñas en Google**: pedir una a cada cliente al cerrar el trabajo, con enlace directo. Meta: 10 en 6 meses y responderlas todas.
- [ ] **2-3 casos de estudio** (`/proyectos/[slug]`): si aún no hay clientes, hacer 1-2 webs a precio reducido o gratis para negocios locales a cambio de reseña, caso publicado y enlace "Web por Javier Ruiz" en su pie.
- [ ] **Blog: 1 artículo al mes** que responda preguntas con volumen, siempre con ángulo local y enlace a su página de servicio:
  1. *Cuánto cuesta una página web para un negocio en 2027* → `/diseno-web`
  2. *Cómo aparecer en Google Maps paso a paso* → `/google-business`
  3. *Por qué mi negocio no sale en Google* → `/seo`
  4. *Dominio, hosting y correo profesional: qué son y cuánto cuestan* → `/diseno-web`
- [ ] **Medios comarcales**: proponer un artículo o entrevista sobre digitalización del comercio local. Un enlace desde un medio de Los Pedroches o de Córdoba vale más que diez directorios.

---

## 6. Medición (revisión mensual)

| Indicador | Dónde | Meta a 6 meses |
|---|---|---|
| Top 3 en "páginas web / diseño web Pozoblanco" | Search Console | ✔ |
| Top 10 en "diseño web Córdoba" y "SEO Córdoba" | Search Console | Primera página |
| Impresiones totales | Search Console | Tendencia creciente mes a mes |
| Llamadas, rutas y clics a la web | Google Business Profile | Tendencia creciente |
| Formularios enviados (`generate_lead`) | GA4 | 2-4 al mes |
| Reseñas | Google Business Profile | ≥ 10 |

Cada mes: revisar en Search Console qué consultas dan impresiones sin clics (hay que mejorar el title y la description) y qué consultas nuevas aparecen (son ideas para FAQ o artículos).
