# Specification: Connect Home Page to Supabase

## Overview
The goal of this track is to transition the Luxu Real Estate home page from static mock data to dynamic data fetched directly from the Supabase backend. This involves updating the main landing page to act as a Server Component and refactoring the property display components to handle the live data structure.

## Functional Requirements
1. **Dynamic Property Fetching:**
    - Convert `app/(public)/page.tsx` into a Server Component.
    - Fetch all available listings from the `properties` table in Supabase.
    - Ensure the fetching logic uses the server-side Supabase client (`@/lib/supabase/server`).
2. **Component Data Refactoring:**
    - Update `PropertyGrid` and `PropertyCard` (and any related sub-components) to accept and correctly render the data structure returned by Supabase.
    - Implement field mapping between the database schema (e.g., `image_url` or `images`) and the frontend expectations.
3. **Mock Data Removal:**
    - Completely remove the dependency on `lib/mock-data.ts` within the Home page route.

## Technical Requirements
- **Server-Side Data Fetching:** Use `createClient` from `@/lib/supabase/server` for all database interactions.
- **Type Safety:** Ensure the mapped data adheres to the existing `Property` type or update the type definition to reflect the real schema.
- **Performance:** Optimize the query to fetch only necessary fields if the table is large.

## Acceptance Criteria
- The Home page displays real properties from the Supabase database.
- No mock data imports remain in the `page.tsx` file.
- The UI remains visually consistent with the original design.
- Property details (price, title, location, images) are correctly mapped and displayed.

## Out of Scope
- Implementation of testimonials or other secondary content sections.
- Advanced loading states like skeleton screens (unless already present).
- Changes to the search or filter functionality logic.
