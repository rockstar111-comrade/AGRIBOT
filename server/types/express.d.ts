import type { User } from "@shared/schema";

declare global {
  namespace Express {
    interface User extends User {}

    interface Request {
      user?: User;
      isAuthenticated(): this is AuthenticatedRequest;
    }

    interface AuthenticatedRequest extends Request {
      user: User;
    }
  }
}

export {};
