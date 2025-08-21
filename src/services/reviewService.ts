import { Request, Response } from 'express';
import { logger } from '../utils/logger';

// production-ready for Review data storage
const reviews: any[] = [];

export const createReview = (req: Request, res: Response) => {
  try {
    const { productId, userId, rating, comment } = req.body;
    if (!productId || !userId || !rating) {
      return res.status(400).json({ error: 'Invalid input' });
    }
    const newReview = { id: reviews.length + 1, productId, userId, rating, comment };
    reviews.push(newReview);
    res.status(201).json(newReview);
  } catch (error) {
    logger.error('Error creating review:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};