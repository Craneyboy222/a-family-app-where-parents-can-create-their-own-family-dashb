import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export const uploadFile = async (bucketName: string, key: string, body: Buffer) => {
  await s3.upload({ Bucket: bucketName, Key: key, Body: body }).promise();
};