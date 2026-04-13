# Track Social Login and Registration Specification

## Overview
Implement a unified social login and registration flow for LuxeEstate using Google and GitHub OAuth providers. This track focuses on providing a friction-free entry point for users to discover and interact with property listings.

## Functional Requirements
- **Social Authentication:**
    - Integrate Google OAuth 2.0 for user authentication.
    - Integrate GitHub OAuth for user authentication.
- **Unified Registration Flow:**
    - Social authentication acts as both login and registration (automatic account creation).
- **User Data Mapping:**
    - Retrieve and store the following from provider profiles:
        - Full Name
        - Email Address
        - Avatar/Profile Picture URL
- **Session Management:**
    - Create and maintain a persistent user session upon successful authentication.
- **Post-Authentication Redirect:**
    - Redirect users to the home page (`/`) after successful login/registration.

## Non-Functional Requirements
- **Design Consistency:** UI must match the provided minimalist, high-end design (inter font, rounded-2xl cards, etc.).
- **Security:** Follow OAuth 2.0 best practices and ensure secure session handling.

## Technical Requirements
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **UI Components (shadcn/ui):**
    - `Card`: For the login container.
    - `Button`: For the social authentication actions.
- **Icons:** Lucide React (for GitHub) and custom SVG for Google.

## Acceptance Criteria
- User can successfully log in using a Google account.
- User can successfully log in using a GitHub account.
- A new user account is automatically created on first social login.
- Returning users are recognized and logged into their existing account.
- User profile data (name, email, avatar) is correctly updated/saved.
- User is redirected to `/` after completion.

## Out of Scope
- Manual email/password registration.
- Password reset flows.
- Connecting multiple social providers to a single account (v1).
