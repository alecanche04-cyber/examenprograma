# Luxu Real Estate - Tech Stack

## Language
- **TypeScript (v5+):** Used for all source code, providing strong static typing and modern language features for a robust and maintainable codebase.

## Frontend Framework
- **Next.js (v16.2.0):** Utilizing the App Router for simplified routing, improved data fetching, and built-in support for React Server Components (RSC).

## UI Library
- **React (v19.2.4):** High-performance UI rendering with support for the latest concurrent features and hooks.
- **Framer Motion:** Used for fluid, high-end animations (e.g., layout recalculations and element entry/exit animations).

## Styling & Layout
- **Tailwind CSS (v4+):** Utility-first CSS framework for rapid UI淹 development, following a minimalist and high-contrast design language.
- **@tailwindcss/postcss (v4+):** Integration with PostCSS for optimized builds and modern CSS support.

## Linting & Quality
- **ESLint (v9+):** Enforcing code quality and consistency across the project, using the `eslint-config-next` preset for Next.js-specific rules.    

## Form Management & Validation
- **React Hook Form:** For efficient, performant form state management and submission handling.
- **Zod:** For robust, schema-based data validation and TypeScript type safety.

## Backend & Database
- **Supabase:** Used as the primary backend-as-a-service, providing a PostgreSQL database, authentication, and file storage.
- **Supabase Auth:** Handles user registration, social logins (Google, GitHub), and session management.
- **Supabase CLI:** Used for database migrations and local configuration management.

## Tooling & Workflow

- **Package Manager:** npm (determined from `package-lock.json`).
- **Runtime:** Node.js (v20+ supported via `@types/node`).