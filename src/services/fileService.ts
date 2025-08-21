import AWS from 'aws-sdk';

AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

const s3 = new AWS.S3();

export const fileService = {
  uploadFile: async (file: Express.Multer.File) => {
    try {
      const params = {
        Bucket: process.env.S3_BUCKET_NAME,
        Key: file.filename,
        Body: file.buffer
      };
      const uploadResult = await s3.upload(params).promise();
      return uploadResult.Location;
    } catch (error) {
      console.error('File upload error:', error);
      throw new Error('File upload failed');
    }
  }
};