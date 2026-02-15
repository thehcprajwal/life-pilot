import AWS from 'aws-sdk';

AWS.config.update({ region: process.env.AWS_REGION || 'us-east-1' });

export const s3 = new AWS.S3();
export const ses = new AWS.SES();
export const cognito = new AWS.CognitoIdentityServiceProvider();
