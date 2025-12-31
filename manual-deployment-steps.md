# Manual Deployment Steps

## Prerequisites
- AWS CLI configured with `aws configure`
- Proper IAM permissions for S3 and CloudFront

## Step 1: Create S3 Bucket
```bash
# Replace 'your-unique-bucket-name' with something unique
aws s3 mb s3://gene-alpert-business-card-2024 --region us-east-1
```

## Step 2: Enable Static Website Hosting
```bash
aws s3 website s3://gene-alpert-business-card-2024 --index-document index.html --error-document index.html
```

## Step 3: Upload Your Files
```bash
aws s3 sync frontend/ s3://gene-alpert-business-card-2024 --delete
```

## Step 4: Make Bucket Public (Create bucket-policy.json first)
Create a file called `bucket-policy.json`:
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::gene-alpert-business-card-2024/*"
        }
    ]
}
```

Then apply it:
```bash
aws s3api put-bucket-policy --bucket gene-alpert-business-card-2024 --policy file://bucket-policy.json
```

## Step 5: Access Your Website
Your website will be available at:
```
http://gene-alpert-business-card-2024.s3-website-us-east-1.amazonaws.com
```

## Step 6: (Optional) Set up CloudFront for HTTPS
1. Go to AWS Console > CloudFront
2. Create Distribution
3. Set Origin Domain to your S3 website endpoint
4. Configure SSL certificate
5. Set default root object to `index.html`

## Update Website
To update your website later, just run:
```bash
aws s3 sync frontend/ s3://gene-alpert-business-card-2024 --delete
```