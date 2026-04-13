# Track property_management_20260322 Specification

## Goal
Implement a robust property management dashboard for system administrators of Luxu Real Estate. This includes tools for managing listings, editing property details, and ensuring data integrity with a minimalist, high-end aesthetic.

## Visual Style: Minimalist Luxury
- **Aesthetics:** Consistent with the project's "Minimalist Luxury" design system.
- **Components:** High-contrast UI primitives from shadcn/ui.
- **Imagery:** Focus on high-quality representation of listings.
## Features
1. **Stats Overview Cards:** Three high-level cards showing "Total Listings", "Active Properties", and "Pending Sale" with icons and counts.
2. **Property Management Table:**
    - **Property Details:** Image thumbnail, title, address, and specs (Beds, Baths, Sqft).
    - **Price:** Property price and monthly rental value.
    - **Status:** Color-coded badges (Active, Pending, Sold).
    - **Actions:** Edit and Delete icons for each listing.
3. **Filter & Search:** A "Filter" button to refine the list and an "Add New Property" primary action.
4. **Pagination:** Navigation for browsing through multiple pages of listings.
5. **Admin Navbar:** Navigation links (Dashboard, Listings, Tenants, Finance), notifications, and user profile avatar.

## Technical Requirements
- **Next.js App Router:** Components in `app/admin/properties/` or `components/admin/`.
- **shadcn/ui:** `card`, `table`, `badge`, `button`, `avatar`, `navigation-menu`, `dialog`, `separator`, `input`, `label`.
- **Lucide React:** Icons for Bed, Bath, Sqft, Edit, Trash, Notifications, and specific status icons.
- **TDD:** Comprehensive unit tests for all admin components.
- **Responsive:** Mobile-first approach, ensuring the table and cards adapt gracefully.
