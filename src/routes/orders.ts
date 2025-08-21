import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyAuthToken, isAuthorized } from '../middleware/auth';
import { createOrder, getOrder, updateOrder, deleteOrder } from '../controllers/orderController';
import { Order } from '../models/order';

const router = express.Router();

// Middleware for error handling and logging
const handleErrors = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Request validation middleware
const validateOrder = [
  body('productId').isInt({ gt: 0 }).withMessage('Product ID must be a positive integer'),
  body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// GET /api/orders/:id - Retrieve order by ID
router.get('/orders/:id', verifyAuthToken, isAuthorized('order:view'), param('id').isInt({ gt: 0 }).withMessage('Order ID must be a positive integer'), (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const orderId = parseInt(req.params.id, 10);
  getOrder(orderId)
    .then(order => res.json(order))
    .catch(next);
});

// POST /api/orders - Create a new order
router.post('/orders', verifyAuthToken, isAuthorized('order:create'), validateOrder, (req: Request, res: Response, next: NextFunction) => {
  const { productId, quantity } = req.body;
  createOrder({ productId, quantity })
    .then(order => res.status(201).json(order))
    .catch(next);
});

// PUT /api/orders/:id - Update an existing order
router.put('/orders/:id', verifyAuthToken, isAuthorized('order:update'), param('id').isInt({ gt: 0 }).withMessage('Order ID must be a positive integer'), validateOrder, (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const orderId = parseInt(req.params.id, 10);
  const { productId, quantity } = req.body;
  updateOrder(orderId, { productId, quantity })
    .then(order => res.json(order))
    .catch(next);
});

// DELETE /api/orders/:id - Delete an order
router.delete('/orders/:id', verifyAuthToken, isAuthorized('order:delete'), param('id').isInt({ gt: 0 }).withMessage('Order ID must be a positive integer'), (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const orderId = parseInt(req.params.id, 10);
  deleteOrder(orderId)
    .then(() => res.status(204).end())
    .catch(next);
});

// Apply error handling middleware
router.use(handleErrors);

export default router;
