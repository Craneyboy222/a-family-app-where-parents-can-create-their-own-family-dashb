import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { UserService } from '../services/userService';
import { logger } from '../utils/logger';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  public async getFamilies(req: Request, res: Response): Promise<void> {
    try {
      const families = await this.userService.getFamilies();
      res.status(200).json(families);
    } catch (error) {
      logger.error('Error retrieving families', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  public async createFamily(req: Request, res: Response): Promise<void> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const family = await this.userService.createFamily(req.body);
      res.status(201).json(family);
    } catch (error) {
      logger.error('Error creating family', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }

  // More methods for update, delete, etc.
}