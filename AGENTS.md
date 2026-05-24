# AGENTS.md

## Cursor Cloud specific instructions

### Quick Reference

| Action | Command |
|--------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (port 3000) |
| Run tests | `npm run test:run` |
| Lint | `npm run lint` |
| Format | `npm run format` |
| Build | `npm run build` |

### Architecture

This is a **frontend-only SPA** (Vue 3 + Vite + TypeScript). No backend, database, or Docker required.

- Routes: `/` (Dashboard), `/snowball` (Snowball), `/moat` (Moat Analysis)
- Financial logic lives in `src/lib/calculations/`; tests cover it via Vitest with jsdom environment
- Ant Design Vue is the UI library; Tailwind CSS for utility classes

### Known Issues

- **ESLint `.vue` parsing**: The flat ESLint config (`eslint.config.js`) has a known issue where `tseslint.configs.recommended` overrides the vue-eslint-parser for `.vue` files. ESLint lints `.ts` files correctly but reports parsing errors on `.vue` files. This does NOT affect build or runtime.
- **`v-model:selectedKeys` in AppLayout.vue**: Uses an inline array literal which is technically invalid Vue syntax but does not block rendering at runtime.
- **Supabase**: `.env.example` references Supabase vars but no `@supabase/supabase-js` is installed. The app runs fully without Supabase credentials.

### Environment

- Node v22+ / npm v10+ required
- Copy `.env.example` to `.env` before first run (values are optional for dev)
- `jsdom` is a devDependency required for Vitest (test environment)
