# FounderLink

[![backend CI/CD](https://github.com/Sureshcheemala/founderlink-ci-cd/actions/workflows/backend.yml/badge.svg?branch=main)](https://github.com/Sureshcheemala/founderlink-ci-cd/actions/workflows/backend.yml) [![frontend CI/CD](https://github.com/Sureshcheemala/founderlink-ci-cd/actions/workflows/frontend.yml/badge.svg?branch=main)](https://github.com/Sureshcheemala/founderlink-ci-cd/actions/workflows/frontend.yml)

FounderLink helps startup teams collaborate and manage investments. The web app sends API requests through a gateway to a set of Java and Spring Boot services.

## How a request moves through FounderLink

```mermaid
flowchart LR
    A[React client] --> B[Spring Cloud Gateway]
    B --> C[Auth and users]
    B --> D[Startups and teams]
    B --> E[Investments]
    D --> F[(RabbitMQ)]
    E --> F
    F --> G[Notifications]
```

The diagram groups the six business services by responsibility. The gateway routes API calls, Eureka provides service discovery, and RabbitMQ carries events to notification consumers.

| Workflow | What to look for |
| --- | --- |
| Investment request | An investor submits a request. The startup reviews it, and the investment service tracks decisions and totals. |
| Team membership | A founder can invite a user, or a user can request to join. Each path supports acceptance and rejection. |
| Access control | Spring Security checks JWTs and role permissions for founders, investors, co-founders and administrators. |

## Where to start

| Area | Directory | Responsibility |
| --- | --- | --- |
| Web app | [Frontend](./founderlink-frontend) | Serves the interface and forwards API requests to the gateway. |
| Request routing | [API gateway](./founderlink-api-gateway) | Routes requests to backend services. |
| Accounts | [Auth](./founderlink-auth-service) and [users](./founderlink-user-service) | Handle sign-in and user records. |
| Collaboration | [Startups](./founderlink-startup-service) and [teams](./founderlink-team-service) | Manage startup and team information. |
| Investments | [Investment service](./founderlink-investment-service) | Handles investment operations. |
| Notifications | [Notification service](./founderlink-notification-service) | Handles notifications. |
| Infrastructure | [Registry](./founderlink-service-registry) and [config server](./founderlink-config-server) | Provide service discovery and central configuration. |

## API reference

The six controllers define **41 application endpoints**. The count excludes three test routes. Paths below are relative to each controller prefix, before any gateway prefix. A dash means the controller root. Braces mark path variables.

| Controller prefix | GET | POST | PUT | DELETE |
| --- | --- | --- | --- | --- |
| `/auth` (4) | | /register, /login, /refresh | /admin/users/{id}/block | |
| `/users` (5) | /profile, /{id}, /all, /search | /profile | | |
| `/startups` (10) | —, /my, /{id}, /followed | —, /{id}/follow | /{id}, /approve/{id}, /reject/{id} | /{id} |
| `/investments` (11) | /me, /requests, /requests/pending, /startup/{startupId}, /startup/{startupId}/total | —, /request | /{id}/accept-request, /{id}/reject-request, /{id}/approve, /{id}/reject | |
| `/teams` (9) | /requests/{startupId}, /startup/{startupId}, /requests/me | /invite, /join | /invite/{id}/accept, /invite/{id}/reject, /request/{id}/accept, /request/{id}/reject | |
| `/notifications` (2) | — | | /read/{id} | |

## Prepare a local checkout

```sh
git clone https://github.com/Sureshcheemala/founderlink-ci-cd.git
cd founderlink-ci-cd
cp .env.example .env
```

Fill in the environment variables described below. With Docker Compose installed, run `docker compose config --quiet` to validate the file before starting services. This check does not test connectivity or credentials.

## Build and deployment

```mermaid
flowchart LR
    A[Push to main] --> B{Changed paths}
    B -->|Frontend| C[Frontend workflow]
    B -->|Other files| D[Backend workflow]
    C --> E[Docker Hub]
    D --> E
    E --> F[Azure VM with Docker Compose]
```

[GitHub Actions](./.github/workflows) builds and publishes container images on pushes to main. [Docker Compose](./docker-compose.yml) defines how the services run together. See the deployment instructions below for environment variables and credentials.

## Deployment configuration

The Spring Config Server reads the separate [FounderLink configuration repository](https://github.com/Sureshcheemala/founderlink-config-ci-cd). Docker Compose supplies database and broker credentials to the config server from the deployment environment. Copy `.env.example` to `.env` and fill in the required values before starting Compose. Keep `.env` outside Git.

Set `DB_USERNAME` and `DB_PASSWORD` to an account with access to the service databases. Set `RABBITMQ_USERNAME` and `RABBITMQ_PASSWORD` to a dedicated broker account. Compose defaults to the broker's guest account when omitted; RabbitMQ normally restricts that account to local connections. Existing MySQL and RabbitMQ volumes retain their accounts when environment values change. Provision or rotate those accounts separately when updating an existing deployment.

The frontend container serves the application and proxies `/api/` to the gateway. Local Vite development can set `VITE_API_URL` to the gateway address. GitHub Actions builds and publishes images on pushes to `main`; its deployment jobs require the Docker Hub and VM secrets listed in the workflows. Both workflows use `DEPLOY_DIRECTORY` as a GitHub Actions variable, defaulting to `$HOME/founderlink` on the VM. Set `VITE_API_URL` as an optional build-time variable. Leave it unset for the bundled Nginx proxy at `/api`. A direct gateway URL must be reachable from the browser and the frontend origin must be included in `GATEWAY_ALLOWED_ORIGINS` on the gateway and config server. The Vite development server proxies `/api` to `http://localhost:8085` by default. Set `VITE_DEV_GATEWAY_URL` to override that target.

Deploy the updated Compose file and environment to the VM before enabling these workflows. The workflows select images by commit SHA through `BACKEND_IMAGE_TAG` and `FRONTEND_IMAGE_TAG`. When running Compose manually, supply the deployed tags to preserve the release. Start the backend before deploying the frontend on a new host. The config server reads the separate configuration repository, so publish its changes before deploying the application and restart the config server to load updated environment variables.

## Tech Stack

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT Authentication
- Eureka Server
- Spring Cloud Gateway
- Maven

### Frontend
- React
- JavaScript
- HTML
- CSS

### Database
- MySQL

### DevOps
- Docker
- Docker Compose

### Version Control
- Git
- GitHub

---

## My Contributions

- Developed backend services using Spring Boot.
- Implemented REST APIs.
- Implemented JWT Authentication.
- Worked with Spring Security.
- Integrated MySQL using Spring Data JPA.
- Participated in frontend development using React.
- Dockerized the application.
- Used Git for version control.

---

## Author

Cheemala Naga Venkata Sai Suresh
