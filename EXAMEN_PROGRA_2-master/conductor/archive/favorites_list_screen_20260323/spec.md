# Specification: Favorites List Screen

## Overview
Implement a dedicated "Favorites" page for users to view and manage their saved property listings. This feature aims to provide a high-end, efficient way for buyers to revisit and organize their preferred properties.

## User Stories
- As a logged-in user, I want to see all properties I've favorited in a single list.
- As a user, I want to remove a property from my favorites list and see it disappear immediately.
- As a user, I want to sort my favorites by "Date Added (Newest)" to see my recent saves first.
- As a user, I want to click "Book Visit" to initiate interest in a property (UI only for this track).
- As a user, I want to see a "Discover More" card if my favorites list is empty, helping me find new properties.

## Functional Requirements
- **Route:** Implement a standalone page at `/favorites` or `/saved-homes`.
- **UI Components (shadcn/ui):** Utilize `Card` (property/discover containers), `Button` (actions/icons), `Badge` (status tags), `Select` (sorting dropdown), `Avatar` (user profile), and `Skeleton` (loading states).
- **Property Grid:** Display favorited properties in a responsive grid (using `PropertyCard` component logic).
- **Favorites State:**
    - Fetch favorites from `lib/mock-data.ts`.
    - Support immediate removal of a property from the UI when the "unfavorite" action is triggered.
- **Sorting:**
    - Provide a "Sort by: Date Added (Newest)" dropdown.
- **Empty State:**
    - If the user has no favorites, display a "Discover More" card with a "Browse Listings" button leading back to the home page or property grid.
- **Booking Flow:**
    - The "Book Visit" / "Schedule Tour" button should be present on each card but act as a UI placeholder (e.g., show a toast or a simple modal stating "Booking feature coming soon").

## Non-Functional Requirements
- **Performance:** Ensure smooth animations for card removal.
- **Accessibility:** Use semantic HTML and appropriate ARIA labels for buttons and grid items.
- **Responsive Design:** Optimize the layout for mobile, tablet, and desktop (max-w-7xl).
- **Design Consistency:** Adhere to the project's minimalist luxury aesthetic (Tailwind nordic/mosque/clearday palette).

## Acceptance Criteria
- [ ] A user can navigate to `/favorites` and see their saved properties.
- [ ] Clicking the "favorite" heart icon on a card removes it from the list immediately.
- [ ] Sorting by "Date Added (Newest)" correctly orders the list.
- [ ] The empty state displays the "Discover More" card correctly.
- [ ] The page matches the design provided in `prd/resourses/favorites_list_screen/code.html`.

## Out of Scope
- Backend persistence for favorites (handled by mock data for now).
- Advanced filtering (e.g., Price Range, Location) - deferred to a future track.
- Fully functional "Book Visit" flow (modal/database entry).
