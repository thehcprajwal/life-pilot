#!/bin/bash

# Life Pilot Frontend Deployment Script
# This script builds and deploys your Vue.js app to S3

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
STACK_NAME="life-pilot"
REGION="us-east-1"  # Change to your preferred region

echo -e "${YELLOW}🚀 Starting Life Pilot Frontend Deployment${NC}"

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo -e "${RED}❌ AWS CLI is not installed. Please install it first.${NC}"
    exit 1
fi

# Check if SAM CLI is installed
if ! command -v sam &> /dev/null; then
    echo -e "${RED}❌ SAM CLI is not installed. Please install it first.${NC}"
    exit 1
fi

# Build the frontend
echo -e "${YELLOW}📦 Building frontend...${NC}"
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Frontend build failed${NC}"
    exit 1
fi

# Get the S3 bucket name from CloudFormation stack
echo -e "${YELLOW}🔍 Getting S3 bucket name from stack...${NC}"
BUCKET_NAME=$(aws cloudformation describe-stacks \
    --stack-name $STACK_NAME \
    --region $REGION \
    --query 'Stacks[0].Outputs[?OutputKey==`FrontendBucketName`].OutputValue' \
    --output text 2>/dev/null)

if [ -z "$BUCKET_NAME" ] || [ "$BUCKET_NAME" == "None" ]; then
    echo -e "${RED}❌ Could not find S3 bucket. Make sure your backend stack is deployed first.${NC}"
    echo -e "${YELLOW}💡 Run: cd ../life-pilot-backend && sam deploy --guided${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Found S3 bucket: $BUCKET_NAME${NC}"

# Sync files to S3
echo -e "${YELLOW}📤 Uploading files to S3...${NC}"
aws s3 sync dist/ s3://$BUCKET_NAME \
    --delete \
    --cache-control "public, max-age=31536000" \
    --exclude "*.html" \
    --region $REGION

# Upload HTML files with no-cache headers
aws s3 sync dist/ s3://$BUCKET_NAME \
    --delete \
    --cache-control "no-cache, no-store, must-revalidate" \
    --include "*.html" \
    --region $REGION

# Invalidate CloudFront cache
echo -e "${YELLOW}🔄 Invalidating CloudFront cache...${NC}"
CLOUDFRONT_ID=$(aws cloudformation describe-stacks \
    --stack-name $STACK_NAME \
    --region $REGION \
    --query 'Stacks[0].Outputs[?OutputKey==`CloudFrontDistributionId`].OutputValue' \
    --output text 2>/dev/null)

if [ ! -z "$CLOUDFRONT_ID" ] && [ "$CLOUDFRONT_ID" != "None" ]; then
    aws cloudfront create-invalidation \
        --distribution-id $CLOUDFRONT_ID \
        --paths "/*" \
        --region $REGION > /dev/null
    echo -e "${GREEN}✅ CloudFront cache invalidated${NC}"
fi

# Get the website URLs
WEBSITE_URL=$(aws cloudformation describe-stacks \
    --stack-name $STACK_NAME \
    --region $REGION \
    --query 'Stacks[0].Outputs[?OutputKey==`CloudFrontUrl`].OutputValue' \
    --output text 2>/dev/null)

if [ -z "$WEBSITE_URL" ] || [ "$WEBSITE_URL" == "None" ]; then
    WEBSITE_URL=$(aws cloudformation describe-stacks \
        --stack-name $STACK_NAME \
        --region $REGION \
        --query 'Stacks[0].Outputs[?OutputKey==`FrontendUrl`].OutputValue' \
        --output text 2>/dev/null)
fi

echo -e "${GREEN}🎉 Deployment completed successfully!${NC}"
echo -e "${GREEN}🌐 Your app is available at: $WEBSITE_URL${NC}"

# Show cost optimization tips
echo -e "\n${YELLOW}💰 Cost Optimization Tips:${NC}"
echo -e "• Your app is using AWS Free Tier resources"
echo -e "• S3: 5GB storage, 20K GET requests/month free"
echo -e "• CloudFront: 1TB data transfer, 10M requests/month free"
echo -e "• Monitor usage in AWS Cost Explorer"