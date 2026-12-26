# AGENTS.md

Guía de trabajo, verificación obligatoria y buenas prácticas para cualquier agente o desarrollador que trabaje en `kallpa-front`.

## Stack del proyecto

- **Runtime / Gestor de paquetes**: `bun` (`bun.lock`)
- **Framework**: React 19 + Vite 8 + React Compiler (`babel-plugin-react-compiler`)
- **Lenguaje**: TypeScript (`tsconfig.app.json` con `verbatimModuleSyntax`, `erasableSyntaxOnly`, `noUnusedLocals`, `noUnusedParameters`)
- **Herramientas Oxc**: `oxlint` (`.oxlintrc.json`) y `oxfmt`

---

## 1. Verificación obligatoria antes de ejecutar o dar por terminado un cambio

**Antes de levantar el servidor de desarrollo (`bun run dev`), previsualizar (`bun run preview`) o finalizar una tarea**, se deben ejecutar y pasar en verde las herramientas de **Oxc** y **TypeScript**:

1. **Formato (Oxc Formatter)**:

   ```bash
   bunx oxfmt --check .
   ```

   _(Si hay diferencias de formato, aplicar con `bunx oxfmt .` y volver a verificar.)_

2. **Linter (Oxc Linter)**:

   ```bash
   bun run lint
   ```

   _(Equivalente a `bunx oxlint`; debe terminar sin errores.)_

3. **Type-check de TypeScript**:

   ```bash
   bunx tsc -b
   ```

4. **Build de producción (cuando se modifiquen rutas, imports, assets o configuración)**:
   ```bash
   bun run build
   ```

> No omitir estos checks ni ignorar advertencias críticas (como `react/rules-of-hooks` o `react/only-export-components`).

---

## 2. Arquitectura y separación de responsabilidades

**No mezclar código de presentación (componentes React / JSX) con lógica de negocio, acceso a datos o transformaciones complejas.**

Mantener una separación clara por capas/responsabilidades (ya sea globalmente en `src/` o dentro de cada módulo en `src/features/<feature>/`):

- **Componentes (`components/`)**:
  - Responsables únicamente de renderizar UI y delegar interacciones mediante callbacks/props.
  - No deben contener `fetch`, llamadas directas a APIs, reglas de negocio ni transformaciones pesadas de datos.
  - Mantener componentes pequeños, enfocados y con props explícitamente tipadas.

- **Custom Hooks (`hooks/`)**:
  - Encapsulan estado de React, efectos (`useEffect`) y coordinación entre servicios/lógica y componentes.
  - Evitar lógica de negocio compleja dentro del hook si puede vivir como función pura fuera de React.

- **Servicios / Clientes API (`services/` o `api/`)**:
  - Encapsulan comunicación externa (HTTP, WebSockets, almacenamiento, etc.) y normalización de respuestas/errores.
  - No deben depender de React ni importar componentes/hooks.

- **Lógica de dominio y utilidades (`domain/`, `utils/`, `lib/`, `mappers/`)**:
  - Funciones puras, reglas de negocio, validaciones, cálculos, formateadores y mappers entre contratos externos y modelos internos.
  - Cero acoplamiento con React o el DOM siempre que sea posible, para facilitar su reutilización y testeo.

- **Tipos y contratos (`types/`)**:
  - Centralizar interfaces, tipos de dominio y contratos de API compartidos.

---

## 3. Buenas prácticas de TypeScript y React

- **Tipado estricto**:
  - Evitar `any`. Usar tipos explícitos o `unknown` con _type narrowing_.
  - Usar `import type` para importar solo tipos (`verbatimModuleSyntax: true`).
  - Respetar `erasableSyntaxOnly: true`: no usar `enum` de TypeScript ni _parameter properties_ en constructores; preferir `as const` / uniones literales.
  - No dejar imports, variables o parámetros sin usar (`noUnusedLocals`, `noUnusedParameters`).
- **React & React Compiler**:
  - Respetar estrictamente las Reglas de los Hooks (`react/rules-of-hooks`).
  - No mutar props ni estado directamente; tratar datos de render como inmutables.
  - Exportar solo componentes (o constantes permitidas) desde archivos de componentes para no romper HMR (`react/only-export-components`).
- **Código limpio y mantenible**:
  - Aplicar _early returns_ y mantener anidamiento superficial.
  - No duplicar lógica: extraer helpers reutilizables cuando un patrón se repita.
  - No introducir dependencias nuevas sin necesidad real.
