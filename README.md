# AmazeSlides.ai

AmazeSlides.ai is a web application that leverages AI to generate presentations.

## Technology Stack

*   **Frontend:** Next.js, shadcn/ui
*   **Backend:** Python, FastAPI
*   **Database:** MongoDB

## Setup

### Prerequisites

*   Node.js
*   Python
*   MongoDB Atlas account
*   OpenAI API key

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```
2.  Install frontend dependencies:
    ```bash
    cd frontend
    npm install
    cd ..
    ```
3.  Install backend dependencies:
    ```bash
    cd backend
    python -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
    cd ..
    ```

### Configuration

1.  Create a `.env` file in the `frontend` directory and add the following:
    ```
    NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
    ```
2.  Create a `.env` file in the `backend` directory and add the following:
    ```
    MONGO_URI=your-mongo-uri
    OPENAI_API_KEY=your-openai-api-key
    ```

### Running the Application

1.  Start the backend server:
    ```bash
    cd backend
    uvicorn main:app --reload
    ```2.  Start the frontend development server:
    ```bash
    cd frontend
    npm run dev