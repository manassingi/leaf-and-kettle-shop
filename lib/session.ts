import jwt from "jsonwebtoken";

const secret = process.env.SESSION_SECRET ?? "dev-only-secret";

export const signSession = (user: string) => jwt.sign({ user }, secret, { expiresIn: "7d" });
export const readSession = (token: string) => {
  try {
    return jwt.verify(token, secret) as { user: string };
  } catch {
    return null;
  }
};
