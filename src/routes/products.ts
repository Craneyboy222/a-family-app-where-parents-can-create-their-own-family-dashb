import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { checkAuth, checkRole } from '../middleware/auth';
import { createProduct, getProduct, updateProduct, deleteProduct } from '../controllers/products';

const router = express.Router();

// Middleware for error handling
const handleError = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Validation middleware
const validateProduct = [
  body('name').isString().withMessage('Name must be a string'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be a number greater than 0'),
  body('description').isString().optional(),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// GET /api/products - Retrieve list of products
router.get('/', checkAuth, checkRole(['Admin', 'Manager']), handleError(async (req: Request, res: Response) => {
  const products = await getProduct();
  res.json(products);
}));

// POST /api/products - Create a new product
router.post('/', checkAuth, checkRole(['Admin']), validateProduct, handleError(async (req: Request, res: Response) => {
  const product = await createProduct(req.body);
  res.status(201).json(product);
}));

// GET /api/products/:id - Retrieve product details
router.get('/:id', checkAuth, checkRole(['Admin', 'Manager']), param('id').isInt().withMessage('ID must be an integer'), handleError(async (req: Request, res: Response) => {
  const product = await getProduct(parseInt(req.params.id, 10));
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
}));

// PUT /api/products/:id - Update product details
router.put('/:id', checkAuth, checkRole(['Admin']), param('id').isInt().withMessage('ID must be an integer'), validateProduct, handleError(async (req: Request, res: Response) => {
  const updatedProduct = await updateProduct(parseInt(req.params.id, 10), req.body);
  if (!updatedProduct) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(updatedProduct);
}));

// DELETE /api/products/:id - Delete a product
router.delete('/:id', checkAuth, checkRole(['Admin']), param('id').isInt().withMessage('ID must be an integer'), handleError(async (req: Request, res: Response) => {
  const deleted = await deleteProduct(parseInt(req.params.id, 10));
  if (!deleted) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.status(204).send();
}));

export default router;
