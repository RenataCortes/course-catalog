# Cursia · Catálogo de cursos

Aplicación web para administrar un catálogo de cursos: crear, ver, editar, eliminar
y filtrar cursos. Los datos se guardan en el navegador con `localStorage`.

Hecha con **React 19**, **Vite** y **KendoReact** (tema Bootstrap).

---

## Funcionalidades

- **CRUD completo** de cursos en tarjetas.
- **Formulario en modal** para crear y editar, con validación:
  - título obligatorio (máx. 50 caracteres)
  - instructor obligatorio (máx. 20 caracteres)
  - fecha de inicio obligatoria
  - descripción y nivel opcionales
- **Ver más:** modal con el detalle completo del curso.
- **Confirmación** antes de eliminar.
- **Búsqueda** por título (sin importar mayúsculas ni acentos).
- **Filtros** por nivel y fecha de inicio, con chips para quitarlos uno por uno.
- **Persistencia** con `localStorage`.
- **Notificaciones** al crear, editar y eliminar.
- **Esqueleto de carga** mientras se cargan los cursos.
- **Diseño responsivo** y animaciones suaves (respetan `prefers-reduced-motion`).

---

## Tecnologías

| Tecnología | Uso |
|---|---|
| React 19 | Interfaz y estado |
| Vite | Servidor de desarrollo y build |
| KendoReact | Card, Dialog, TextBox, TextArea, DropDownList, DatePicker, Button |
| lucide-react | Íconos |
| react-hot-toast | Notificaciones |
| ESLint | Revisión del código |

---

## Requisitos

- **Node.js** 20.19 o superior (recomendado: la versión LTS más reciente)
- **npm**

---

## Cómo ejecutarlo

```bash
git clone <https://github.com/RenataCortes/course-catalog.git>
cd abrhil-course
npm install
npm run dev
```

Abre la URL que muestra la terminal (normalmente `http://localhost:5173`).

### Licencia de KendoReact

KendoReact necesita una licencia (de prueba o comercial). **El archivo de licencia no
se incluye en el repositorio** porque es privado. Sin él, la app funciona igual, pero
Kendo muestra un aviso de licencia en la página y en la consola.

Para activarla:

1. En tu cuenta de Telerik, ve a **License Keys → Manual Setup** y descarga
   `telerik-license.txt`.
2. Colócalo en la **raíz** del proyecto (está en `.gitignore`, así que nunca se sube).
3. Ejecuta:

```bash
npx kendo-ui-license activate
```

### Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Levanta la app en modo desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión de producción |
| `npm run lint` | Revisa el código con ESLint |

---

## Datos iniciales y persistencia

- Los 3 cursos iniciales están en `public/courses.json` y se cargan con `fetch`.
- **Si ya hay cursos guardados en `localStorage`, tienen prioridad** y el JSON no se carga.
- Cada cambio (crear, editar, eliminar) se guarda automáticamente en `localStorage`.
- Para volver a los datos iniciales: DevTools → Application → Local Storage → borrar la
  llave `courses` y recargar.

---

## Estructura del proyecto

Organizada **por funcionalidad** (`features`) y con una carpeta de piezas **compartidas** (`shared`):

```
src/
├── features/
│   └── courses/
│       ├── components/   # Tarjetas, lista, filtros, formulario, detalle, esqueleto
│       ├── context/      # CoursesContext y CoursesProvider
│       ├── hooks/        # useCourses
│       └── utils/        # Filtros, niveles, validación y localStorage
├── shared/
│   ├── components/       # AppButton, Modal, FormField, ActionMenu, SearchBox, etc.
│   ├── hooks/            # useDismiss (cerrar con clic afuera o Esc)
│   ├── layout/           # Header, Footer y MainLayout
│   └── utils/            # Fechas y notificaciones
├── styles/
│   └── global.css        # Variables de diseño (colores, bordes, sombras, animaciones)
├── App.jsx
└── main.jsx
```

---

## Decisiones técnicas

- **Estado global con Context:** `CoursesProvider` guarda los cursos y expone
  `addCourse`, `updateCourse` y `deleteCourse`. Los componentes los usan con el hook
  `useCourses`, que avisa con un error si se usa fuera del provider.
- **Lógica separada de la vista:** filtrado, validación y `localStorage` viven en
  funciones puras dentro de `utils/`, fuera de los componentes.
- **Componentes reutilizables:** `AppButton` y `Modal` envuelven los componentes de
  Kendo con los estilos de la app, para no repetir configuración.
- **Ids únicos y estables:** los cursos nuevos usan `crypto.randomUUID()`.
- **Orden:** los cursos se guardan en orden de creación y se muestran del más
  reciente al más antiguo.
- **Design tokens:** todos los colores, bordes, sombras y tiempos de animación son
  variables CSS en `global.css`.
- **Seguridad (XSS):** no se usa `dangerouslySetInnerHTML` ni `innerHTML`. Todo el
  contenido del usuario se muestra con JSX, que React escapa automáticamente.
- **Accesibilidad:** etiquetas en los campos, `aria-*` en menús y filtros, navegación
  con teclado (Esc cierra menús y paneles) y animaciones desactivables.

---

## Flujo de trabajo

- **Git Flow:** `main` (entregas), `develop` (integración), ramas `feature/*`,
  `refactor/*` y `release/*`, unidas con Pull Requests.
- **Commits** con [Conventional Commits](https://www.conventionalcommits.org/es/):
  `feat`, `fix`, `refactor`, `style`, `docs`, `chore`.