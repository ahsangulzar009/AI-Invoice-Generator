import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";


const AUTH_ROUTES = ['/login', '/signup']   // sirf logged-out users ke liye
const OPEN_ROUTES = ['/']  


export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const token = req.cookies.get('accessToken')?.value

  if (OPEN_ROUTES.includes(pathname)) return NextResponse.next()

   const isAuthRoute = AUTH_ROUTES.includes(pathname)

  if (!token) {
    if (isAuthRoute) return NextResponse.next()

    const url = req.nextUrl.clone()
    url.pathname = '/login'
    url.searchParams.set('from', pathname)
    return NextResponse.redirect(url)
  }

  const verifyToken = jwt.verify(token, process.env.JWT_SECRET!)
  if (!verifyToken) {
    const url = req.nextUrl.clone()
    url.pathname = "/login"
    if (!isAuthRoute) url.searchParams.set('from', pathname)
    const res = NextResponse.redirect(url)
    res.cookies.delete('accessToken')
    return res
  }

  if (isAuthRoute) {
    const url = req.nextUrl.clone()
    url.pathname = '/dashboard'
    url.search = ''
    return NextResponse.redirect(url)
  }


  return NextResponse.next()

} 

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
}
