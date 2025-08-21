import { Request, Response } from 'express';
import { Analytics } from '../models/Analytics';

export const analyticsService = {
  trackEvent: async (eventType: string, data: any) => {
    try {
      await Analytics.create({ eventType, data });
    } catch (error) {
      console.error('Error tracking event:', error);
    }
  },

  getAnalyticsData: async (req: Request, res: Response) => {
    try {
      const analyticsData = await Analytics.findAll();
      res.json(analyticsData);
    } catch (error) {
      console.error('Error retrieving analytics data:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
};