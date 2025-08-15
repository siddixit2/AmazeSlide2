# Project Blueprint: AmazeSlides.ai

This document outlines the comprehensive plan for developing AmazeSlides.ai, a web application that leverages AI to generate presentations. It serves as a guide for a solo developer or an AI coding agent to build the application from the ground up.

## Phase 1: High-Level Architectural Decisions

### 1.1. Architecture Pattern Selection

**Decision:** Modular Monolith

**Rationale:** For a solo developer project, a modular monolith offers the best balance of development speed and operational simplicity. This approach allows for a clean separation of concerns within a single codebase, making it easy to manage and deploy without the overhead of a microservices architecture.

### 1.2. Technology Stack Selection

The technology stack is chosen based on modern best practices, developer productivity, and performance. All versions are the latest stable releases as of the time of this blueprint's creation.

*   **Frontend Framework & UI:**
    *   **Framework:** Next.js
    *   **Version:** ~15.4
    *   **Rationale:** Next.js provides a powerful and flexible framework for building modern React applications. The App Router will be used for its improved data fetching and layout capabilities.
    *   **UI Components:** shadcn/ui
    *   **Version:** ~2.10.0
    *   **Rationale:** shadcn/ui offers a set of accessible and unstyled components that can be easily customized, allowing for rapid UI development that aligns perfectly with the project's visual identity.

*   **Backend Runtime & Framework:**
    *   **Runtime:** Python
    *   **Version:** ~3.13
    *   **Rationale:** Python's readability, extensive libraries, and strong community support make it a solid foundation for the backend.
    *   **Framework:** FastAPI
    *   **Version:** ~0.116.1
    *   **Rationale:** FastAPI is a high-performance web framework for Python that is easy to learn and use. Its automatic interactive documentation and Pydantic-based data validation will significantly speed up development.

*   **Primary Database:**
    *   **Database:** MongoDB Atlas (Free Tier)
    *   **Rationale:** A NoSQL document database like MongoDB provides the flexibility needed for agile development where data models can evolve. The free tier of MongoDB Atlas is sufficient for development and early-stage production.

### 1.3. Core Infrastructure & Services (Local Development Focus)

*   **Local Development:** The project will be run using simple command-line instructions (`npm run dev` for frontend, `uvicorn main:app --reload` for backend).
*   **File Storage:** A local file system will be used for file uploads, with a designated, git-ignored directory (`./uploads`) at the root of the backend project.
*   **Authentication:** A library-based approach with JWTs (JSON Web Tokens) will be used for securing APIs.
*   **External Services:**
    *   OpenAI: For AI-powered slide generation.

### 1.4. Integration and API Strategy

*   **API Style:** REST
*   **Standard Formats:** All APIs will be versioned from the start (e.g., `/api/v1/...`) and will use a standard JSON structure for success and error responses.

## Phase 2: Detailed Module Architecture

### 2.1. Module Identification

*   **`UserModule`:** Manages user authentication, profiles, and authorization.
*   **`PresentationModule`:** Handles the creation, retrieval, updating, and deletion of presentations.
*   **`GenerationModule`:** Integrates with the OpenAI API to generate presentation content.
*   **`DataAccessModule`:** Provides a generic interface for interacting with the MongoDB database.
*   **`SharedModule`:** Contains shared utilities, UI components, and type definitions.

### 2.2. Module Responsibilities and Contracts

| Module | Responsibilities | Interface Contract |
| :--- | :--- | :--- |
| **`UserModule`** | User registration, login, password hashing, JWT generation and validation. | `register()`, `login()`, `get_current_user()` |
| **`PresentationModule`**| Create, read, update, and delete presentations and slides. | `create_presentation()`, `get_presentation()`, `update_presentation()`, `delete_presentation()` |
| **`GenerationModule`**| Generate slide content based on user prompts. | `generate_slides()` |
| **`DataAccessModule`**| All database operations. | `create()`, `read()`, `update()`, `delete()` |
| **`SharedModule`** | Shared UI components, utility functions, and type definitions. | N/A |

### 2.3. Key Module Design

*   **Folder Structure:**
    *   `frontend/`: Next.js application
        *   `app/`: App Router pages and layouts
        *   `components/`: Shared UI components
        *   `lib/`: Utility functions and types
    *   `backend/`: FastAPI application
        *   `app/`: Core application logic
            *   `api/`: API endpoints
            *   `models/`: Pydantic models
            *   `services/`: Business logic
        *   `main.py`: Application entry point
*   **Key Patterns:**
    *   **Repository Pattern:** The `DataAccessModule` will implement the repository pattern to decouple the business logic from the data access layer.

## Phase 3: Tactical Sprint-by-Sprint Plan

### Sprint S0: Project Foundation & Setup

