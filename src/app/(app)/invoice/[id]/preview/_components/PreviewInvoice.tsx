"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowLeft, Pencil, Printer } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { GetInvoiceByIdResponse } from "@/lib/invoice";
import Image from "next/image";

export type PreviewInvoiceData = Extract<GetInvoiceByIdResponse, { success: true }>["invoice"];

type Props = {
  invoice: PreviewInvoiceData;
};

const statusVariant = {
  PAID: "default",
  UNPAID: "secondary",
  OVERDUE: "destructive",
  DRAFT: "outline",
} as const;


const formatDate = (value?: string | null) => {
  if (!value) return "—";
  const d = new Date(value);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
};

const formatMoney = (amount: string | number, currency: string) => {
  const value = Number(amount);
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number.isFinite(value) ? value : 0);
  } catch {
    return `${currency || "USD"} ${(Number.isFinite(value) ? value : 0).toFixed(2)}`;
  }
};

const PreviewInvoice = ({ invoice }: Props) => {
  const currency = invoice.currency || "USD";


  useEffect(() => {
    const previousTitle = document.title;
    document.title = "invoice";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-3 py-4 sm:px-5 sm:py-6 lg:px-6 print:max-w-none print:space-y-0 print:p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/invoice" />}
        >
          <ArrowLeft />
          Back
        </Button>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href={`/invoice/${invoice.id}`} />}
          >
            <Pencil />
            Edit Invoice
          </Button>

          <Button className="cursor-pointer" onClick={() => window.print()}>
            <Printer />
            Print / Save as PDF
          </Button>
        </div>
      </div>


      <Card className="overflow-hidden print:overflow-visible print:rounded-none print:border-0 print:shadow-none print:ring-0">
        <CardContent className="space-y-8 p-6 sm:p-8 print:space-y-5 print:p-[10mm]">
          {/* header: logo + invoice meta */}
          <div className="print-avoid-break flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              {invoice.logoUrl && (
                <Image
                  src={invoice.logoUrl}
                  width={200}
                  height={200}
                  alt={invoice.fromBusinessName}

                />
              )}
            </div>

            <div className="shrink-0 space-y-3 sm:text-right">
              <div>
                <p className="text-base font-bold tracking-wide text-foreground">
                  Invoice
                </p>
                <p className="mt-1 text-xl font-bold break-all">
                  #{invoice.invoiceNumber}
                </p>
              </div>

              <div className="space-y-1 text-sm">
                <p>
                  <span className="font-semibold">Issue Date:</span>{" "}
                  {formatDate(invoice.issueDate)}
                </p>
                <p>
                  <span className="font-semibold">Due Date:</span>{" "}
                  {formatDate(invoice.dueDate)}
                </p>
              </div>

              <div className="flex items-center gap-2 sm:justify-end">
                <span className="text-sm font-semibold">Status:</span>
                <Badge
                  variant={statusVariant[invoice.status]}
                  className="h-6 capitalize"
                >
                  {invoice.status.toLowerCase()}
                </Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* invoice from + bill to — ek hi row me */}
          <div className="print-avoid-break grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-lg font-bold tracking-wide text-foreground">
                Invoice From
              </p>

              <div className="mt-3 space-y-1 text-sm">
                <p>
                  <span className="font-semibold">Company:</span>{" "}
                  {invoice.fromBusinessName}
                </p>
                {invoice.fromEmail && (
                  <p>
                    <span className="font-semibold">Email:</span>{" "}
                    {invoice.fromEmail ?? "-"}
                  </p>
                )}
                {invoice.fromPhone && (
                  <p>
                    <span className="font-semibold">Phone:</span>{" "}
                    {invoice.fromPhone ?? "-"}
                  </p>
                )}
                {invoice.fromAddress && (
                  <p>
                    <span className="font-semibold">Address:</span>{" "}
                    <span className="whitespace-pre-line">
                      {invoice.fromAddress ?? "-"}
                    </span>
                  </p>
                )}
                {invoice.fromTaxId && (
                  <p>
                    <span className="font-semibold">Tax ID:</span>{" "}
                    {invoice.fromTaxId ?? "-"}
                  </p>
                )}
              </div>
            </div>

            <div>
              <p className="text-lg font-bold tracking-wide text-foreground">
                Bill To
              </p>

              <div className="mt-3 space-y-1 text-sm">
                <p>
                  <span className="font-semibold">Client:</span>{" "}
                  {invoice.clientName}
                </p>
                {invoice.clientEmail && (
                  <p>
                    <span className="font-semibold">Email:</span>{" "}
                    {invoice.clientEmail ?? "-"}
                  </p>
                )}
                {invoice.clientPhone && (
                  <p>
                    <span className="font-semibold">Phone:</span>{" "}
                    {invoice.clientPhone ?? "-"}
                  </p>
                )}
                {invoice.clientAddress && (
                  <p>
                    <span className="font-semibold">Address:</span>{" "}
                    <span className="whitespace-pre-line">
                      {invoice.clientAddress ?? "-"}
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* items */}
          <div className="overflow-x-auto print:overflow-visible">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-48">Description</TableHead>
                  <TableHead className="text-center">Qty</TableHead>
                  <TableHead className="text-right">Unit Price</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {invoice.items.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="h-20 text-center text-muted-foreground"
                    >
                      No items added to this invoice
                    </TableCell>
                  </TableRow>
                ) : (
                  invoice.items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium whitespace-normal">
                        {item.description}
                      </TableCell>
                      <TableCell className="text-center">{item.qty}</TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatMoney(item.unitPrice, currency)}
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums">
                        {formatMoney(item.qty * Number(item.unitPrice), currency)}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* totals */}
          <div className="print-avoid-break flex justify-end">
            <div className="w-full max-w-xs space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium tabular-nums">
                  {formatMoney(invoice.subtotal, currency)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  Tax ({Number(invoice.taxPercent)}%)
                </span>
                <span className="font-medium tabular-nums">
                  {formatMoney(invoice.tax, currency)}
                </span>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <span className="font-semibold">Total Amount</span>
                <span className="text-lg font-bold tabular-nums">
                  {formatMoney(invoice.total, currency)}
                </span>
              </div>
            </div>
          </div>

          {/* signature + stamp */}
          <div className="print-avoid-break flex flex-col justify-between gap-6 pt-2 sm:flex-row sm:items-end">
            <p className="text-xs text-muted-foreground">
              Invoice generated on {formatDate(invoice.createdAt)}
            </p>

            <div className="flex items-end gap-6 sm:justify-end">
              {invoice.stampUrl && (
                <Image
                  src={invoice.stampUrl}
                  width={100}
                  height={100}
                  alt={invoice.fromBusinessName}
                />
              )}

              {(invoice.signatureUrl ||
                invoice.signatureName ||
                invoice.signatureTitle) && (
                  <div className="text-center">
                    {invoice.signatureUrl && (
                      <Image
                        src={invoice.signatureUrl}
                        width={100}
                        height={100}
                        alt={invoice.fromBusinessName}
                      />

                    )}
                    <div className="mt-1 min-w-40 border-t pt-1">
                      <p className="text-xs font-medium">
                        {invoice.signatureName}
                      </p>
                      {invoice.signatureTitle && (
                        <p className="text-xs text-muted-foreground">
                          {invoice.signatureTitle}
                        </p>
                      )}
                    </div>
                  </div>
                )}
            </div>
          </div>

          <div className="print-avoid-break flex items-center justify-center gap-2 border-t border-gray-300 pt-4 text-xs text-muted-foreground">
            <Image
                src="/favicon.png"
                alt="logo"
                className="object-contain"
                width={40}
                height={40}
              />
            <span>
              Powered by{" "}
              <span className="font-semibold text-foreground">InvoiceFlow</span>
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PreviewInvoice;