# Plan: Complete Contact Option and User Profile Configuration

## Objective
1.  **Contact Option:** Implement a functional "Contact Agent" form that saves inquiries to a new `contacts` table in Supabase.
2.  **User Profile Configuration:** Enhance the "Preferences & Settings" tab to allow users to update their full name and location in the `profiles` table.

## Key Files & Context
- `lib/supabase/client.ts`: Supabase client for data operations.
- `lib/user.ts`: Client-side functions for profile updates and contact submissions.
- `components/PropertyActions.tsx`: Entry point for the "Contact Agent" feature.
- `components/AccountPreferences.tsx`: Form for managing user settings.
- `app/(public)/[slug]/page.tsx`: Property details page to pass `propertyId` to actions.
- `supabase/migrations/`: New migration for the `contacts` table.

## Implementation Steps

### Phase 1: Database Setup
1. Create a new migration file `supabase/migrations/20260413050000_create_contacts_table.sql` with the following:
    - Table `contacts` (id, user_id (FK, optional), property_id (FK), full_name, email, phone, message, created_at).
    - Enable RLS.
    - Policies: Allow anyone (or authenticated users) to insert; allow users to view their own inquiries if `user_id` matches.

### Phase 2: Logic Layer
1. Update `lib/user.ts`:
    - Add `updateUserProfile(userId, data: { full_name?: string; location?: string; avatar_url?: string })`.
    - Add `submitContactRequest(data: { property_id: string; full_name: string; email: string; phone: string; message: string; user_id?: string })`.

### Phase 3: Contact Agent Feature
1. Create `components/ContactAgentModal.tsx`:
    - Use shadcn `Dialog`.
    - Implement a form with `react-hook-form` and `zod`.
    - Fields: Full Name, Email, Phone, Message.
    - Handle loading and success/error states.
2. Update `components/PropertyActions.tsx`:
    - Add `propertyId` to props.
    - Import and use `ContactAgentModal`.
    - Replace the placeholder `alert` with logic to open the modal.
3. Update `app/(public)/[slug]/page.tsx` to pass the `id` from `propertyData` to `PropertyActions`.

### Phase 4: User Profile Configuration
1. Update `components/AccountPreferences.tsx`:
    - Add input fields for `Full Name` and `Location`.
    - Use `react-hook-form` and `zod` for validation.
    - Implement a "Save Changes" button that calls `updateUserProfile`.
    - Show success toast/message after update.
2. Update `app/(public)/profile/page.tsx`:
    - Pass the full `profile` object to `AccountPreferences` to initialize the form.

### Phase 5: Verification & Testing
1. Verify database migration by checking the `contacts` table in Supabase (if possible) or via test queries.
2. Manually test the "Contact Agent" form on a property page.
3. Manually test updating profile info in the user profile page.
4. Run existing tests to ensure no regressions.

## Migration & Rollback
- Rollback Phase 1 by dropping the `contacts` table.
- Rollback code changes using git revert.
