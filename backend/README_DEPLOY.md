# Backend Deployment Guide

This document provides instructions to deploy the backend API using AWS SAM.

## Prerequisites

- AWS CLI configured with appropriate credentials
- AWS SAM CLI installed
- Docker installed (for local testing)

## Deployment Steps

1. Build the SAM application:

   ```
   sam build
   ```

2. Deploy the SAM application:

   ```
   sam deploy --guided
   ```

   Follow the prompts to specify stack name, AWS region, and other parameters.

3. Verify deployment:

   - Check AWS CloudFormation console for stack status.
   - Verify Lambda functions and API Gateway endpoints are created.

4. Update environment variables and configuration as needed.

## Local Testing

- Use `sam local start-api` to run the API locally.
- Use Docker to simulate Lambda environment.

## Notes

- Ensure RDS instance is accessible by Lambda functions.
- Configure IAM roles and permissions for Lambda functions.
- Monitor logs using CloudWatch.
