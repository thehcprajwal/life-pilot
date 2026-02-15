import AWS from 'aws-sdk';

AWS.config.update({ region: process.env.AWS_REGION || 'us-east-1' });

const ses = new AWS.SES();

export const sendEmail = async (params: AWS.SES.SendEmailRequest) => {
  return ses.sendEmail(params).promise();
};
