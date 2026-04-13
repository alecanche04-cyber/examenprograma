# Track property_form_20260322 Implementation Plan

## Phase 1: Foundation (Routing & Navigation) [checkpoint: 3c8119e]
- [x] Task: Install identified shadcn/ui components (4833d3c)
    - [ ] Run `npx shadcn@latest add card input textarea select button label checkbox avatar breadcrumb separator form`.
- [x] Task: Set up property form routing and standalone page structure (bc886bf)
    - [ ] Create `app/admin/properties/add/page.tsx` and `[id]/edit/page.tsx`.
    - [ ] Implement layout with the breadcrumb navigation and Header.
- [x] Task: Conductor - User Manual Verification 'Phase 1: Foundation' (a55b519)

## Phase 2: Form Structure (Basic & Details) [checkpoint: f1a284c]
- [x] Task: Write failing tests for Basic Information and Details sections. (4dcb293)
- [x] Task: Implement "Basic Information" card (Title, Price, Status, Type). (4dcb293)
- [x] Task: Implement "Location" card (Address input and Preview placeholder). (4dcb293)
- [x] Task: Implement "Details" card (Area, Year Built, Bedrooms, Bathrooms, Parking, Amenities). (4dcb293)
- [x] Task: Setup `React Hook Form` with `Zod` schema for all fields. (4dcb293)
- [x] Task: Conductor - User Manual Verification 'Phase 2: Form Structure' (226a502)

## Phase 3: Visual Components (Photos & Layout) [checkpoint: 0041ac0]
- [x] Task: Write failing tests for Photos section and Drag-and-Drop UI. (da2c3b0)
- [x] Task: Implement "Drag and Drop" mock UI for image management. (da2c3b0)
- [x] Task: Add Pricing and Amenities form sections. (da2c3b0)
- [x] Task: Apply "Minimalist Luxury" styling (white space, typography, brand colors). (da2c3b0)
- [x] Task: Conductor - User Manual Verification 'Phase 3: Visual Components' (1b477c2)

## Phase 4: Integration & Mobile Polish [checkpoint: f349b0f]
- [x] Task: Connect all form sections to the main form state. (63dba9e)
- [x] Task: Write end-to-end tests for a complete property submission flow. (43602f0)
- [x] Task: Verify responsive behavior on tablet and desktop. (43602f0)
- [x] Task: Final dark mode support check. (43602f0)
- [x] Task: Conductor - User Manual Verification 'Phase 4: Integration & Mobile Polish' (678ace8)

## Phase: Review Fixes
- [x] Task: Apply review suggestions (Type safety improvements) (2b67f87)
