import { Request, Response, NextFunction } from "express";

export const logger = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: console.log method, url, and ISO timestamp
  // TODO: call next()
  console.log(`${req.method} ${req.originalUrl} ${new Date().toISOString()}`);
  next();
};
