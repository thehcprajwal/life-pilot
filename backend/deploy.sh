#!/bin/bash

# Life Pilot Backend Deployment Script
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🚀 Starting Life Pilot Backend Deployment${NC}"

# Check if SAM CLI is installed
if ! command -v sam &> /dev/null; then
    echo -e "${RED}❌ SAM CLI is not installed. Please install it first.${NC}"
    echo -e "${YELLOW}💡 Install with: pip install aws-sam-cli${NC}"
    exit 1
fi

# Check if AWS CLI is configured
if ! aws sts get-caller-identity &> /dev/null; then
    echo -e "${RED}❌ AWS CLI is not configured. Please run 'aws configure' first.${NC}"
    exit 1
fi

# Build TypeScript
echo -e "${YELLOW}📦 Building TypeScript...${NC}"
npm run build

# Build SAM application
echo -e "${YELLOW}🔨 Building SAM application...${NC}"
sam build

# Deploy with guided setup on first run
if [ ! -f "samconfig.toml" ]; then
    echo -e "${YELLOW}📋 First deployment - running guided setup...${NC}"
    sam deploy --guided
else
    echo -e "${YELLOW}🚀 Deploying to AWS...${NC}"
    sam deploy
fi

# Get API Gateway URL
API_URL=$(aws cloudformation describe-stacks \
    --stack-name life-pilot \
    --query 'Stacks[0].Outputs[?OutputKey==`ApiGatewayUrl`].OutputValue' \
    --output text 2>/dev/null)

echo -e "${GREEN}🎉 Backend deployment completed successfully!${NC}"
echo -e "${GREEN}🌐 API URL: $API_URL${NC}"

# Show next steps
echo -e "\n${YELLOW}📋 Next Steps:${NC}"
echo -e "1. Update your frontend environment variables with the API URL"
echo -e "2. Set up your Supabase database tables"
echo -e "3. Deploy your frontend with: cd ../life-pilot-frontend && ./deploy-to-s3.sh"

# Show cost information
echo -e "\n${YELLOW}💰 Cost Information:${NC}"
echo -e "• Lambda: 1M free requests/month"
echo -e "• API Gateway: 1M free requests/month"
echo -e "• S3: 5GB free storage"
echo -e "• CloudFront: 1TB free data transfer"