# Business Card Website

A personal business card website with message submission functionality, deployed on AWS.

## Project Structure

```
.
├── frontend/              # Static website files
│   ├── index.html        # Main HTML file
│   ├── styles.css        # CSS styling
│   ├── script.js         # JavaScript functionality
│   └── headshot.jpg      # Profile image
├── backend/              # Backend Lambda functions
│   ├── lambda/           # Lambda function handlers
│   │   ├── createMessage.js
│   │   ├── validation.js
│   │   └── validation.test.js
│   └── package.json      # Backend dependencies
└── infrastructure/       # AWS CDK infrastructure
    ├── lib/              # CDK stack definitions
    └── package.json      # Infrastructure dependencies
```

## Setup

### Backend
```bash
cd backend
npm install
```

### Infrastructure
```bash
cd infrastructure
npm install
```

## Testing

Property-based tests use fast-check:
```bash
cd backend
npm test
```

## Deployment

Deploy to AWS using CDK:
```bash
cd infrastructure
npm run build
cdk deploy
```

The site uses:
- CloudFront for content delivery
- S3 for static hosting
- API Gateway + Lambda for message handling
- DynamoDB for message storage
