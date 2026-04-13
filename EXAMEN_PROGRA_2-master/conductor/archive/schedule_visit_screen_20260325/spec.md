# Specification: Schedule a Viewing Screen

## Overview
Implement a dedicated screen for users to schedule a physical tour of a property. This feature will include a summary of the selected property, agent information, a date picker, time slot selection, and an optional message field. The screen will follow the project's minimalist luxury aesthetic and use standard `shadcn/ui` components.

## User Stories
- As a potential buyer, I want to select a date and time to visit a property.
- As a user, I want to see a summary of the property I am interested in while scheduling.
- As a user, I want to provide a message to the agent with specific questions or requests.
- As a user, I want to receive a confirmation message once the visit is scheduled.

## Functional Requirements
- **Route:** Implement as a dynamic route at `/properties/[id]/schedule`.
- **UI Components (shadcn/ui):**
    - `Card`: Main container and property summary section.
    - `Button`: Main actions, time slot selection, and navigation.
    - `Calendar`: Interactive date selection.
    - `Avatar`: Agent profile picture.
    - `Badge`: Property status (e.g., "FOR SALE").
    - `Separator`: Section dividers.
    - `Textarea`: Optional message field.
    - `Label`: Section headers and form labels.
    - `AspectRatio`: Consistent image dimensions for the property preview.
    - `Toast`: Confirmation feedback.
- **Layout:** 
    - Desktop: A two-column split layout. Left side shows the property summary card and agent info. Right side contains the scheduling form (Calendar, Time Slots, Message).
    - Mobile: Single column stacked layout.
- **Property Summary:** Display a card with property image, title, location, price, beds, baths, and area.
- **Agent Info:** Display "Hosted by" with agent's avatar, name, and a chat icon placeholder.
- **Date Selection:** Use the `shadcn/ui` Calendar component.
- **Time Selection:** A grid of buttons representing available time slots.
- **Validation:**
    - Mandatory: Date and Time selection.
    - Optional: Message for the agent.
    - Integration: Use `React Hook Form` and `Zod`.
- **Confirmation:** On submission, show a success toast.

## Non-Functional Requirements
- **Design:** Consistent with the "Minimalist Luxury" design system (Nordic palette).
- **Responsive:** Fluid layout optimized for mobile and desktop viewports.
- **Accessibility:** Ensure all interactive elements are keyboard accessible and have proper labels.

## Acceptance Criteria
- [ ] Users can navigate to the "Schedule a Viewing" screen from a property details page.
- [ ] All property details (from `mock-data.ts`) are correctly displayed in the summary.
- [ ] Users cannot confirm a visit without selecting both a date and a time.
- [ ] A success message is displayed upon successful form submission.
- [ ] The "Cancel" button returns the user to the property details page.

## Out of Scope
- Backend API integration.
- Real-time calendar availability (use static mock time slots).
- Multi-agent selection (hardcoded to Sarah Jenkins or the assigned agent in mock data).
- Persistent visit history.
