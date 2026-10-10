import { Request, Response, NextFunction } from 'express';

// Recursively sanitizes objects to strip potential HTML tag injections and script execution contexts
const cleanString = (val: string): string => {
  return val
    .replace(/<script[^>]*>([\S\s]*?)<\/script>/gi, '') // Strip script tags
    .replace(/on\w+\s*=\s*["'][^"']*["']/gi, '') // Strip inline event handlers (e.g., onload, onclick)
    .replace(/javascript:\s*[^;]*/gi, '') // Strip javascript: links
    .trim();
};

const sanitizeObject = (obj: any): any => {
  if (!obj || typeof obj !== 'object') return obj;
  
  if (Array.isArray(obj)) {
    return obj.map(item => (typeof item === 'string' ? cleanString(item) : sanitizeObject(item)));
  }

  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      if (typeof obj[key] === 'string') {
        obj[key] = cleanString(obj[key]);
      } else if (typeof obj[key] === 'object') {
        obj[key] = sanitizeObject(obj[key]);
      }
    }
  }
  return obj;
};

export const xssSanitizer = (req: Request, res: Response, next: NextFunction) => {
  if (req.body) req.body = sanitizeObject(req.body);
  if (req.query) req.query = sanitizeObject(req.query);
  if (req.params) req.params = sanitizeObject(req.params);
  next();
};
