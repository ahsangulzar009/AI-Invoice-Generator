

import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { cache } from "react";
import { idParser } from "./idParser";
import { prisma } from "./prisma";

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
    if (!token) {
      return null;
    }


    const payload = jwt.verify(token, secret) as TokenPayload;

    const userId = payload.userId;
    if (!userId) return null;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true },
    });
    if (!user) return null;

    return { userId: user.id, name: user.name, email: user.email };
  } catch (e) {
    console.error("getServerToken failed:", e);
  }
});