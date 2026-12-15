# FounderLink

FounderLink helps startup teams collaborate and manage investments. The web app sends API requests through a gateway to a set of Java and Spring Boot services.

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

## Build and deployment

[GitHub Actions](./.github/workflows) builds and publishes container images on pushes to main. [Docker Compose](./docker-compose.yml) defines how the services run together. See the deployment instructions below for environment variables and credentials.

## Deployment configuration

The Spring Config Server reads the separate [FounderLink configuration repository](https://github.com/Sureshcheemala/founderlink-config-ci-cd). Docker Compose supplies database and broker credentials to the config server from the deployment environment. Copy `.env.example` to `.env` and fill in the required values before starting Compose. Keep `.env` outside Git.

Set `DB_USERNAME` and `DB_PASSWORD` to an account with access to the service databases. Set `RABBITMQ_USERNAME` and `RABBITMQ_PASSWORD` to a dedicated broker account. Compose defaults to the broker's guest account when omitted; RabbitMQ normally restricts that account to local connections. Existing MySQL and RabbitMQ volumes retain their accounts when environment values change. Provision or rotate those accounts separately when updating an existing deployment.

The frontend container serves the application and proxies `/api/` to the gateway. Local Vite development can set `VITE_API_URL` to the gateway address. GitHub Actions builds and publishes images on pushes to `main`; its deployment jobs require the Docker Hub and VM secrets listed in the workflows. Both workflows use `DEPLOY_DIRECTORY` as a GitHub Actions variable, defaulting to `$HOME/founderlink` on the VM. Set `VITE_API_URL` as an optional build-time variable. Leave it unset for the bundled Nginx proxy at `/api`. A direct gateway URL must be reachable from the browser and the frontend origin must be included in `GATEWAY_ALLOWED_ORIGINS` on the gateway and config server. The Vite development server proxies `/api` to `http://localhost:8085` by default. Set `VITE_DEV_GATEWAY_URL` to override that target.

Deploy the updated Compose file and environment to the VM before enabling these workflows. The workflows select images by commit SHA through `BACKEND_IMAGE_TAG` and `FRONTEND_IMAGE_TAG`. When running Compose manually, supply the deployed tags to preserve the release. Start the backend before deploying the frontend on a new host. The config server reads the separate configuration repository, so publish its changes before deploying the application and restart the config server to load updated environment variables.

## Overview

FounderLink is a full-stack microservices-based web application that connects startup founders, investors, and collaborators through a centralized platform. The application focuses on secure authentication, scalable service architecture, and efficient management of startup-related activities.

---

## Features

- User Registration and Login
- JWT-based Authentication and Authorization
- Role-based Access Control
- Microservices Architecture
- RESTful APIs
- Service Discovery using Eureka
- API Gateway
- Database Integration
- Responsive Frontend
- Docker Support

---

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

## Project Structure

```
FounderLink
│
├── Backend Services
│   ├── Authentication Service
│   ├── User Service
│   ├── Eureka Server
│   ├── API Gateway
│   └── Other Microservices
│
├── Frontend
│   └── React Application
│
└── Docker Configuration
```

---

## How to Run

### Prerequisites

- Java 17 (or your version)
- Maven
- Node.js
- MySQL
- Docker (Optional)

### Steps

1. Clone the repository.

```
git clone <repository-url>
```

2. Configure the database.

3. Start Eureka Server.

4. Start API Gateway.

5. Run backend microservices.

6. Run the React frontend.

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

## Team Size

(Add your actual team size)

---

## Learning Outcomes

- Developed a scalable microservices application.
- Improved understanding of Spring Boot ecosystem.
- Learned secure authentication using JWT.
- Worked with Docker-based deployment.
- Practiced collaborative development using Git.

---

## Future Improvements

- Cloud deployment
- Improved monitoring and logging
- Performance optimization
- Additional user features

---

## Author

Cheemala Naga Venkata Sai Suresh
