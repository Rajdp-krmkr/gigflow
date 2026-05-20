import { NextFunction, Response } from "express";
import { ApiError } from "../utils/apiError";
import { verifyToken } from "../utils/jwt";
import { AuthenticatedRequest } from "../types/request";

export const protect = (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new ApiError(401, "Unauthorized: token missing"));
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = verifyToken(token);
    req.user = payload;
    next();
  } catch {
    next(new ApiError(401, "Unauthorized: invalid token"));
  }
};
