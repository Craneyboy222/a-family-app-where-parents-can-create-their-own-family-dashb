import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { AuthService } from '../services/authService';
import { logger } from '../utils/logger';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  public async login(req: Request, res: Response): Promise<void> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const token = await this.authService.login(req.body);
      res.status(200).json({ token });
    } catch (error) {
      logger.error('Error during login', error);
      res.status(401).json({ message: 'Unauthorized' });
    }
  }

  public async register(req: Request, res: Response): Promise<void> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const user = await this.authService.register(req.body);
      res.status(201).json(user);
    } catch (error) {
      logger.error('Error during registration', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
}