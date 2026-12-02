"use client";

import { useRouter } from "next/navigation";
import { ChevronRight, FileDown, FileText, LayoutDashboard } from "lucide-react";

import { useAuth } from "@/hooks/AuthProvider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    title: "AI Invoice Parsing",
    desc: "Paste freeform text and let our advanced AI extract client details, line items, and totals into a perfectly formatted draft invoice in seconds.",
    icon: FileText,
  },
  {
    title: "Invoice Tracking",
    desc: "Keep every invoice in one place with clear paid, unpaid and overdue status, plus dashboard insights into your revenue and pending payments.",
    icon: LayoutDashboard,
  },
  {
    title: "Professional PDF Export",
    desc: "Generate high-quality, print-ready PDF invoices with your own logo, stamp and signature, ready to share with clients in one click.",
    icon: FileDown,
  },
];

const Features = () => {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <section
      id="features"
      className="relative overflow-hidden bg-linear-to-b from-gray-50 to-white pt-24 pb-12"
    >
      {/* Background blobs */}
      <div className="absolute top-0 left-0 size-72 animate-blob rounded-full bg-blue-100 opacity-70 mix-blend-multiply blur-xl"></div>
      <div className="animation-delay-2000 absolute top-0 right-0 size-72 animate-blob rounded-full bg-emerald-100 opacity-70 mix-blend-multiply blur-xl"></div>
      <div className="animation-delay-4000 absolute -bottom-8 left-20 size-72 animate-blob rounded-full bg-amber-100 opacity-70 mix-blend-multiply blur-xl"></div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <Badge
            variant="outline"
            className="mb-6 h-auto gap-2 rounded-full border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
          >
            <span className="size-2 animate-pulse rounded-full bg-blue-500"></span>
            Powerful Features
          </Badge>

          <h2 className="text-2xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Built for{" "}
            <span className="bg-linear-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Speed &amp; Clarity
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-600 md:text-xl">
            A minimal, intelligent interface that focuses on what truly matters -
            create, send and track invoices effortlessly while maintaining
            professional excellence.
          </p>
        </div>

        {/* Cards */}
        <div className="relative mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                style={{ transitionDelay: `${index * 100}ms` }}
                className="group relative overflow-hidden rounded-2xl border-white/60 bg-white/80 py-0 shadow-sm backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-linear-to-br from-blue-50/50 to-emerald-50/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-blue-500 to-emerald-500 opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>

                <CardContent className="relative flex items-start gap-6 p-8">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-emerald-500 text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                    <Icon className="size-5" />
                  </div>

                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600 xl:text-xl">
                      {feature.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600 transition-colors duration-300 group-hover:text-gray-700">
                      {feature.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <Button
            onClick={() => router.push(user ? "/dashboard" : "/signup")}
            className="group h-auto cursor-pointer rounded-2xl bg-linear-to-r from-blue-600 to-emerald-600 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-emerald-700 hover:shadow-xl"
          >
            {user ? "Go to Dashboard" : "Get Started Free"}
            <ChevronRight className="ml-1 size-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Features;