export type UserRole = "admin" | "sales";

export type AuthUser = {
  userId: string;
  role: UserRole;
};
