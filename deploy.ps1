# Simple AWS deployment script for static website
# Make sure you've run 'aws configure' first

# Variables - Change these as needed
$BUCKET_NAME = "gene-alpert-business-card-$(Get-Random -Minimum 1000 -Maximum 9999)"
$REGION = "us-east-1"  # Change to your preferred region

Write-Host "Starting deployment..." -ForegroundColor Green

# Create S3 bucket
Write-Host "Creating S3 bucket: $BUCKET_NAME" -ForegroundColor Yellow
aws s3 mb s3://$BUCKET_NAME --region $REGION

if ($LASTEXITCODE -ne 0) {
    Write-Host "Failed to create bucket. It might already exist or you might not have permissions." -ForegroundColor Red
    exit 1
}

# Enable static website hosting
Write-Host "Configuring static website hosting..." -ForegroundColor Yellow
aws s3 website s3://$BUCKET_NAME --index-document index.html --error-document index.html

# Upload files
Write-Host "Uploading website files..." -ForegroundColor Yellow
aws s3 sync frontend/ s3://$BUCKET_NAME --delete

# Make bucket public for website hosting
Write-Host "Setting bucket policy for public access..." -ForegroundColor Yellow
$bucketPolicy = @"
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::$BUCKET_NAME/*"
        }
    ]
}
"@

$bucketPolicy | Out-File -FilePath "bucket-policy.json" -Encoding UTF8
aws s3api put-bucket-policy --bucket $BUCKET_NAME --policy file://bucket-policy.json
Remove-Item "bucket-policy.json"

# Get website URL
$websiteUrl = "http://$BUCKET_NAME.s3-website-$REGION.amazonaws.com"

Write-Host "Deployment complete!" -ForegroundColor Green
Write-Host "Website URL: $websiteUrl" -ForegroundColor Cyan
Write-Host "Bucket Name: $BUCKET_NAME" -ForegroundColor Cyan

# Optional: Create CloudFront distribution (commented out for now)
# Write-Host "Creating CloudFront distribution..." -ForegroundColor Yellow
# aws cloudfront create-distribution --distribution-config file://cloudfront-config.json

Write-Host "Note: For HTTPS and better performance, consider setting up CloudFront distribution manually in AWS Console." -ForegroundColor Yellow