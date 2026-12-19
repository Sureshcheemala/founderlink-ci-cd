# FounderLink

[**Launch interactive demo**](https://sureshcheemala.github.io/founderlink/) · [Trace a team invitation](https://sureshcheemala.github.io/founderlink.html) · [Builds and tests](https://github.com/Sureshcheemala/founderlink-ci-cd/actions)

Explore startups, simulate an investment and join a team from three different roles. The React demo uses fictional data in memory. It sends no invitations, processes no payments and requires no account. Refresh to reset.

## Running the demo

From `founderlink-frontend`, run `npm ci` with Node 22, then `npm run demo`. Use `npm run build:demo` to generate `demo/dist`. Publish only that directory's contents to the portfolio's `founderlink/` folder on GitHub Pages. The production app has a separate entry point.

## Continuous integration and manual releases

Pushes to main and pull requests targeting main run the relevant tests and builds. To publish images and deploy to a configured VM, select the backend or frontend workflow in Actions, click **Run workflow**, select **main** and check **Deploy to the production VM**. Leaving it unchecked runs checks only. Run the backend first on a fresh host.

## Deployment configuration

The Spring Config Server reads the separate [FounderLink configuration repository](https://github.com/Sureshcheemala/founderlink-config-ci-cd). Docker Compose supplies database and broker credentials to the config server from the deployment environment. Copy `.env.example` to `.env` and fill in the required values before starting Compose. Keep `.env` outside Git.

Set `DB_USERNAME` and `DB_PASSWORD` to an account with access to the service databases. Set `RABBITMQ_USERNAME` and `RABBITMQ_PASSWORD` to a dedicated broker account. Compose defaults to the broker's guest account when omitted; RabbitMQ normally restricts that account to local connections. Existing MySQL and RabbitMQ volumes retain their accounts when environment values change. Provision or rotate those accounts separately when updating an existing deployment.

The frontend container serves the application and proxies `/api/` to the gateway. Local Vite development can set `VITE_API_URL` to the gateway address. GitHub Actions publishes images only on an explicit release; its deployment jobs require the Docker Hub and VM secrets listed in the workflows. Both workflows use `DEPLOY_DIRECTORY` as a GitHub Actions variable, defaulting to `$HOME/founderlink` on the VM. Set `VITE_API_URL` as an optional build-time variable. Leave it unset for the bundled Nginx proxy at `/api`. A direct gateway URL must be reachable from the browser and the frontend origin must be included in `GATEWAY_ALLOWED_ORIGINS` on the gateway and config server. The Vite development server proxies `/api` to `http://localhost:8085` by default. Set `VITE_DEV_GATEWAY_URL` to override that target.

Deploy the updated Compose file and environment to the VM before requesting a release. The workflows select images by commit SHA through `BACKEND_IMAGE_TAG` and `FRONTEND_IMAGE_TAG`. When running Compose manually, supply the deployed tags to preserve the release. Start the backend before deploying the frontend on a new host. The config server reads the separate configuration repository, so publish its changes before deploying the application and restart the config server to load updated environment variables.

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
