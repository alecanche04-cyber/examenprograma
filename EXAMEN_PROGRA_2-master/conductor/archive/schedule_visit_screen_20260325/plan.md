# Implementation Plan: Schedule a Viewing Screen

## Objective
Implement the "Schedule a Viewing" screen as a standalone dynamic route, integrating property data from `mock-data.ts` and using `shadcn/ui` components for date and time selection.

## Key Files & Context
- `app/properties/[id]/schedule/page.tsx`: New route for the scheduling screen.
- `components/PropertySummaryCard.tsx`: (New) Reusable component for the property summary.
- `components/TimeSlotPicker.tsx`: (New) Component for selecting time slots.
- `lib/mock-data.ts`: Source for property details.
- `workflow.md`: Reference for TDD and verification protocols.

## Implementation Steps

### Phase 1: Routing & Foundation [checkpoint: 9343606]
- [x] Task: Create the dynamic route directory `app/(public)/[id]/schedule/` and a basic `page.tsx`. ea27286
- [x] Task: Update the "Schedule Visit" button in `PropertyActions.tsx` to link to this new route. ea27286
- [x] Task: Write tests to verify the route is accessible and receives the correct property `id`. b6afe77
- [x] Task: Implement basic layout (Back button and page title) to pass tests. fc4639b
- [x] Task: Conductor - User Manual Verification 'Phase 1: Routing & Foundation' (Protocol in workflow.md) 9343606

### Phase 2: Data Integration & Summary Card [checkpoint: fdfd0a8]
- [x] Task: Write tests for fetching property data by ID on the scheduling page. ce59e9e
- [x] Task: Implement property data fetching and handle "not found" cases. ce59e9e
- [x] Task: Write tests for the `PropertySummaryCard` component. 4c7990a
- [x] Task: Implement `PropertySummaryCard` using existing `Property` type and shadcn `Card`. 4c7990a
- [x] Task: Conductor - User Manual Verification 'Phase 2: Data Integration & Summary Card' (Protocol in workflow.md) fdfd0a8

### Phase 3: Form Implementation (Date & Time) [checkpoint: edf2b3e]
- [x] Task: Install/Ensure `shadcn/ui` components are available: `calendar`, `card`, `avatar`, `badge`, `separator`, `textarea`, `label`, `aspect-ratio`, `toast`. 6779a60
- [x] Task: Write tests for the `Calendar` integration and date selection state. 6779a60
- [x] Task: Implement the `Calendar` date picker using `React Hook Form`. 6779a60
- [x] Task: Write tests for the `TimeSlotPicker` component (selection and disabled states). 6779a60
- [x] Task: Implement `TimeSlotPicker` with static mock slots using shadcn `Button` grid. 6779a60
- [x] Task: Conductor - User Manual Verification 'Phase 3: Form Implementation' (Protocol in workflow.md) edf2b3e

### Phase 4: Validation & Submission [checkpoint: 5ce454a]
- [x] Task: Implement the "Message for the agent" field using shadcn `Textarea` and `Label`. bd08c0f
- [x] Task: Define the Zod schema for the viewing form (date, time, message). e2a07b7
- [x] Task: Write tests for form validation (ensuring date and time are mandatory). e2a07b7
- [x] Task: Implement the responsive split layout (Desktop: 2 cols, Mobile: Stacked). bd08c0f
- [x] Task: Implement form submission logic with a success Toast notification. e2a07b7
- [x] Task: Final responsive behavior check and accessibility audit. 5ce454a
- [x] Task: Conductor - User Manual Verification 'Phase 4: Validation & Submission' (Protocol in workflow.md) 5ce454a
