import AWS from 'aws-sdk';

AWS.config.update({ region: process.env.AWS_REGION || 'us-east-1' });

const cognito = new AWS.CognitoIdentityServiceProvider();

export const signUpUser = async (params: AWS.CognitoIdentityServiceProvider.SignUpRequest) => {
  return cognito.signUp(params).promise();
};

export const adminConfirmSignUp = async (params: AWS.CognitoIdentityServiceProvider.AdminConfirmSignUpRequest) => {
  return cognito.adminConfirmSignUp(params).promise();
};

export const initiateAuth = async (params: AWS.CognitoIdentityServiceProvider.InitiateAuthRequest) => {
  return cognito.initiateAuth(params).promise();
};
