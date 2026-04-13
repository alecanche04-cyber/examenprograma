# Implementation Plan: Connect Home Page to Supabase

## Phase 1: Database Schema Verification [checkpoint: 7116e3d]
- [x] Task: Verify the `properties` table structure and column names in Supabase 8d4d3c3
- [x] Task: Update the `Property` type definition in `types/property.ts` to align with the database schema if necessary 375e834
- [x] Task: Conductor - User Manual Verification 'Schema Alignment' (Protocol in workflow.md) 7116e3d

## Phase 2: Component Refactoring [checkpoint: ef1da77]
- [x] Task: Update `components/PropertyCard.tsx` to handle the Supabase data structure (including image mapping) d258e3c
- [x] Task: Update `components/PropertyGrid.tsx` to pass real data to the cards d258e3c
- [x] Task: Write/Update unit tests for `PropertyCard` with the new data structure d258e3c
- [x] Task: Conductor - User Manual Verification 'Component Readiness' (Protocol in workflow.md) ef1da77

## Phase 3: Page Integration [checkpoint: f9943ed]
- [x] Task: Modify `app/(public)/page.tsx` to be an `async` Server Component 7cc3a16
- [x] Task: Implement data fetching using `createClient` from `@/lib/supabase/server` 7cc3a16
- [x] Task: Map database results to the frontend `Property` type 7cc3a16
- [x] Task: Replace mock data usage with the fetched properties 7cc3a16
- [x] Task: Remove all imports of `mock-data.ts` from the page 7cc3a16
- [x] Task: Conductor - User Manual Verification 'Home Page Live Data' (Protocol in workflow.md) f9943ed
