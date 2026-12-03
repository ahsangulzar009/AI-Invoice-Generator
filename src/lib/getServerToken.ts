import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { idParser } from "./idParser";
import { redirect } from "next/navigation";


export async function getServerToken() {
  try {
    const secret = process.env.JWT_SECRET
    if (!secret) throw new Error('JWT_SECRET is not set')

    const token = (await cookies()).get('accessToken')?.value
    if (!token) return null

    const data = jwt.verify(token, secret) as {userId: string; name:string; email:string}
    return {...data, userId: idParser.decode(data.userId)}

  } catch {
    return null
  }
}