*   **Goal:** To establish a fully configured, runnable project skeleton on the local machine.
*   **Tasks:**
    1.  **Developer Onboarding & Repository Setup:**
        *   Ask the developer for the URL of their new, empty GitHub repository.
    2.  **Collect Secrets & Configuration:**
        *   Ask the user to provide the connection string for their MongoDB Atlas free-tier cluster.
        *   Ask the user for their OpenAI API key.
        *   Ask the user for the primary and secondary color hex codes for the UI theme.
    3.  **Project Scaffolding:**
        *   Create a monorepo structure with `frontend` and `backend` directories.
        *   Initialize a Git repository.
        *   Create a comprehensive `.gitignore` file.
    4.  **Backend Setup (Python/FastAPI):**
        *   Set up a Python virtual environment.
        *   Install FastAPI, Uvicorn, Pydantic, python-dotenv, and other core dependencies.
        *   Create a basic file structure: `main.py`, `requirements.txt`.
        *   Create `backend/.env.example` and `backend/.env`.
    5.  **Frontend Setup (Next.js & shadcn/ui):**
        *   Scaffold the frontend application using `create-next-app`.
        *   Initialize shadcn/ui.
        *   Configure `tailwind.config.js` with the primary and secondary colors.
        *   Create `frontend/.env.example` and `frontend/.env`.
    6.  **Documentation:**
        *   Create a `README.md` file with project context, technology stack, and setup instructions.
    7.  **"Hello World" Verification:**
        *   Backend: Create a `/api/v1/health` endpoint that returns `{"status": "ok"}` and verifies the database connection.
        *   Frontend: Create a basic page that fetches data from the backend's `/api/v1/health` endpoint and displays the status.
    8.  **Final Commit:**
        *   Stage all created files, commit, and push to the main branch.

### Sprint S1: User Authentication & Profiles

*   **Goal:** To implement a complete, secure user registration and login system using JWTs.
*   **Tasks:**
    1.  **Database Model:** Define a Pydantic model for the `User` collection.
    2.  **Backend: Registration Logic:** Implement the `POST /api/v1/auth/register` endpoint.
    3.  **Backend: Login Logic:** Implement the `POST /api/v1/auth/login` endpoint.
    4.  **Backend: Protected Route:** Create a protected endpoint `GET /api/v1/users/me`.
    5.  **Frontend: UI Pages:** Build the UI for login, register, and profile pages.
    6.  **Frontend: State & API Integration:** Implement client-side forms, state management, and protected routes.
    7.  **Final Commit:** Commit and push all changes.

### Sprint S2: Presentation Creation and Management

*   **Goal:** To allow users to create, view, and delete presentations.
*   **Tasks:**
    1.  **Database Model:** Define Pydantic models for `Presentation` and `Slide` collections.
    2.  **Backend: CRUD Operations:** Implement CRUD endpoints for presentations.
    3.  **Frontend: UI Pages:** Build a dashboard to display a user's presentations and a page to view a single presentation.
    4.  **Frontend: API Integration:** Integrate the frontend with the backend presentation endpoints.
    5.  **Final Commit:** Commit and push all changes.

### Sprint S3: Slide Generation with AI

*   **Goal:** To integrate with the OpenAI API to generate slide content based on user prompts.
*   **Tasks:**
    1.  **Backend: AI Integration:** Implement a service to interact with the OpenAI API.
    2.  **Backend: Generation Endpoint:** Create an endpoint to generate slides for a presentation.
    3.  **Frontend: UI:** Add a UI element to the presentation view to trigger slide generation.
    4.  **Frontend: API Integration:** Integrate the frontend with the slide generation endpoint.
    5.  **Final Commit:** Commit and push all changes.

### Sprint S4: Presentation Editor

*   **Goal:** To build a slide editor interface that allows users to reorder and edit the generated slides.
*   **Tasks:**
    1.  **Frontend: Editor UI:** Build a drag-and-drop interface for reordering slides and a form for editing slide content.
    2.  **Frontend: API Integration:** Integrate the editor with the backend to save changes.
    3.  **Final Commit:** Commit and push all changes.

### Sprint S5: Presentation Theming

*   **Goal:** To allow users to apply different themes to their presentations.
*   **Tasks:**
    1.  **Frontend: Theme Selector:** Create a UI for selecting a theme.
    2.  **Frontend: Theming Logic:** Implement the logic to apply different color schemes and font styles to the presentation.
    3.  **Final Commit:** Commit and push all changes.

## Phase 4: Testing

*   **Goal:** To ensure the application is working as expected and is free of bugs.
*   **Tasks:**
    1.  **Test Plan Creation:** Create a comprehensive test plan that covers all user stories and features.
    2.  **Manual Testing:** Execute the test plan and document any issues found.
    3.  **Bug Fixing:** Address any issues found during testing.
    4.  **Final Verification:** Re-run the test plan to ensure all issues have been resolved.