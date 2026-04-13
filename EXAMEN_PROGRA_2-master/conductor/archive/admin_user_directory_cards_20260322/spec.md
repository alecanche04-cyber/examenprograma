# Track Specification: Implement Admin User Directory Cards

## Overview
Implement a high-end, responsive user directory for the Luxu Real Estate admin dashboard. This feature will provide system administrators with a visual overview of all platform users, their roles, status, and key performance metrics, following the project's minimalist luxury aesthetic.

## UI Components (Shadcn UI)
The following `shadcn/ui` components will be used to ensure consistency and a high-end feel:
- **Card**: For the individual user rows/cards, providing a clean container for user information.
- **Avatar**: For displaying user profile pictures with status indicators.
- **Badge**: For user roles (e.g., "Senior Broker", "Administrator") and unique IDs.
- **Tabs**: For filtering the directory by user roles (All Users, Agents, Brokers, Admins).
- **Button**: For the "Add User" and "Change Role" actions.
- **Input**: For the user search bar.
- **DropdownMenu**: For the "Change Role" action, including icons for each role and the "Suspend User" action.
- **Pagination**: For navigating through the user list.
- **Table**: Potentially used for the header row ("USER DETAILS", "ROLE & STATUS", "PERFORMANCE", "ACTIONS") to maintain alignment.

## Functional Requirements
1. **User Directory Layout:**
   - Implement a responsive list of user cards/rows.
   - Include a header row for alignment: User Details, Role & Status, Performance, and Actions.
   - The layout must adapt from mobile (stacked cards) to desktop (aligned rows).
2. **User Card Details:**
   - **User Details**: Display Avatar (with status dot), Full Name, Email, and ID Badge.
   - **Role & Status**: Display Role Badge and Status (text + icon).
   - **Performance**: Show 'Properties' count and 'Sales (YTD)' value.
   - **Actions**: "Change Role" button that triggers a dropdown menu.
3. **Role Management:**
   - Implement a "Change Role" dropdown with icons for each option:
     - Administrator (Shield icon)
     - Broker (Briefcase icon)
     - Agent (User icon)
     - Viewer (Eye icon)
     - Suspend User (Ban icon, styled with destructive intent).
4. **Filtering and Navigation:**
   - **Role Tabs**: Top-level tabs for filtering (All Users, Agents, Brokers, Admins).
   - **Search Bar**: Input field with a search icon for finding users by name or email.
   - **Pagination**: Functional pagination at the bottom showing current page and total page count.

## Non-Functional Requirements
- **Design Aesthetic:** Adhere strictly to the "Minimalist Luxury" principles (generous white space, elegant typography).
- **Brand Colors:** Use the project's palette:
  - Primary (Mosque): `#006655`
  - Background (Clear Day): `#EEF6F6`
  - Text (Nordic): `#19322F`
  - Secondary/Status: Nordic for Role Badges, Mosque for Administrator Role.
- **Component Reusability:** Build using the existing Tech Stack (React, Tailwind CSS v4, Next.js). Utilize `shadcn/ui` components.

## Acceptance Criteria
- [ ] The user directory renders a grid of cards as per the design in `code.html`.
- [ ] Each card correctly displays name, avatar, role, status, and performance metrics.
- [ ] Clicking "Change Role" opens a dropdown with the specified role options.
- [ ] Selecting a role from the tabs correctly filters the displayed user list.
- [ ] Pagination controls allow navigating through different pages of users.
- [ ] The directory is fully responsive across mobile and desktop viewports.

## Out of Scope
- Backend API integration (use mock data for users and role updates).
- "Add User" and "Search" functionality (reserved for a future track).
- Real-time notifications or chat features from the directory.
