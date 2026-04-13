# Implementation Plan: Admin User Directory Cards

## Phase 1: Setup & Foundation
- [x] Task: Install missing `shadcn/ui` components: `dropdown-menu`, `tabs`, `pagination`. 1dc6139
- [x] Task: Define mock user data structure and constants (including roles, status, and performance metrics). 106fe58
- [x] Task: Create a base `UserRow` component structure (failing tests first). 126bfee

## Phase 2: User Row Implementation [checkpoint: 22bcda4]
- [x] Task: Implement `UserRow` component using Shadcn primitives: cbf2c8f
    - [x] `Avatar` with status indicator (dot).
    - [x] `Badge` for User ID and Role.
    - [x] Role and Status labels with icons (e.g., Lucide-react).
    - [x] Performance columns (Properties, Sales YTD).
    - [x] `DropdownMenu` for the "Change Role" button with role icons and "Suspend User" action.
- [x] Task: Apply "Minimalist Luxury" styling using project colors (Mosque, Nordic, Clear Day). cbf2c8f
- [x] Task: Conductor - User Manual Verification 'Phase 2: User Row' (Protocol in workflow.md) 22bcda4

## Phase 3: Directory Layout & Filtering [checkpoint: 039e1d9]
- [x] Task: Implement `UserDirectoryHeader` for column labels (User Details, Role & Status, Performance, Actions). 5f667bb
- [x] Task: Implement `UserDirectoryGrid` (responsive container for `UserRow` components). 5f667bb
- [x] Task: Integrate `Tabs` for role-based filtering (All Users, Agents, Brokers, Admins). 5f667bb
- [x] Task: Implement `SearchBar` using Shadcn `Input` with search icon. 5f667bb
- [x] Task: Conductor - User Manual Verification 'Phase 3: Layout & Filtering' (Protocol in workflow.md) 039e1d9

## Phase 4: Pagination & Final Polish [checkpoint: 6389431]
- [x] Task: Implement `UserDirectoryPagination` using Shadcn `Pagination`. 10a42df
- [x] Task: Add functionality for "Add User" button (visual placeholder for now). 10a42df
- [x] Task: Final responsive behavior check (stacked cards on mobile, rows on desktop). 10a42df
- [x] Task: Ensure dark mode support and accessibility (ARIA labels). 10a42df
- [x] Task: Conductor - User Manual Verification 'Phase 4: Final Polish' (Protocol in workflow.md) 6389431

## Phase: Review Fixes
- [x] Task: Apply review suggestions c1db6c5
