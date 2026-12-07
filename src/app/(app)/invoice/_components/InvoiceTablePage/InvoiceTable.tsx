"use client";

import { Eye, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useRouter } from "next/navigation";

export type Invoice = {
  id: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string | null;
  clientName: string;
  clientEmail: string | null;
  currency: string;
  status: "DRAFT" | "UNPAID" | "PAID" | "OVERDUE";
  total: string;
  createdAt: string;
};

type Props = {
  invoices?: Invoice[];
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  onDelete?: (invoice: Invoice) => void;
};

const statusVariant = {
  PAID: "default",
  UNPAID: "secondary",
  OVERDUE: "destructive",
  DRAFT: "outline",
} as const;

const formatCurrency = (amount: string, currency = "USD") => {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(
      Number(amount)
    );
  } catch {
    return `${currency} ${amount}`;
  }
};

const formatDate = (date: string | null) => {
  if (!date) return "—";
  const d = new Date(date);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const InvoiceTable = ({
  invoices = [],
  selectedIds = [],
  onSelectionChange,
  onDelete,
}: Props) => {
  const router = useRouter()
  const selected = new Set(selectedIds);
  const allSelected =
    invoices.length > 0 && invoices.every((inv) => selected.has(inv.id));

  const toggleAll = (checked: boolean) => {
    onSelectionChange?.(checked ? invoices.map((inv) => inv.id) : []);
  };

  const toggleOne = (id: string) => {
    onSelectionChange?.(
      selected.has(id)
        ? selectedIds.filter((x) => x !== id)
        : [...selectedIds, id],
    );
  };

  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10 pl-4">
              <input
                type="checkbox"
                aria-label="Select all invoices"
                className="size-4 cursor-pointer accent-primary align-middle"
                checked={allSelected}
                onChange={(e) => toggleAll(e.target.checked)}
              />
            </TableHead>
            <TableHead>Invoice #</TableHead>
            <TableHead>Client</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Issue Date</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {invoices.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                No invoices found
              </TableCell>
            </TableRow>
          ) : (
            invoices.map((inv) => (
              <TableRow
                key={inv.id}
                data-state={selected.has(inv.id) ? "selected" : undefined}
              >
                <TableCell className="pl-4">
                  <input
                    type="checkbox"
                    aria-label={`Select ${inv.invoiceNumber}`}
                    className="size-4 cursor-pointer accent-primary align-middle"
                    checked={selected.has(inv.id)}
                    onChange={() => toggleOne(inv.id)}
                  />
                </TableCell>
                <TableCell className="font-medium">{inv.invoiceNumber}</TableCell>
                <TableCell>
                  <div className="font-medium">{inv.clientName}</div>
                  <div className="text-xs text-muted-foreground">
                    {inv.clientEmail ?? "—"}
                  </div>
                </TableCell>
                <TableCell className="font-medium">
                  {formatCurrency(inv.total, inv.currency)}
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant[inv.status]} className="capitalize">
                    {inv.status}
                  </Badge>
                </TableCell>
                <TableCell>{formatDate(inv.issueDate)}</TableCell>
                <TableCell>{formatDate(inv.dueDate)}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Actions for ${inv.invoiceNumber}`}
                          className="cursor-pointer"
                        />
                      }
                    >
                      <MoreVertical className="size-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40 pb-3 pt-2 pl-2">
                      <DropdownMenuItem onClick={() => router.push(`/invoice/${inv.id}/preview`)} className="cursor-pointer">
                        <Eye /> Preview
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => router.push(`/invoice/${inv.id}`)} className="cursor-pointer">
                        <Pencil /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        variant="destructive"
                        onClick={() => onDelete?.(inv)}
                        className="cursor-pointer"
                      >
                        <Trash2 /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default InvoiceTable;