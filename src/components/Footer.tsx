import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

type IconProps = { className?: string }

const LinkedinIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)


const socials = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ahsan-gulzar', icon: LinkedinIcon },
  { label: 'Phone', href: '+923166941458', icon: Phone },
  { label: 'Email', href: 'mailto:ahsangulzar009@gmail.com', icon: Mail },
]

const Footer = () => {
  return (
    <footer className=" border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {/* Logo + name */}
          <Link href="/" className="inline-flex items-center gap-2 self-center md:self-auto">
            <img src="/logo.png" alt="InvoiceFlow logo" className="size-10 object-contain" />
            <span className="text-lg font-semibold tracking-tight">InvoiceFlow</span>
          </Link>

          {/* Mobile: icons left + legal right in one row. Desktop: wrapper collapses (contents) */}
          <div className="flex w-full items-center justify-between md:contents">
            {/* Social icons */}
            <div className="flex items-center gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <Button
                  key={label}
                  variant="outline"
                  size="icon"
                  aria-label={label}
                  nativeButton={false}
                  render={<Link href={href} target="_blank" rel="noopener noreferrer" />}
                  className="size-10 rounded-full text-gray-600 transition-colors hover:text-primary"
                >
                  <Icon className="size-4" />
                </Button>
              ))}
            </div>

            {/* Legal links */}
            <div className="flex items-center gap-4">
              <Button
                variant="link"
                nativeButton={false}
                render={<Link href="/terms" />}
                className="h-auto p-0 text-sm text-gray-600 hover:text-primary"
              >
                Terms
              </Button>
              <Button
                variant="link"
                nativeButton={false}
                render={<Link href="/privacy" />}
                className="h-auto p-0 text-sm text-gray-600 hover:text-primary"
              >
                Privacy
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-6 bg-gray-100" />

        <p className="text-center text-xs text-gray-600 sm:text-sm">
          &copy; {new Date().getFullYear()} InvoiceFlow. All rights reserved.
        </p>

        <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-gray-500">
          <img
            src="/logo.png"
            alt=""
            aria-hidden="true"
            className="size-4 object-contain"
          />
          <span>
            Powered by{" "}
            <span className="font-semibold text-gray-700">InvoiceFlow</span>
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer