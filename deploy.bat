@echo off
REM Simple AWS deployment script for static website
REM Make sure you've run 'aws configure' first

REM Variables - Change these as needed
set BUCKET_NAME=gene-alpert-business-card-%RANDOM%
set REGION=us-east-1

echo Starting deployment...

REM Create S3 bucket
echo Creating S3 bucket: %BUCKET_NAME%
aws s3 mb s3://%BUCKET_NAME% --region %REGION%

if %errorlevel% neq 0 (
    echo Failed to create bucket. It might already exist or you might not have permissions.
    pause
    exit /b 1
)

REM Enable static website hosting
echo Configuring static website hosting...
aws s3 website s3://%BUCKET_NAME% --index-document index.html --error-document index.html

REM Upload files
echo Uploading website files...
aws s3 sync frontend/ s3://%BUCKET_NAME% --delete

REM Create bucket policy file
echo Creating bucket policy...
echo { > bucket-policy.json
echo     "Version": "2012-10-17", >> bucket-policy.json
echo     "Statement": [ >> bucket-policy.json
echo         { >> bucket-policy.json
echo             "Sid": "PublicReadGetObject", >> bucket-policy.json
echo             "Effect": "Allow", >> bucket-policy.json
echo             "Principal": "*", >> bucket-policy.json
echo             "Action": "s3:GetObject", >> bucket-policy.json
echo             "Resource": "arn:aws:s3:::%BUCKET_NAME%/*" >> bucket-policy.json
echo         } >> bucket-policy.json
echo     ] >> bucket-policy.json
echo } >> bucket-policy.json

REM Apply bucket policy
aws s3api put-bucket-policy --bucket %BUCKET_NAME% --policy file://bucket-policy.json
del bucket-policy.json

REM Display results
echo.
echo Deployment complete!
echo Website URL: http://%BUCKET_NAME%.s3-website-%REGION%.amazonaws.com
echo Bucket Name: %BUCKET_NAME%
echo.
echo Note: For HTTPS and better performance, consider setting up CloudFront distribution manually in AWS Console.
pause