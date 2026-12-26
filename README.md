# Kallpa Frontend

Interfaz web de **Kallpa** construida con React 19, TypeScript, Vite y Tailwind CSS.

## Requisitos

- [Bun](https://bun.sh/) instalado.
- API de Kallpa en ejecución (por defecto en `http://localhost:8080`).

## Cómo empezar

1. **Instalar dependencias**

   ```bash
   bun install
   ```

2. **Configurar variables de entorno** _(opcional si la API corre en `http://localhost:8080`)_

   ```bash
   cp .env.example .env.local
   ```

   Edita `VITE_API_BASE_URL` en `.env.local` si tu backend usa otra URL.

3. **Iniciar el servidor de desarrollo**

   ```bash
   bun run dev
   ```

   Abre la URL que muestre la terminal (por defecto `http://localhost:5173`).

## Scripts útiles

| Comando                | Descripción                                               |
| ---------------------- | --------------------------------------------------------- |
| `bun run dev`          | Levanta el servidor de desarrollo                         |
| `bun run build`        | Verifica tipos y genera el build de producción en `dist/` |
| `bun run preview`      | Previsualiza el build de producción localmente            |
| `bun run lint`         | Ejecuta el linter (`oxlint`)                              |
| `bunx tsc -b`          | Verifica los tipos de TypeScript                          |
| `bunx oxfmt --check .` | Revisa el formato del código                              |
| `bunx oxfmt .`         | Formatea el código automáticamente                        |

## Documentación

- Contratos de la API: [`docs/API.md`](docs/API.md)
- Convenciones y verificaciones del proyecto: [`AGENTS.md`](AGENTS.md)
