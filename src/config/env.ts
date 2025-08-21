/* Environment variables */
export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/familyapp';
export const JWT_SECRET = process.env.JWT_SECRET || 'your-secure-secret';
export const AWS_S3_BUCKET = process.env.AWS_S3_BUCKET || 'your-s3-bucket-name';
export const FIREBASE_API_KEY = process.env.FIREBASE_API_KEY || 'your-firebase-api-key';