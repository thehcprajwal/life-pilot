# Backend API

This is the backend API for the application.

## Prerequisites

- Node.js
- Yarn
- Docker
- Docker Compose

## Getting Started

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd backend-api
    ```

2.  **Install dependencies:**

    ```bash
    yarn install
    ```

3.  **Set up environment variables:**

    Create a `.env` file in the root directory and add the following variables:

    ```
    POSTGRES_HOST=localhost
    POSTGRES_PORT=5432
    POSTGRES_USER=user
    POSTGRES_PASSWORD=password
    POSTGRES_DB=mydatabase
    ```

4.  **Start the PostgreSQL container:**

    ```bash
    docker-compose up -d
    ```

5.  **Run database migrations:**

    (Assuming you have a migration script)
    ```bash
    yarn typeorm migration:run
    ```

6.  **Start the server:**

    ```bash
    yarn start
    ```

The server will be running on `http://localhost:3000`.

## Docker

A `docker-compose.yml` file is provided to run a PostgreSQL container.

-   To start the container: `docker-compose up -d`
-   To stop the container: `docker-compose down`
-   To view logs: `docker-compose logs -f`
