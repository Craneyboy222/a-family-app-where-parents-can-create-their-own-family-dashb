import { Request, Response, NextFunction } from 'express';
import { getPermissions } from '../services/auth';

export const checkPermissions = (requiredPermissions: string[]) => (req: Request, res: Response, next: NextFunction) => {
  const userPermissions = getPermissions(req.user.id);
  const hasPermission = requiredPermissions.every(p => userPermissions.includes(p));

  if (!hasPermission) {
    return res.sendStatus(403);
  }
  next();
};