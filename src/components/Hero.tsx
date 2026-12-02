"use client";

import { useRouter } from 'next/navigation'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useAuth } from '@/hooks/AuthProvider'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card'

const features = [
  { icon: "🤖", label: "AI-Powered", desc: "Smart text parsing" },
  { icon: "⚡", label: "Lightning Fast", desc: "Generate in seconds" },
  { icon: "📄", label: "Instant PDF", desc: "Download & print ready" },
]

const items = [
  { description: "Logo & Brand Identity", amount: "$800" },
  { description: "Landing Page Design", amount: "$450" },
  { description: "Monthly Maintenance", amount: "$250" },
]

const Hero = () => {
  const router = useRouter()
  const { user, loading } = useAuth()
  const isSignedIn = !!user

  const handlePrimary = () => {
    router.push(isSignedIn ? '/dashboard' : '/signup')
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 pb-16">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-10 h-72 w-72 animate-float-slow rounded-full bg-linear-to-r from-blue-200/40 to-cyan-300/40 opacity-60 blur-3xl"></div>
      <div className="absolute bottom-1/4 -right-10 h-96 w-96 animate-float-medium rounded-full bg-linear-to-r from-violet-200/30 to-fuchsia-300/30 opacity-50 blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 animate-pulse-slow rounded-full bg-linear-to-r from-emerald-200/20 to-teal-300/20 opacity-20 blur-3xl"></div>

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">

          {/* LEFT SIDE */}
          <div className="space-y-8 lg:space-y-10">
            <div className="space-y-6">

              {/* Badge */}
              <Badge
                variant="outline"
                className="h-auto gap-2 rounded-2xl border-gray-200/60 bg-white/80 px-4 py-2 text-sm font-medium text-gray-700 shadow-sm backdrop-blur-xl"
              >
                <span className="size-2 animate-pulse rounded-full bg-linear-to-r from-emerald-400 to-cyan-500"></span>
                AI-Powered Invoicing Platform
              </Badge>

              {/* Heading */}
              <h1 className="text-4xl leading-tight font-bold tracking-tight lg:text-6xl xl:text-7xl">
                <span className="bg-linear-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Professional
                </span>
                <br />
                <span className="bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  Invoices
                </span>
                <br />
                <span className="text-gray-600">in Seconds</span>
              </h1>

              {/* Description */}
              <p className="max-w-2xl text-xl leading-relaxed text-gray-600 lg:text-2xl">
                Transform conversations into professional invoices with AI.{" "}
                <span className="font-semibold text-gray-700">Paste any text</span>{" "}
                and watch AI extract items, calculate totals, and generate
                ready-to-send invoices instantly.
              </p>

              {/* CTA */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:gap-6">
                {!loading && (
                  <Button
                    onClick={handlePrimary}
                    className="group relative h-auto cursor-pointer gap-3 overflow-hidden rounded-2xl bg-linear-to-r px-8 py-4 font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105  lg:px-10 lg:py-5"
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                    <span className="relative">
                      {isSignedIn ? 'Go to Dashboard' : 'Start Creating Free'}
                    </span>
                    <ArrowRight className="relative size-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                )}
              </div>

              {/* Feature highlights */}
              <div className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-3 lg:gap-6 lg:pt-8">
                {features.map((feature) => (
                  <div key={feature.label} className="group flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-xl border border-gray-200/60 bg-white/80 text-xl shadow-lg backdrop-blur-xl transition-transform duration-300 group-hover:scale-110">
                      {feature.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{feature.label}</div>
                      <div className="text-sm text-gray-600">{feature.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative w-full">
            <div className="pointer-events-none absolute -top-6 -left-6 hidden size-16 animate-float-slow rounded-2xl bg-linear-to-br from-blue-100 to-cyan-100 opacity-60 blur-xl sm:block sm:size-20 md:size-24"></div>
            <div className="pointer-events-none absolute -right-8 -bottom-8 hidden size-20 animate-float-medium rounded-2xl bg-linear-to-br from-violet-100 to-purple-100 opacity-40 blur-xl sm:block sm:size-24 md:size-32"></div>

            <div className="group relative w-full">
              {/* Demo card */}
              <Card className="w-full gap-0 rounded-2xl border-gray-200/60 bg-white/90 py-4 shadow-lg backdrop-blur-xl transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-2xl sm:rounded-3xl sm:py-6 md:py-8">

                {/* Header */}
                <CardHeader className="flex flex-col items-start justify-between gap-3 px-4 sm:flex-row sm:items-center sm:px-6 md:px-8">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="flex size-8 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-indigo-600 text-xs font-bold text-white sm:size-10 sm:text-sm">
                      BS
                    </div>
                    <div>
                      <div className="text-base font-bold text-gray-900 sm:text-lg">Bright Studio</div>
                      <div className="text-xs text-gray-500 sm:text-sm">hello@brightstudio.com</div>
                    </div>
                  </div>

                  <div className="mt-3 text-right sm:mt-0">
                    <div className="text-xs font-semibold tracking-wider text-gray-500 uppercase">Invoice</div>
                    <div className="text-base font-bold text-gray-900 sm:text-lg">#INV-1024</div>
                    <Badge className="mt-1 bg-emerald-50 text-xs font-medium text-emerald-600 hover:bg-emerald-50 sm:text-sm">
                      Sent
                    </Badge>
                  </div>
                </CardHeader>

                <Separator className="mt-4 bg-gray-200/60 sm:mt-6" />

                <CardContent className="px-4 sm:px-6 md:px-8">
                  {/* Items */}
                  <div className="space-y-4 py-6">
                    {items.map((item) => (
                      <div
                        key={item.description}
                        className="group/item flex items-center justify-between rounded-lg p-2 transition-colors duration-200 hover:bg-gray-50/50 sm:p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="size-2 rounded-full bg-linear-to-r from-blue-500 to-cyan-500 transition-transform duration-300 group-hover/item:scale-150"></div>
                          <span className="text-sm font-medium text-gray-700 sm:text-base">
                            {item.description}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900 sm:text-base">
                          {item.amount}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Separator className="mb-4 bg-gray-200/60" />

                  {/* Totals */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm sm:text-base">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-medium text-gray-900">$1,500</span>
                    </div>
                    <div className="flex justify-between text-sm sm:text-base">
                      <span className="text-gray-600">Tax (10%)</span>
                      <span className="font-medium text-gray-900">$150</span>
                    </div>

                    <Separator className="bg-gray-200/60" />

                    <div className="flex justify-between pt-1 text-lg font-bold sm:text-xl">
                      <span className="text-gray-900">Total Amount</span>
                      <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        $1,650
                      </span>
                    </div>
                  </div>
                </CardContent>

                {/* Actions */}
                <CardFooter className="flex gap-3 border-0 bg-transparent px-4 pt-6 sm:flex-row sm:px-6 md:px-8">
                  <Button
                    variant="outline"
                    className="group/btn h-auto flex-1 cursor-pointer rounded-xl border-gray-300 px-4 py-3 text-sm font-medium text-gray-700 transition-all duration-200 hover:border-gray-400 hover:bg-gray-50 sm:text-base"
                  >
                    <span className="inline-block transition-transform duration-200 group-hover/btn:translate-x-1">
                      Preview
                    </span>
                  </Button>
                  <Button
                    className="group/btn h-auto flex-1 cursor-pointer rounded-xl bg-linear-to-r px-4 py-3 text-sm font-medium text-white shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-xl sm:text-base"
                    onClick={()=>router.replace("/invoice/create")}
                  >
                    <span className="inline-block transition-transform duration-200 group-hover/btn:translate-x-1">
                      Create Invoice
                    </span>
                  </Button>
                </CardFooter>
              </Card>

              {/* AI prompt bubble */}
              <div className="absolute -md:bottom-25 left-1/2 z-10 w-[calc(100%-2rem)] -translate-x-1/2 sm:w-auto sm:max-w-md">
                <div className="flex items-center gap-3 rounded-2xl border border-gray-200/60 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-xl">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-indigo-600 text-white shadow-md">
                    <Sparkles className="size-4" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-emerald-600 uppercase">
                      <span className="size-1.5 animate-pulse rounded-full bg-emerald-400"></span>
                      AI understood
                    </div>
                    <p className="text-sm font-medium text-gray-900 sm:text-base">
                      &ldquo;Bill Bright Studio for logo, landing page &amp; maintenance&rdquo;
                      <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-indigo-500"></span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Corner accents */}
              <div className="absolute -top-2 -right-2 hidden size-5 rounded-tr-2xl border-t-2 border-r-2 border-blue-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:block sm:size-6"></div>
              <div className="absolute -bottom-2 -left-2 hidden size-5 rounded-bl-2xl border-b-2 border-l-2 border-indigo-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:block sm:size-6"></div>
            </div>

            {/* Card glow */}
            <div className="absolute inset-0 -z-10 scale-100 rounded-2xl bg-linear-to-br from-blue-50/30 to-indigo-100/20 blur-xl sm:scale-105 sm:rounded-3xl"></div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero