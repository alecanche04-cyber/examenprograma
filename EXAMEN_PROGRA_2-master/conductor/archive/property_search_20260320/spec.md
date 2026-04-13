# Track property_search_20260320 Specification

## Goal
Implement a high-end property discovery and search experience for Luxu Real Estate, including the Home Discover screen and the Search Filters modal.

## Visual Style: Minimalist Luxury
- **Colors:**
  - Mosque: `#006655` (Primary brand color)
  - Nordic Dark: `#19322F` (Deep text color)
  - Nordic Muted: `#5C706D` (Subtle text/borders)
  - Clear Day: `#EEF6F6` (Light background)
  - Dark Mode: `#0F231F` (Background)
- **Typography:** Inter (Standard Next.js font)
- **Design System:** Lucide React icons, Tailwind CSS 4, soft shadows, rounded corners.

## Components

### 1. Navigation (`Navbar.tsx`)
- **Sticky Top:** Stays at the top of the viewport.
- **Logo:** "LuxeEstate" with an apartment icon.
- **Links:** Buy (active), Rent, Sell, Saved Homes.
- **Actions:** Search, Notifications (with badge), User Profile.

### 2. Hero Section (`Hero.tsx`)
- **Title:** "Find your sanctuary" with an elegant, minimalist layout.
- **Search Bar:** Integrated into the hero, with city/neighborhood input and a "Search" button.
- **Property Type Chips:** House, Apartment, Villa, Penthouse.
- **Filters Button:** Opens the filters modal.

### 3. Filters Modal (`FiltersModal.tsx`)
- **Location:** Search by city, neighborhood, or address.
- **Price Range:** Range slider and min/max inputs ($1.2M - $4.5M).
- **Property Type:** Select dropdown (House, Apartment, Condo, Townhouse).
- **Rooms:** Counter controls for Bedrooms (3+) and Bathrooms (2+).
- **Amenities:** Checkbox chips (Swimming Pool, Gym, Parking, AC, Wifi, Patio).
- **Actions:** Clear all filters, "Show 124 Homes".

### 4. Featured Collections (`FeaturedCollections.tsx`)
- **Grid:** Two large cards for exclusive properties.
- **Card Content:** High-res image, "Exclusive" tag, favorite heart icon, price, title, location, bed/bath/size.

### 5. Property Grid (`PropertyGrid.tsx`)
- **Title:** "New in Market" with "View all" link.
- **Grid:** Four cards for recent listings.
- **Card Content:** Property image, price, title, location, badges (FOR SALE, FOR RENT), bed/bath/size.

## Technical Requirements
- **Next.js App Router:** Components in `app/` or `components/`.
- **React 19:** Use latest hooks and features.
- **Tailwind CSS 4:** Utility-first styling.
- **shadcn/ui:** Component library for accessible and styled UI primitives.
  - Required components: `card`, `input`, `select`, `textarea`, `button`, `checkbox`, `avatar`, `badge`, `breadcrumb`, `label`.
- **Lucide React:** Modern icons.
- **TDD:** Unit tests for all components.
- **Mobile First:** Responsive layout for all screens.
