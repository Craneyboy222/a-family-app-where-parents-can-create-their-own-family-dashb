import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { config } from 'dotenv';

config();

const router = express.Router();
const pool = new Pool();

// Load environment variables
const { JWT_SECRET } = process.env;

// Middleware to validate request body
const validate = (validations: any[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    await Promise.all(validations.map(validation => validation.run(req)));
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  };
};

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register',
  validate([
    body('name').isString().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
  ]),
  async (req: Request, res: Response) => {
    const { name, email, password } = req.body;
    try {
      const client = await pool.connect();
      const userCheck = await client.query('SELECT * FROM Users WHERE Email = $1', [email]);
      if (userCheck.rows.length > 0) {
        return res.status(400).json({ msg: 'User already exists' });
      }

      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      const newUser = await client.query(
        'INSERT INTO Users (Name, Email, PasswordHash, Role) VALUES ($1, $2, $3, $4) RETURNING UserID',
        [name, email, passwordHash, 'Parent']
      );

      const payload = {
        user: {
          id: newUser.rows[0].userid
        }
      };

      jwt.sign(
        payload,
        JWT_SECRET!,
        { expiresIn: '1h' },
        (err, token) => {
          if (err) throw err;
          res.json({ token });
        }
      );

      client.release();
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  }
);

// @route   POST /api/auth/login
// @desc    Authenticate user and get token
// @access  Public
router.post('/login',
  validate([
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').exists().withMessage('Password is required')
  ]),
  async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
      const client = await pool.connect();
      const user = await client.query('SELECT * FROM Users WHERE Email = $1', [email]);

      if (user.rows.length === 0) {
        return res.status(400).json({ msg: 'Invalid Credentials' });
      }

      const isMatch = await bcrypt.compare(password, user.rows[0].passwordhash);

      if (!isMatch) {
        return res.status(400).json({ msg: 'Invalid Credentials' });
      }

      const payload = {
        user: {
          id: user.rows[0].userid
        }
      };

      jwt.sign(
        payload,
        JWT_SECRET!,
        { expiresIn: '1h' },
        (err, token) => {
          if (err) throw err;
          res.json({ token });
        }
      );

      client.release();
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  }
);

export default router;
