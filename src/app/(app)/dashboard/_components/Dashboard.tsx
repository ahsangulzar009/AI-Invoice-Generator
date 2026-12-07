import Link from "next/link";
import { AlertTriangle, ArrowRight, Clock, FileText, Plus, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { GetInvoiceStatsResponse } from "@/lib/invoice/actions/invoice/getInvoiceStats";

type Stats = Extract<GetInvoiceStatsResponse, { success: true }>;

type Props = {
  stats: Stats;
};

const statusVariant = {
  PAID: "default",
  UNPAID: "secondary",
  OVERDUE: "destructive",
  DRAFT: "outline",
} as const;

const formatMoney = (amount: string | number, currency: string) => {
  const value = Number(amount);
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
      maximumFractionDigits: 2,
    }).format(Number.isFinite(value) ? value : 0);
  } catch {
    return `${currency || "USD"} ${(Number.isFinite(value) ? value : 0).toFixed(2)}`;
  }
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const Dashboard = ({ stats }: Props) => {
  const { counts, invoiceCount, currencies, recentInvoices: invoices } = stats;

  // sabse zyada amount wali currency (API already sorted)
  const primary = currencies[0];
  const others = currencies.slice(1);

  const billed = currencies.reduce((sum, item) => sum + Number(item.total), 0);
  const collected = currencies.reduce((sum, item) => sum + Number(item.paid), 0);
  const collectionRate = billed > 0 ? Math.round((collected / billed) * 100) : 0;

  const amount = (value?: string, currency?: string) =>
    value && currency ? formatMoney(value, currency) : "—";

  const cards = [
    {
      label: "Total invoices",
      value: invoiceCount,
      icon: FileText,
      iconClass: "bg-muted text-foreground/70",
      hint: undefined,
      lines: currencies.map((item) => ({
        key: item.currency,
        text: formatMoney(item.total, item.currency),
        badge: item.currency === primary?.currency ? "Most used" : undefined,
      })),
    },
    {
      label: "Collected",
      value: amount(primary?.paid, primary?.currency),
      icon: TrendingUp,
      iconClass: "bg-primary/10 text-primary",
      hint: `${collectionRate}% of billed amount`,
      lines: others.map((item) => ({
        key: item.currency,
        text: formatMoney(item.paid, item.currency),
        badge: undefined,
      })),
    },
    {
      label: "Unpaid",
      value: amount(primary?.unpaid, primary?.currency),
      icon: Clock,
      iconClass: "bg-amber-500/10 text-amber-600",
      hint: `${counts.UNPAID} invoice${counts.UNPAID === 1 ? "" : "s"}`,
      lines: others.map((item) => ({
        key: item.currency,
        text: formatMoney(item.unpaid, item.currency),
        badge: undefined,
      })),
    },
    {
      label: "Overdue",
      value: amount(primary?.overdue, primary?.currency),
      icon: AlertTriangle,
      iconClass: "bg-red-500/10 text-red-600",
      hint: `${counts.OVERDUE} invoice${counts.OVERDUE === 1 ? "" : "s"}`,
      lines: others.map((item) => ({
        key: item.currency,
        text: formatMoney(item.overdue, item.currency),
        badge: undefined,
      })),
    },
  ];

  const breakdown = [
    { label: "Paid", value: counts.PAID, bar: "bg-primary" },
    { label: "Unpaid", value: counts.UNPAID, bar: "bg-amber-500" },
    { label: "Overdue", value: counts.OVERDUE, bar: "bg-red-500" },
    { label: "Draft", value: counts.DRAFT, bar: "bg-muted-foreground/40" },
  ];

  return (
    <div className="mt-4 space-y-6 px-4 pb-10 sm:mt-5 sm:px-6 lg:px-10 xl:px-18">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            A quick look at your invoices, payments and pending work
          </p>
        </div>

        <Button
          className="h-11 w-full sm:w-auto"
          nativeButton={false}
          render={<Link href="/invoice/create" />}
        >
          <Plus />
          Create Invoice
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.label}>
            <CardContent className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{card.label}</p>
                <p className="mt-1 truncate text-2xl font-bold tabular-nums">{card.value}</p>

                {card.hint && (
                  <p className="mt-1 truncate text-xs text-muted-foreground">{card.hint}</p>
                )}

                {card.lines.map((line) => (
                  <p
                    key={line.key}
                    className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"
                  >
                    <span className="tabular-nums">{line.text}</span>
                    {line.badge && (
                      <Badge variant="secondary" className="h-4 shrink-0 px-1.5 text-[10px]">
                        {line.badge}
                      </Badge>
                    )}
                  </p>
                ))}
              </div>
              <span
                className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${card.iconClass}`}
              >
                <card.icon className="size-5" />
              </span>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent invoices</CardTitle>
            <Link
              href="/invoice"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              View all
              <ArrowRight className="size-4" />
            </Link>
          </CardHeader>

          <CardContent>
            {invoices.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed py-10 text-center">
                <FileText className="size-8 text-muted-foreground" />
                <div>
                  <p className="font-medium">No invoices yet</p>
                  <p className="text-sm text-muted-foreground">
                    Create your first invoice to see it here.
                  </p>
                </div>
                <Button
                  size="sm"
                  nativeButton={false}
                  render={<Link href="/invoice/create" />}
                >
                  <Plus />
                  Create Invoice
                </Button>
              </div>
            ) : (
              <div className="divide-y">
                {invoices.map((invoice) => (
                  <Link
                    key={invoice.id}
                    href={`/invoice/${invoice.id}/preview`}
                    className="-mx-2 flex items-center justify-between gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-muted/60"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{invoice.invoiceNumber}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {invoice.clientName} · {formatDate(invoice.createdAt)}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <Badge variant={statusVariant[invoice.status]} className="capitalize">
                        {invoice.status.toLowerCase()}
                      </Badge>
                      <span className="text-sm font-semibold tabular-nums">
                        {formatMoney(invoice.total, invoice.currency)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Status breakdown</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            {breakdown.map((item) => (
              <div key={item.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className="font-medium tabular-nums">{item.value}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${item.bar}`}
                    style={{
                      width: invoiceCount ? `${(item.value / invoiceCount) * 100}%` : "0%",
                    }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
