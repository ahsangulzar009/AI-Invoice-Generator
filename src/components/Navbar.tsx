"use client";

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ArrowRight, FileText, LayoutDashboard, Loader, LogOut, Menu, PlusCircle, User, X } from 'lucide-react'

import { useAuth } from '@/hooks/AuthProvider'

import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { toast } from 'sonner';
import Image from 'next/image';

const Navbar = () => {
  const [open, setOpen] = useState(false)

  const { user, loading, logout } = useAuth()
  const isSignedIn = !!user
  const router = useRouter()
  const pathname = usePathname()

  async function handleLogout() {
    const res = await logout()
    if (!res.success) {
      toast.error(res.message)
      return
    }
    toast.success(res.message)
  }

  const isActive = (href: string) => {
    if (href === '/invoice') return pathname === "/invoice/" || pathname.startsWith('/invoice/')
    if (href === '/dashboard') return pathname === "/dashboard"
    if (href === '/business-profile') return pathname === "/business-profile"
    return pathname === "/"
  }

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/business-profile', label: 'Business Profile', icon: User },
    { href: '/invoice', label: 'Invoice', icon: FileText },
  ]

  const initial = user?.name?.charAt(0).toUpperCase() ?? 'U'

  return (
    <header className="fixed w-full z-30 bg-white/80 backdrop-blur-sm border-b border-gray-100 print:hidden">
      <div className="max-w-7xl mx-auto px-6">
        <nav className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/logo.png"
                alt="logo"
                className="object-contain"
                width={100}
                height={150}
              />
            </Link>
          </div>

          {/* Center nav — sirf desktop pe (md+) */}
          {isSignedIn && user && (
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(({ href, label, icon: Icon }) => {
                const active = isActive(href)
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`flex gap-1.5 items-center justify-center rounded-full px-3.5 py-2 text-sm transition-colors ${active
                      ? 'bg-primary/10 text-primary font-medium'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-primary'
                      }`}
                  >
                    <Icon className="size-4" />
                    {label}
                  </Link>
                )
              })}
            </div>
          )}

          <div className="flex items-center gap-4">
            {/* Desktop: logged out */}
            {!loading && !isSignedIn && (
              <div className="hidden md:flex items-center gap-4">
                <Button
                  variant="ghost"
                  onClick={() => router.push("/login")}
                  className="h-auto cursor-pointer rounded-2xl px-4 py-2 text-sm font-medium text-gray-700 backdrop-blur-sm transition-colors duration-200 hover:bg-gray-50/80 hover:text-gray-900"
                >
                  Sign in
                </Button>

                <Button
                  onClick={() => router.push("/signup")}
                  className="group relative h-auto cursor-pointer overflow-hidden rounded-2xl bg-linear-to-r px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <div className="absolute inset-0 bg-linear-to-r from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                  <span className="relative">Get Started</span>
                  <ArrowRight />
                </Button>
              </div>
            )}

            {/* Logged in: avatar dropdown */}
            {loading ? (
              <Loader className="text-primary animate-spin size-8" />
            ) : (
              isSignedIn && user && (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="User menu"
                        className="size-10 cursor-pointer rounded-full p-0 hover:bg-transparent"
                      />
                    }
                  >
                    <Avatar className="size-10">
                      <AvatarFallback className="bg-primary font-semibold text-white">
                        {initial}
                      </AvatarFallback>
                    </Avatar>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end" className="w-56">
                    {/* Name + email — dono pe show honge */}
                    <DropdownMenuGroup>
                      <DropdownMenuLabel className="font-normal">
                        <p className="text-sm font-medium">{user.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                      </DropdownMenuLabel>
                    </DropdownMenuGroup>

                    <DropdownMenuSeparator className="md:hidden" />

                    {/* Mobile-only items (desktop pe navbar mn hain) */}
                    {navLinks.map(({ href, label, icon: Icon }) => {
                      const active = isActive(href)
                      return (
                        <DropdownMenuItem
                          key={href}
                          render={<Link href={href} />}
                          className={`cursor-pointer pb-2.5 pt-1.5 md:hidden ${active ? 'bg-primary/10 text-primary font-medium' : ''
                            }`}
                        >
                          <Icon className="size-4" />
                          {label}
                        </DropdownMenuItem>
                      )
                    })}

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="cursor-pointer pb-2.5 pt-1.5 text-red-600 focus:text-red-600"
                    >
                      <LogOut className="size-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )
            )}

            {/* Mobile toggle button: logged out user */}
            {!loading && !isSignedIn && (
              <Button
                variant="ghost"
                size="icon"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen((prev) => !prev)}
                className="cursor-pointer p-3 transition-all duration-300 md:hidden"
              >
                {open ? (
                  <X className="size-5 text-gray-700" />
                ) : (
                  <Menu className="size-5 text-gray-700" />
                )}
              </Button>
            )}
          </div>
        </nav>
      </div>

      {/* Mobile menu: logged-out only */}
      {open && !loading && !isSignedIn && (
        <div className="border-t border-gray-100 bg-white/95 md:hidden">
          <div className="flex flex-col gap-3 px-6 py-4">
            <Button
              variant="outline"
              onClick={() => router.push("/login")}
              className="h-10 w-full cursor-pointer text-gray-700"
            >
              Sign in
            </Button>
            <Button
              onClick={() => router.push("/signup")}
              className="h-10 w-full cursor-pointer text-white"
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar