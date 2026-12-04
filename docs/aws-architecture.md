
# AWS Architecture – DevOps Assessment

## Architecture Overview

The proposed architecture uses AWS ECS Fargate to host the Node.js TypeScript GraphQL backend, with Amazon RDS PostgreSQL for persistent storage.

The React frontend is hosted using Amazon S3 and CloudFront.

## Architecture Diagram

```mermaid
flowchart TB
    USER["Users / Browser"]

    CF["Amazon CloudFront"]
    S3["Amazon S3<br/>React Frontend"]

    subgraph AWS["AWS Cloud"]
        subgraph VPC["Amazon VPC"]
            subgraph PUBLIC["Public Subnets"]
                ALB["Application Load Balancer"]
            end

            subgraph PRIVATE_APP["Private Application Subnets"]
                ECS["Amazon ECS Fargate<br/>Node.js + TypeScript<br/>GraphQL Backend"]
            end

            subgraph PRIVATE_DB["Private Database Subnets"]
                RDS[("Amazon RDS<br/>PostgreSQL")]
            end
        end

        SM["AWS Secrets Manager"]
        IAM["AWS IAM Roles"]
        CW["Amazon CloudWatch<br/>Logs, Metrics & Alarms"]
    end

    USER --> CF
    CF --> S3
    USER --> ALB
    ALB --> ECS
    ECS --> RDS
    ECS -.-> SM
    IAM -.-> ECS
    ECS -.-> CW
    ALB -.-> CW
    RDS -.-> CW
```
