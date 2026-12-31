# Portafolio de Roberto Arregui

Portafolio personal de desarrollo full stack, inspirado en el menú de pausa de *The Legend of Zelda: Ocarina of Time*. Las secciones son las caras de un cubo 3D que gira al navegar.

## Características

- **Cubo 3D** con cuatro secciones: Inicio, Sobre mí, Proyectos y Contacto.
- **Navegación** con teclado, pestañas, flechas en pantalla o enlaces directos (`/#about`, `/#projects`, `/#contact`).
- **Español e inglés**.
- **Tema claro y oscuro**, con la preferencia guardada en el navegador.
- **Mapa de ubicación** con Google Maps y un mapa SVG de respaldo si no hay clave o falla la carga.
- **CV descargable** en español o inglés, según el idioma activo, y contacto por correo, GitHub y LinkedIn.

### Controles

| Tecla o gesto | Acción |
| --- | --- |
| `Z`, `←` o deslizar a la derecha | Sección anterior |
| `R`, `→` o deslizar a la izquierda | Sección siguiente |

## Tecnologías

Next.js 16 (App Router), React 19, Material UI 7, Tailwind CSS 4 y CSS 3D.

## Instalación

Requiere Node.js 20.9 o superior.

```bash
npm install
npm run dev
```

El sitio queda disponible en [http://localhost:3000](http://localhost:3000).

### Variables de entorno

Todas son opcionales en desarrollo y se definen en `.env.local`:

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio, usada en los metadatos y para compartir. Debe definirse en producción. |
| `NEXT_PUBLIC_PROFILE_PHOTO_URL` | Foto de perfil. Sin ella se muestran las iniciales. |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Clave de Google Maps. Sin ella se usa el mapa SVG. |
| `NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID` | ID del mapa de Google con estilo propio. |

Las variables `NEXT_PUBLIC_` son visibles en el navegador, así que conviene restringir la clave de Google Maps por dominio.

### Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm run start` | Sirve la compilación de producción |
| `npm run lint` | Revisión con ESLint |

## Estructura

```text
src/
├── app/          Página principal, estilos y metadatos
├── components/   Encabezado, pie de página, mapa y tooltips
├── context/      Idioma activo
├── lib/          Datos de contacto, URL del sitio y traducciones
└── locales/      Textos en español e inglés
public/           CV, audio, mapa e iconos
```

## Créditos

- Iconos de tecnologías: licencia MIT, ver [LICENSE.txt](public/technology/LICENSE.txt).
- Mapa de México: INEGI / [geoBoundaries](https://www.geoboundaries.org/api/current/gbOpen/MEX/ADM1/), [CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/).

Proyecto personal sin fines comerciales y sin afiliación con Nintendo. *The Legend of Zelda* y sus personajes son propiedad de Nintendo.

## Contacto

[GitHub](https://github.com/RobertoAR23) · [LinkedIn](https://www.linkedin.com/in/roberto-arregui-rosas-7a7803206)
