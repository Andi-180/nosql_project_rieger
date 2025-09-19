# NoSQL - Week 7 - Project 1

This project is a solution for the "Project 1" assignment in the Week 7 NoSQL course. It consists of a React frontend and a Node.js/Express backend that fetches and displays a list of burgers from a document database hosted on Astra DataStax.

## Tech Stack

*   **Frontend:** React
*   **Backend:** Node.js, Express
*   **Database:** Astra DataStax (NoSQL Document DB)
*   **API Client:** Axios

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js and npm must be installed on your machine.

### Installation

1.  Clone the repository.
2.  Install the NPM packages from the root directory:
    ```sh
    npm install
    ```

### Environment Variables

This project requires environment variables to connect to the Astra DataStax database. Create a file named `.env` in the root directory of the project and add the following variables:

```
DATA_URL="YOUR_ASTRA_DB_DATA_URL"
ASTRA_TOKEN="YOUR_ASTRA_DB_APPLICATION_TOKEN"
```

**Note:** For security reasons, my personal `.env` file containing these credentials is not committed to this public repository.

### Running the Application

You need to run the backend and frontend servers simultaneously in two separate terminal windows.

1.  **Start the Backend Server:**
    ```sh
    npm run start:be
    ```
    The backend will be running on `http://localhost:8000`.

2.  **Start the Frontend Server:**
    ```sh
    npm run start:fe
    ```
    The frontend will open automatically in your browser at `http://localhost:3000`.

## Project Status

The application is fully functional on my local machine. The frontend successfully fetches the burger data from the backend and displays it.

I am attaching a screenshot below to demonstrate the working application (of course only on localhost).

![working_application](public/project.png)