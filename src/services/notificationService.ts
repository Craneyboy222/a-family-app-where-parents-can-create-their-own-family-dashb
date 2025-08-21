import * as admin from 'firebase-admin';
import { logger } from '../utils/logger';

// Initialize Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.applicationDefault()
});

export const sendNotification = async (token: string, title: string, body: string) => {
  try {
    const message = {
      notification: {
        title,
        body
      },
      token
    };
    await admin.messaging().send(message);
    logger.info('Notification sent successfully');
  } catch (error) {
    logger.error('Error sending notification:', error);
    throw new Error('Notification service error');
  }
};