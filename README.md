# FounderLink

## Deployment configuration

The Spring Config Server reads the separate [FounderLink configuration repository](https://github.com/Sureshcheemala/founderlink-config-ci-cd). Docker Compose supplies database and broker credentials to the config server from the deployment environment. Copy `.env.example` to `.env` and fill in the required values before starting Compose. Keep `.env` outside Git.

Set `DB_USERNAME` and `DB_PASSWORD` to an account with access to the service databases. Set `RABBITMQ_USERNAME` and `RABBITMQ_PASSWORD` to a dedicated broker account. Compose defaults to the broker's guest account when omitted; RabbitMQ normally restricts that account to local connections. Existing MySQL and RabbitMQ volumes retain their accounts when environment values change. Provision or rotate those accounts separately when updating an existing deployment.

The frontend container serves the application and proxies `/api/` to the gateway. Local Vite development can set `VITE_API_URL` to the gateway address. GitHub Actions builds and publishes images on pushes to `main`; its deployment jobs require the Docker Hub and VM secrets listed in the workflows. Ensure the deployment host has the updated Compose file and environment before deploying.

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
