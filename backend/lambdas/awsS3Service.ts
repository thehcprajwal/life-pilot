import AWS from 'aws-sdk';

AWS.config.update({ region: process.env.AWS_REGION || 'us-east-1' });

const s3 = new AWS.S3();

export const uploadFile = async (bucketName: string, key: string, body: Buffer | Uint8Array | Blob | string) => {
  const params = {
    Bucket: bucketName,
    Key: key,
    Body: body,
  };
  return s3.upload(params).promise();
};

export const getFile = async (bucketName: string, key: string) => {
  const params = {
    Bucket: bucketName,
    Key: key,
  };
  return s3.getObject(params).promise();
};

export const deleteFile = async (bucketName: string, key: string) => {
  const params = {
    Bucket: bucketName,
    Key: key,
  };
  return s3.deleteObject(params).promise();
};
