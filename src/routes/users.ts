import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import { User } from '../models/User'; // Assuming a Sequelize model
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { logger } from '../middleware/logger';

const router = express.Router();
const jwtSecret = process.env.JWT_SECRET || 'your_jwt_secret';
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// User registration
router.post('/register',
  body('name').isString().isLength({ min: 1 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, email, password } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({ name, email, passwordHash: hashedPassword });
      res.status(201).json({ message: 'User registered successfully', userId: user.UserID });
    } catch (error) {
      logger.error('Error registering user:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// User login
router.post('/login',
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const isPasswordValid = await bcrypt.compare(password, user.PasswordHash);
      if (!isPasswordValid) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const token = jwt.sign({ userId: user.UserID, role: user.Role }, jwtSecret, { expiresIn: '1h' });
      res.json({ token });
    } catch (error) {
      logger.error('Error logging in user:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Get current user profile
router.get('/profile', authenticateToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await User.findByPk(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    logger.error('Error retrieving user profile:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Update user profile
router.put('/profile', authenticateToken,
  body('name').optional().isString().isLength({ min: 1 }),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const user = await User.findByPk(req.user.userId);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      const { name } = req.body;
      if (name) user.Name = name;
      await user.save();
      res.json({ message: 'Profile updated successfully' });
    } catch (error) {
      logger.error('Error updating user profile:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

export default router;