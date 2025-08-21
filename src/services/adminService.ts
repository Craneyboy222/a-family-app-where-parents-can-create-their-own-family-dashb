import { Request, Response } from 'express';
import { User, Role } from '../models/User';
import { verifyToken } from '../middleware/authMiddleware';

export const adminService = {
  getAllUsers: async (req: Request, res: Response) => {
    try {
      verifyToken(req);
      const users = await User.findAll();
      res.json(users);
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  },

  updateUserRole: async (req: Request, res: Response) => {
    try {
      verifyToken(req);
      const { userId, role } = req.body;
      if (!Object.values(Role).includes(role)) {
        return res.status(400).json({ message: 'Invalid role' });
      }
      const user = await User.findByPk(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      user.role = role;
      await user.save();
      res.json(user);
    } catch (error) {
      console.error('Error updating user role:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
};