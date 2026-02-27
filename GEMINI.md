# Project Overview

This is a full-stack web application designed as a study planner. The frontend is built with React, TypeScript, and Vite, utilizing the shadcn/ui component library. The backend is a Python Flask server that connects to a MySQL database.

## Frontend (`study-buddy-ui-main/`)

The frontend is a modern React application.

**Key Technologies:**

*   **React:** The core UI library.
*   **Vite:** The build tool and development server.
*   **TypeScript:** For static typing.
*   **Tailwind CSS:** For styling.
*   **shadcn/ui:** A collection of re-usable UI components.
*   **React Router:** For client-side routing.
*   **Vitest:** For unit and integration testing.

**Running the Frontend:**

1.  **Install Dependencies:**
    ```bash
    cd study-buddy-ui-main
    npm install
    ```

2.  **Run the Development Server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:8080`.

**Available Scripts:**

*   `npm run dev`: Starts the development server.
*   `npm run build`: Builds the application for production.
*   `npm run lint`: Lints the codebase using ESLint.
*   `npm test`: Runs the test suite.

## Backend (`server/`)

The backend is a Python Flask application that serves a RESTful API.

**Key Technologies:**

*   **Flask:** A lightweight web framework for Python.
*   **MySQL:** The relational database.

**Running the Backend:**

1.  **Setup the Database:**
    *   Ensure you have a MySQL server running.
    *   Create a database named `study_planner`.
    *   The `server/createdatabase.py` file is intended to contain the database schema creation logic, but it is currently empty. You will need to create the necessary tables manually.
    *   Update the database connection details in `server/database.py` if they are different from the defaults (user: `root`, password: `1234`).

2.  **Install Dependencies:**
    ```bash
    pip install Flask mysql-connector-python
    ```

3.  **Run the Server:**
    ```bash
    python server/server.py
    ```
    The server will be running at `http://127.0.0.1:5000`.

## Development Conventions

*   **Linting:** The frontend uses ESLint for code quality. Run `npm run lint` to check for issues.
*   **Testing:** The frontend uses Vitest for testing. Run `npm test` to execute the tests.
*   **API:** The backend provides a RESTful API. The available endpoints can be found in `server/server.py`.
