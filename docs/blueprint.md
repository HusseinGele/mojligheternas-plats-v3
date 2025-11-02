# **App Name**: DataFlow Architect

## Core Features:

- API Client Abstraction: Reusable API client (apiClient.ts) for handling all API requests. Use the shared fetch wrapper function `apiFetch`.
- Data Fetching Modules: Modular API modules (news.ts, events.ts, etc.) each exposing functions for fetching specific data. Export functions using apiFetch to the specific APIs: /api/news, /api/events, /api/projects, /api/partners and /api/media
- Dynamic Route Handling: Implement React Router for dynamic page navigation and URL management through AppRouter.tsx. Implement url paths definition through /routes/paths.ts.
- News Management: Display a paginated list of news articles using `NewsListPage.tsx`. Users should be able to see more details by clicking on an item from the list, showing more content in `NewsDetailPage.tsx`.
- Event Management: Display events fetched and rendered in a visually appealing way with `EventsListPage.tsx`. Each Event may have its dedicated page that is shown using `EventDetailPage.tsx`.
- Project Showcase: List ongoing or past projects to `ProjectsListPage.tsx`. Users should be able to see project-specific details by clicking on an item from the list and navigating to `ProjectDetailPage.tsx`.
- Partner Visibility: Show a list of the project partners to `PartnersPage.tsx`

## Style Guidelines:

- Primary color: Deep blue (#2E3192) to evoke trust and stability, aligning with data architecture and reliable systems.
- Background color: Very light blue (#F0F2F5), desaturated, to ensure a clean, professional look with good readability.
- Accent color: Soft violet (#8E44AD) to complement the primary blue and add a touch of modern sophistication.
- Body and headline font: 'Inter', a sans-serif font, for a clean, modern, and readable user interface.
- Code Font: Use 'Source Code Pro' for displaying code snippets within the application.
- Use a set of consistent, professional icons from a library like FontAwesome or Material Icons.
- Maintain a consistent grid-based layout across all pages for structure and ease of navigation.
- Subtle transitions and animations to enhance user experience when loading data or navigating between pages.