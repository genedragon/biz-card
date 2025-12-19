# Business Card Infrastructure

This directory contains the AWS CDK infrastructure code for the business card website.

## Architecture

The infrastructure includes:

- **DynamoDB Table**: Stores submitted messages with `messageId` as primary key
- **Lambda Function**: Handles message creation via API
- **API Gateway**: REST API with POST /messages endpoint and CORS enabled
- **S3 Bucket**: Hosts static website files (HTML, CSS, JS, images)
- **CloudFront Distribution**: CDN for global content delivery with HTTPS enforcement

## Prerequisites

- Node.js 18.x or later
- AWS CLI configured with appropriate credentials
- AWS CDK CLI installed (`npm install -g aws-cdk`)

## Setup

1. Install dependencies:
   ```bash
   cd infrastructure
   npm install
   ```

2. Bootstrap CDK (first time only):
   ```bash
   cdk bootstrap
   ```

## Deployment

1. Build the TypeScript code:
   ```bash
   npm run build
   ```

2. Review the changes:
   ```bash
   cdk diff
   ```

3. Deploy the stack:
   ```bash
   cdk deploy
   ```

4. Note the output values:
   - `WebsiteURL`: CloudFront distribution URL
   - `ApiEndpoint`: API Gateway endpoint for frontend configuration
   - `BucketName`: S3 bucket name for uploading website files
   - `DistributionId`: CloudFront distribution ID for cache invalidation

## Uploading Frontend Files

After deployment, upload the frontend files to S3:

```bash
aws s3 sync ../frontend s3://<BucketName>/ --delete
```

Then invalidate the CloudFront cache:

```bash
aws cloudfront create-invalidation --distribution-id <DistributionId> --paths "/*"
```

## Requirements Addressed

- **3.1, 3.2, 3.3**: CloudFront distribution for fast global content delivery
- **4.1, 4.2**: S3 bucket with static website hosting
- **4.3**: CloudFront configured with S3 origin and proper access policies
- **4.4**: HTTPS enforcement via CloudFront
- **4.5, 5.1, 5.2**: DynamoDB table for persistent message storage

## Clean Up

To remove all resources:

```bash
cdk destroy
```

Note: S3 bucket and DynamoDB table have retention policies and must be manually deleted if needed.
