"use client";

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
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

const Navbar = () => {
  const [open, setOpen] = useState(false)

  const { user, loading, logout } = useAuth()
  const isSignedIn = !!user
  const router = useRouter()

  async function handleLogout() {
    const res = await logout()
    if (!res.success) {
      toast.error(res.message)
      return
    }
    toast.success(res.message)
  }

  const initial = user?.name?.charAt(0).toUpperCase() ?? 'U'

  return (
    <header className="fixed w-full z-30 bg-white/80 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <nav className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-flex items-center">
              <img src="/logo.png" alt="logo" className="h-12 w-12 object-contain" />
              <span className="font-semibold text-lg tracking-tight">
                InvoiceFlow
              </span>
            </Link>
          </div>

          {/* Center nav — sirf desktop pe (md+) */}
          {isSignedIn && user && (
            <div className="hidden md:flex items-center gap-10">
              <Link
                href={"/invoice/create"}
                className="flex gap-1.5 hover:text-primary hover:underline items-center justify-center"
              >
                <PlusCircle className="size-4 text-primary hover:text-primary-hover" />
                Create Invoice
              </Link>
              <Link
                href={"/invoice"}
                className="flex gap-1.5 hover:text-primary hover:underline items-center justify-center"
              >
                <FileText className="size-4 text-primary hover:text-primary-hover" />
                Invoices
              </Link>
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
                <div className="flex items-center gap-3">
                  <div className="hidden text-right md:block">
                    <p className="text-sm font-medium leading-tight text-gray-900">{user.name}</p>
                    <p className="max-w-48 truncate text-xs text-muted-foreground">{user.email}</p>
                  </div>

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
                      <DropdownMenuGroup className="md:hidden">
                        <DropdownMenuLabel className="font-normal">
                          <p className="text-sm font-medium">{user.name}</p>
                          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                        </DropdownMenuLabel>
                      </DropdownMenuGroup>

                      <DropdownMenuSeparator className="md:hidden" />


                      <DropdownMenuItem
                        render={<Link href="/business-profile" />}
                        className="cursor-pointer pb-2.5 pt-1.5"
                      >
                        <User className="size-4 text-primary hover:text-primary-hover" />
                        Business Profile
                      </DropdownMenuItem>

                      <DropdownMenuItem
                        render={<Link href="/dashboard" />}
                        className="cursor-pointer pb-2.5 pt-1.5"
                      >
                        <LayoutDashboard className="size-4 text-primary hover:text-primary-hover" />
                        Dashboard
                      </DropdownMenuItem>

                      <DropdownMenuGroup className="md:hidden">
                        <DropdownMenuItem
                          render={<Link href="/invoice/create" />}
                          className="cursor-pointer pb-2.5 pt-1.5"
                        >
                          <PlusCircle className="size-4 text-primary hover:text-primary-hover" />
                          Create Invoice
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          render={<Link href="/invoice" />}
                          className="cursor-pointer pb-2.5 pt-1.5"
                        >
                          <FileText className="size-4 text-primary hover:text-primary-hover" />
                          Invoices
                        </DropdownMenuItem>
                      </DropdownMenuGroup>

                      <DropdownMenuItem
                        onClick={handleLogout}
                        className="cursor-pointer pb-2.5 pt-1.5 border-t mt-1.5 text-red-600 focus:text-red-600"
                      >
                        <LogOut className="size-4" />
                        Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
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