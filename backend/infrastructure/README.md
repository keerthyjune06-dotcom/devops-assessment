
# DevOps Assessment – Full Stack GraphQL Application

## 1. Project Overview

This project demonstrates a full-stack application with a React frontend, Node.js TypeScript GraphQL backend, and PostgreSQL database.

The assessment also includes AWS infrastructure configuration, CI/CD pipelines, containerization, monitoring, security, and scaling strategies.

## 2. Technology Stack

### Frontend
- React
- TypeScript
- Apollo Client
- GraphQL

### Backend
- Node.js
- TypeScript
- Apollo Server
- GraphQL
- PostgreSQL
- AWS Lambda integration

### DevOps and AWS
- Docker
- GitHub Actions
- AWS ECS Fargate
- Amazon VPC
- Amazon RDS
- AWS IAM
- AWS Secrets Manager
- Amazon CloudWatch
- AWS CloudFormation

## 3. Project Structure

```text
devops-assessment/
├── .github/
│   └── workflows/
├── backend/
│   ├── src/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── ecs-task-definition.template.json
│   └── infrastructure/
│       ├── network-rds.yaml
│       ├── iam-secrets.yaml
│       ├── cloudwatch.yaml
│       ├── ecs-scaling.yaml
│       └── deployment-strategy.md
├── frontend/
├── docs/
│   └── aws-architecture.md
└── README.md
```

## 4. Application Architecture

The application uses the following proposed AWS architecture:

- React frontend hosted using Amazon S3 and CloudFront.
- Application Load Balancer for backend traffic.
- ECS Fargate for running the GraphQL backend.
- Amazon RDS PostgreSQL for persistent storage.
- Private subnets for application and database resources.
- IAM roles and Secrets Manager for security.
- CloudWatch for monitoring and logging.

Refer to [AWS Architecture Diagram](docs/aws-architecture.md).

## 5. CI/CD Pipeline

GitHub Actions is used for automated frontend and backend CI.

The pipelines include:
- Backend build validation.
- Frontend build validation.
- Automated checks on GitHub.

Both frontend and backend CI pipelines have passed during development.

## 6. Docker Configuration

The backend includes a multi-stage Dockerfile.

The Docker configuration:
- Uses Node.js 22 Alpine.
- Installs dependencies using npm ci.
- Compiles TypeScript.
- Removes development dependencies from the production image.
- Exposes application port 4000.

## 7. AWS Infrastructure Configuration

CloudFormation templates are provided under backend/infrastructure.

| File | Purpose |
|---|---|
| network-rds.yaml | VPC, subnets, security groups and RDS |
| iam-secrets.yaml | IAM roles and Secrets Manager |
| cloudwatch.yaml | Logging and monitoring |
| ecs-scaling.yaml | ECS auto scaling |
| deployment-strategy.md | Deployment and rollback strategy |

## 8. Security

The proposed security configuration includes:
- Private application and database subnets.
- Restricted security group access.
- IAM task execution and task roles.
- Database credentials stored in Secrets Manager.
- Encrypted RDS storage.
- No hardcoded production credentials.

## 9. Monitoring

CloudWatch configuration includes:
- ECS CPU utilization alarm.
- ECS memory utilization alarm.
- Application log group.
- 14-day log retention.

## 10. Auto Scaling and Rollback

Proposed ECS scaling configuration:
- Minimum tasks: 1.
- Maximum tasks: 4.
- CPU target: 70%.
- Memory target: 75%.

Deployment strategy:
- Rolling deployment.
- Deployment circuit breaker.
- Automatic rollback on deployment failure.

## 11. Validation and Testing

Completed checks:
- Backend CI pipeline passed.
- Frontend CI pipeline passed.
- AWS SAM template validation passed.
- AWS SAM build successful.
- TypeScript backend build successful.
- Four CloudFormation templates passed cfn-lint validation.

## 12. Deployment Status

The AWS infrastructure is currently prepared as local configuration only.

No chargeable AWS resources have been deployed.

The CloudFormation templates and ECS task definition require final integration and deployment-specific values before they are deployment-ready.

## 13. Future Improvements

- Deploy ECS Fargate service.
- Configure Amazon RDS PostgreSQL.
- Complete VPC networking and required service connectivity.
- Configure Secrets Manager integration.
- Configure CloudWatch notifications.
- Test ECS auto scaling.
- Perform deployment and rollback testing.

## 14. Repository

Source code and CI/CD configuration are maintained in this GitHub repository.
