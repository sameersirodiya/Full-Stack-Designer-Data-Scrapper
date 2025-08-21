import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';

export interface AuthRequest extends Request {
  user?: any;
}

export default async function (req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.header('Authorization');
  const token = header && header.split(' ')[1];
  if (!token) return res.status(401).send('No token');
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = await User.findById((decoded as any).id);
    if (!req.user) return res.status(401).send('User not found');
    next();
  } catch (e) {
    res.status(401).send('Invalid token');
  }
}
