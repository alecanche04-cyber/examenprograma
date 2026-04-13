# Specification: Property Details Screen

## Overview
Implement a dedicated property details page as a dynamic route (`/properties/[id]`). This screen will display comprehensive information about a specific listing, allowing potential buyers to explore high-quality imagery, core features, and property descriptions.

## User Stories
- As a user, I want to click on a property card to see more details about that specific home.
- As a user, I want to browse a gallery of images for a property.
- As a user, I want to see the key features (square meters, beds, baths, garage) in a clear, formatted way.
- As a user, I want to read a detailed description of the property.
- As a user, I want to see placeholder buttons for actions like "Schedule Visit" and "Contact Agent".

## Functional Requirements
- **Dynamic Route:** Implement the page at `/app/[id]/page.tsx` (accessible at `http://localhost:3000/[id]`).
- **Data Integration:** Fetch property details from `lib/mock-data.ts` using the `id` from the route params.
- **UI Components (shadcn/ui):**
    - `Button`: Actions like "Schedule Visit", "Contact Agent", and navigation icons.
    - `Badge`: Status tags ("Premium", "New").
    - `Avatar`: Agent and user profile images.
    - `Card`: Section containers (Features, About, Amenities, Pricing).
    - `AspectRatio`: Consistent image dimensions for gallery and thumbnails.
    - `Separator`: Section dividers.
    - `Skeleton`: Loading states for images and text content.
- **UI Sections:**
    - **Image Gallery:** Main featured image and a horizontal scrollable list of secondary images.
    - **Header:** Property title, price, and location.
    - **Core Features Grid:** Bedrooms, bathrooms, area (sqm), and parking.
    - **About/Description:** A text area for the property description.
- **Interactivity:**
    - Action buttons ("Schedule Visit", "Contact Agent") should show a placeholder interaction (e.g., a simple alert or toast).
    - Image gallery items should act as placeholders for a future lightbox/modal.

## Non-Functional Requirements
- **Design:** Adhere to the project's minimalist luxury aesthetic (Nordic palette).
- **Responsive Design:** Optimize the layout for mobile, tablet, and desktop (max-w-7xl).
- **Accessibility:** Use semantic HTML and appropriate ARIA labels.

## Acceptance Criteria
- [ ] Navigating to `/properties/1` (or any valid ID) displays the correct property details.
- [ ] The page layout matches the provided design resource (core sections only).
- [ ] All data is correctly populated from `mock-data.ts`.
- [ ] Clicking "Schedule Visit" or "Contact Agent" triggers a placeholder notification.
- [ ] The screen is fully responsive.

## Out of Scope
- Fully functional Photo Gallery Modal.
- Mortgage Calculator logic.
- Real-time map integration.
- Backend integration.
- Full Agent sidebar (simplified version only).
