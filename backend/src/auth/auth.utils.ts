import jwt from "jsonwebtoken";
import { UserRole } from "@prisma/client";
const jwtSecret = process.env.JWT_SECRET;

export const generateToken = (
  userId: number,
  email: string,
  role: UserRole,
) => {
  if (!jwtSecret) {
    throw new Error("JWT secret is not defined");
  }
  return jwt.sign({ userId, email, role }, jwtSecret, { expiresIn: "1h" });
};
