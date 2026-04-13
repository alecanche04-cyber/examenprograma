# Specification: User Profile Screen Implementation

## Overview
Implement the User Profile screen for Luxu Real Estate based on the provided design mockup (`prd/resources/user_profile_screen`). This screen provides a centralized hub for users to view their profile, manage saved properties, and adjust account preferences.

## Functional Requirements
1.  **User Header & Stats:**
    -   Display the authenticated user's full name, avatar, and location/join date (if available or mock fallback).
    -   Display summary statistics: number of saved properties.
2.  **Saved Properties List:**
    -   Fetch and display a list of properties the user has favorited/saved from the Supabase database.
    -   Render properties as responsive cards showing the image, title, price, location, and key specs (beds, baths, area).
3.  **Account Preferences:**
    -   Display the user's primary email address (read-only in this phase).
    -   Display a toggle for "New Property Alerts" (can be mock state for this phase).
4.  **Data Source Integration:**
    -   Integrate directly with Supabase to fetch real user session data and the list of favorited properties.

## Non-Functional Requirements
-   **Design Consistency:** Adhere strictly to the provided HTML/CSS design mockup, utilizing Tailwind CSS and the established minimalist luxury theme.
-   **Responsiveness:** Ensure the profile layout adapts seamlessly across mobile, tablet, and desktop views.
-   **Authentication:** The screen must be protected and only accessible to authenticated users. Unauthenticated users should be redirected to the login page.

## Technical Requirements
-   **Framework:** Next.js (App Router)
-   **Styling:** Tailwind CSS
-   **UI Components (shadcn/ui):**
    -   `Avatar`: Profile pictures.
    -   `Button`: All interactive actions.
    -   `Card`: Property listings and section containers.
    -   `Tabs`: Profile navigation.
    -   `Switch`: Notification toggles.
    -   `Input`: Email display field.
    -   `Separator`: Visual dividers in stats.
    -   `Label`: Form field labels.
-   **Icons:** Lucide React and Material Icons (as per mockup).

## Acceptance Criteria
-   Authenticated user can access their profile page.
-   User's name, avatar, and email are accurately populated from their Supabase session.
-   The "Saved Properties" section correctly displays the user's favorited properties fetched from the database.
-   The UI matches the provided high-fidelity mockup.
-   The profile is read-only (no editing capabilities implemented in this phase).

## Out of Scope
-   "Upcoming Visits" section implementation (deferred to a later track).
-   Profile editing functionality (name, avatar, email).
-   Functional "New Property Alerts" notification backend.