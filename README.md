# Containerized Multi-Service To-Do Application

A two-tier Node.js (Express) and PostgreSQL REST API containerized with Docker and orchestrated via Docker Compose.

## Architecture

```text
[Client / curl]
       |
       v (Port 3000)
+--------------------+      Custom Bridge Network      +--------------------+
|   todo-app         | <-----------------------------> |   todo-db          |
| (Node.js / Alpine) |         (todo-net:5432)         | (Postgres / Alpine)|
+--------------------+                                 +--------------------+
                                                                 |
                                                                 v
                                                       [Named Volume: pgdata]


# Containerized Multi-Service To-Do API & CI/CD Pipeline

A Node.js and PostgreSQL To-Do REST API packaged with a multi-stage Dockerfile, orchestrated locally with Docker Compose, and automated via a GitHub Actions CI/CD pipeline publishing container images to GitHub Container Registry (GHCR).

## CI/CD Pipeline Workflow

```text
Push / Pull Request to main
        │
        ▼
[Job 1: Run Unit Tests]   ──►  Executes automated API tests (node --test test.js)
        │ (passes)
