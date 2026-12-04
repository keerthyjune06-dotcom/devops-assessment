
# ECS Deployment and Rollback Strategy

## Deployment Strategy

Deployment Type: Rolling Update

Minimum Healthy Percentage: 100%

Maximum Healthy Percentage: 200%

## Deployment Circuit Breaker

Enabled: Yes

Rollback: Enabled

## Rollback Conditions

1. ECS tasks fail to start.
2. Container health checks fail.
3. Application deployment does not reach a stable state.
4. ECS deployment circuit breaker detects failure.

## Recovery Strategy

1. ECS detects an unsuccessful deployment.
2. Deployment circuit breaker marks the deployment as failed.
3. ECS automatically rolls back to the last completed deployment.
4. CloudWatch logs are reviewed to identify the failure.
5. The issue is fixed before attempting another deployment.

## Monitoring

- Monitor ECS service deployment events.
- Monitor CPU and memory utilization.
- Review CloudWatch application logs.
- Verify GraphQL API health after deployment.

## Important

Automatic rollback requires a previously completed deployment
to be available. This strategy is documented and is not yet
configured in a deployed ECS service.
