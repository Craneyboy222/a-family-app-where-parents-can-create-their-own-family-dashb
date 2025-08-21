import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateAdmin, authorizeAdmin } from '../middleware/auth';
import { getFamilies, createFamily, updateFamily, deleteFamily } from '../controllers/familyController';
import { logError } from '../utils/logger';

const router = express.Router();

// Middleware for error handling
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  logError(err);
  res.status(500).json({ message: 'Internal Server Error' });
};

// Middleware for request validation
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin Routes
router.use(authenticateAdmin);
router.use(authorizeAdmin);

// Get all families
router.get('/families', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const families = await getFamilies();
    res.json(families);
  } catch (error) {
    next(error);
  }
});

// Create a new family
router.post('/families',
  body('FamilyName').isString().notEmpty(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { FamilyName } = req.body;
      const newFamily = await createFamily(FamilyName);
      res.status(201).json(newFamily);
    } catch (error) {
      next(error);
    }
  }
);

// Update a family's details
router.put('/families/:id',
  param('id').isInt(),
  body('FamilyName').isString().notEmpty(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const { FamilyName } = req.body;
      const updatedFamily = await updateFamily(parseInt(id, 10), FamilyName);
      res.json(updatedFamily);
    } catch (error) {
      next(error);
    }
  }
);

// Delete a family
router.delete('/families/:id',
  param('id').isInt(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      await deleteFamily(parseInt(id, 10));
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

// Use error handler middleware
router.use(errorHandler);

export default router;
