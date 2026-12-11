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
