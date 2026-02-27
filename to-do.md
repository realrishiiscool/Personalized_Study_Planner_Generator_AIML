# To-Do List: Connecting Frontend to Backend

This document outlines the steps required to connect the React frontend with the Python Flask backend.

## 1. Backend API Development (Flask)

*   [ ] **Install CORS:** Add `Flask-Cors` to the Flask application to allow requests from the frontend.
    ```bash
    pip install Flask-Cors
    ```
*   [ ] **Create API Endpoints:** In `server/server.py`, create API endpoints for each service function in `server/services.py`.

    *   `GET /api/dashboard`: Get dashboard stats.
    *   `GET /api/today-plan`: Get the study plan for the current day.
    *   `GET /api/upcoming-exams`: Get a list of upcoming exams.
    *   `GET /api/subjects`: Get all subjects with their progress.
    *   `GET /api/calendar/<date>`: Get study sessions for a specific date.
    *   `GET /api/progress`: Get progress data for all subjects.
    *   `POST /api/topics/<topic_id>/complete`: Mark a topic as complete.
    *   `POST /api/topics/<topic_id>/missed`: Mark a topic as missed.
    *   `GET /api/settings`: Get user settings.
    *   `POST /api/settings`: Update user settings.

## 2. Frontend API Integration (React)

*   [ ] **Create API Client:** Create a new file, for example `src/lib/api.ts`, to manage all `fetch` requests to the backend. This will centralize API calls.
*   [ ] **Use `react-query` for Data Fetching:** For each page/component that needs data, use `useQuery` from `@tanstack/react-query` to call the corresponding API endpoint via the API client.
    *   `Dashboard.tsx`
    *   `Subjects.tsx`
    *   `CalendarView.tsx`
    *   `ProgressPage.tsx`
    *   `SettingsPage.tsx`
*   [ ] **Implement Mutations:** For actions that modify data (e.g., completing a topic, updating settings), use the `useMutation` hook from `react-query`.
*   [ ] **Remove Dummy Data:** Once the API integration is complete, remove the dummy data files and imports from `src/data/dummy-data.ts`.

## 3. Component Updates

*   [ ] **Dashboard:** Replace `todaysTasks`, `upcomingExams`, etc. with data fetched from the `/api/dashboard` endpoint.
*   [ ] **Subjects:** Fetch subjects from `/api/subjects`. Implement the "Add Subject" and "Toggle Topic" functionality to call the backend.
*   [ ] **Calendar:** Fetch events from `/api/calendar/<date>` when a date is selected.
*   [ ] **Progress:** Fetch progress data from `/api/progress`.
*   [ ] **Settings:** Fetch settings from `/api/settings` and use a mutation to save changes.
