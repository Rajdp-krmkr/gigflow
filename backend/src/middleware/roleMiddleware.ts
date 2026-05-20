import { NextFunction, Response } from "express";
import { UserRole } from "../types/auth";
import { ApiError } from "../utils/apiError";
import { AuthenticatedRequest } from "../types/request";

export const authorizeRoles = (...roles: UserRole[]) => {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new ApiError(401, "Unauthorized"));
    }

    if (!roles.includes(req.user.role)) {
      return next(new ApiError(403, "Forbidden: insufficient permissions"));
    }

    next();
  };
};
