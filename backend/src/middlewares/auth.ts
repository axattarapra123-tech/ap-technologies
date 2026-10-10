import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'ap_tech_jwt_secret_key_2026_premium_digital_solutions_secure';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    name: string;
  };
}

export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (authHeader) {
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Access token missing or malformed.' });
    }

    jwt.verify(token, JWT_SECRET, (err, decoded: any) => {
      if (err) {
        return res.status(403).json({ error: 'Invalid or expired access token.' });
      }

      (req as AuthenticatedRequest).user = {
        id: decoded.id,
        email: decoded.email,
        name: decoded.name,
      };
      next();
    });
  } else {
    res.status(401).json({ error: 'Authorization header is required.' });
  }
};
