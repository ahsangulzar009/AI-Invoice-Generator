import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { cache } from "react";

type TokenPayload = {
  userId: number;
  name: string;
  email: string;
};

export const getServerToken = cache(async () => {
  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_SECRET is not set");

    const token = (await cookies()).get("accessToken")?.value;
    if (!token) return null;

    const payload = jwt.verify(token, secret) as TokenPayload;

    if (!payload.userId) return null;

    return {
      userId: payload.userId,
      name: payload.name,
      email: payload.email,
    };
  } catch (e) {
    console.error("getServerToken failed:", e);
    return null;  
  }
});