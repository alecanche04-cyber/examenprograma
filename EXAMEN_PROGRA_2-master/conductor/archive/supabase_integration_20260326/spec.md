# Specification: Supabase Integration and Property Data Setup

## Overview
Set up the Supabase database infrastructure and property data model for the Luxu Real Estate platform. This includes configuring the connection, defining the schema for properties and categories, setting up initial authentication, and seeding the database with 30 realistic luxury property entries.

## Functional Requirements
1.  **Supabase Connection:**
    -   Establish connection using the "App Framework" method with Next.js.
    -   Use `.env.local` variables for database access and authentication.
    -   Link the Supabase MCP for migration management using `.env.local` settings.
2.  **Schema Definition:**
    -   **`categories` table:** Stores property types (e.g., House, Apartment, Villa, Penthouse).
    -   **`properties` table:**
        -   Fields: `id`, `title`, `description`, `price`, `status` (e.g., Sale/Rent, Exclusive, Premium, New), `bedrooms`, `bathrooms`, `area`, `images` (JSON array, min. 5 URLs), `amenities` (JSON array), `latitude`, `longitude`, `slug` (unique, friendly URL), `category_id` (foreign key), `created_at`, `updated_at`.
3.  **Supabase Auth Setup:**
    -   Configure initial authentication settings in Supabase.
4.  **Seed Data:**
    -   Populate `categories` with standard property types.
    -   Populate `properties` with 30 realistic luxury property entries with high-quality images and full details.
5.  **Navigation Support:**
    -   Ensure each property has a unique `slug` for clean and friendly URL structures.

## Non-Functional Requirements
-   **Security:** Maintain security by using environment variables correctly.
-   **Data Integrity:** Enforce uniqueness for property slugs and valid foreign keys.

## Acceptance Criteria
-   Supabase connection is successfully established and verified.
-   `categories` and `properties` tables are created and correctly related.
-   The database contains 30 realistic, high-quality property entries.
-   Initial Supabase Auth configuration is completed.
-   Property data structure supports geolocations, amenities, and multiple images.

## Out of Scope
-   Building the UI for authentication (this track focuses on setup).
-   Advanced search/filter logic implementation.
-   Property management dashboard (to be handled in separate tracks).
