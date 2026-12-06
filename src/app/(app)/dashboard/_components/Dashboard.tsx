import Link from "next/link";
import { AlertTriangle, ArrowRight, Clock, FileText, Plus, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { GetInvoiceStatsResponse } from "@/lib/invoice/actions/invoice/getInvoiceStats";

type Stats = Extract<GetInvoiceStatsResponse, { success: true }>;

export type RecentInvoice = {
  id: string;
  invoiceNumber: string;
  clientName: string;
  status: "DRAFT" | "UNPAID" | "PAID" | "OVERDUE";
  total: string;
  currency: string;
  createdAt: string;
};

type Props = {
  stats: Stats;
  invoices: RecentInvoice[];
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

const Dashboard = ({ stats, invoices }: Props) => {
  const { counts, currency, invoiceCount } = stats;
  const paid = Number(stats.paid);
  const unpaid = Number(stats.unpaid);
  const overdue = Number(stats.overdue);
  const total = Number(stats.total);

  const collectionRate = total > 0 ? Math.round((paid / total) * 100) : 0;

  const cards = [
    {
      label: "Total invoices",
      value: invoiceCount,
      hint: formatMoney(total, currency) + " billed",
      icon: FileText,
    },
    {
      label: "Collected",
      value: formatMoney(paid, currency),
      hint: `${collectionRate}% of billed amount`,
      icon: TrendingUp,
    },
    {
      label: "Unpaid",
      value: formatMoney(unpaid, currency),
      hint: `${counts.UNPAID} invoice${counts.UNPAID === 1 ? "" : "s"}`,
      icon: Clock,
    },
    {
      label: "Overdue",
      value: formatMoney(overdue, currency),
      hint: `${counts.OVERDUE} invoice${counts.OVERDUE === 1 ? "" : "s"}`,
      icon: AlertTriangle,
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
                <p className="mt-1 truncate text-xs text-muted-foreground">{card.hint}</p>
              </div>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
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
