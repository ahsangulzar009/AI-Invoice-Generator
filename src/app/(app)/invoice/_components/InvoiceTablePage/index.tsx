"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { invoiceApi } from "@/lib/invoiceApiCall";
import type { InvoiceStatus } from "@/lib/invoice/actions/invoice/updateInvoiceStatus";
import InvoiceFilter from "./InvoiceFilter";
import InvoiceTable, { type Invoice } from "./InvoiceTable";
import DeleteInvoiceDialog from "./DeleteInvoiceDialog";

type Props = {
  invoices: Invoice[];
  initialSearch: string;
  initialStatus: string;
  page: number;
  totalPages: number;
  total: number;
};

const STATUS_OPTIONS: { value: InvoiceStatus; label: string; className: string }[] = [
  {
    value: "DRAFT",
    label: "Draft",
    className: "border-border text-muted-foreground hover:bg-muted hover:text-foreground",
  },
  {
    value: "UNPAID",
    label: "Unpaid",
    className: "border-amber-300 text-amber-700 hover:bg-amber-50 hover:text-amber-800",
  },
  {
    value: "PAID",
    label: "Paid",
    className: "border-primary/40 text-primary hover:bg-primary/10 hover:text-primary",
  },
  {
    value: "OVERDUE",
    label: "Overdue",
    className: "border-red-300 text-red-700 hover:bg-red-50 hover:text-red-800",
  },
];

const InvoiceTablePage = ({
  invoices,
  initialSearch,
  initialStatus,
  page,
  totalPages,
  total,
}: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState(initialStatus);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [updating, setUpdating] = useState<InvoiceStatus | null>(null);
  const first = useRef(true);


  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = setTimeout(() => {
      const p = new URLSearchParams();
      if (search.trim()) p.set("search", search.trim());
      if (status !== "all") p.set("status", status);
      const qs = p.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname);
    }, 400);
    return () => clearTimeout(t);
  }, [search, status, pathname, router]);

  const stats = {
    total,
    paid: invoices.filter((i) => i.status === "PAID").length,
    unpaid: invoices.filter((i) => i.status === "UNPAID").length,
    drafts: invoices.filter((i) => i.status === "DRAFT").length,
    overdue: invoices.filter((i) => i.status === "OVERDUE").length,
  };

  const selectedInvoices = invoices.filter((i) => selectedIds.includes(i.id));
  const deleteLabel =
    selectedInvoices.length === 1
      ? selectedInvoices[0].invoiceNumber
      : `${selectedIds.length} invoices`;

  const changeStatus = async (status: InvoiceStatus) => {
    setUpdating(status);
    const { data } = await invoiceApi.updateInvoiceStatus({ ids: selectedIds, status });
    setUpdating(null);

    if (!data || !data.success) {
      toast.error(data?.message ?? "Failed to update invoice status");
      return;
    }

    toast.success(data.message);
    setSelectedIds([]);
    router.refresh();
  };

  const goToPage = (next: number) => {
    const p = new URLSearchParams();
    if (search.trim()) p.set("search", search.trim());
    if (status !== "all") p.set("status", status);
    if (next > 1) p.set("page", String(next));

    const qs = p.toString();
    setSelectedIds([]);
    router.replace(qs ? `${pathname}?${qs}` : pathname);
  };

  return (
    <div className="space-y-6 pb-8 sm:pb-12">
      <InvoiceFilter
        stats={stats}
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
        filteredCount={invoices.length}
      />

      {selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-muted/40 px-4 py-2">
          <p className="mr-auto text-sm font-medium">
            {selectedIds.length} invoice{selectedIds.length > 1 ? "s" : ""} selected
          </p>

          {STATUS_OPTIONS.map((option) => (
            <Button
              key={option.value}
              variant="outline"
              className={`cursor-pointer ${option.className}`}
              disabled={updating !== null}
              onClick={() => changeStatus(option.value)}
            >
              {updating === option.value && <Loader2 className="animate-spin" />}
              {option.label}
            </Button>
          ))}

          <Button
            variant="destructive"
            size="sm"
            className="cursor-pointer"
            disabled={updating !== null}
            onClick={() => setConfirmOpen(true)}
          >
            <Trash2 />
            Delete
          </Button>
        </div>
      )}

      <InvoiceTable
        invoices={invoices}
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        onView={(inv) => router.push(`/invoice/${inv.id}`)}
        onDelete={(inv) => {
          setSelectedIds([inv.id]);
          setConfirmOpen(true);
        }}
      />

      <DeleteInvoiceDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        ids={selectedIds}
        label={deleteLabel}
        onDeleted={() => setSelectedIds([])}
      />

      {total > 0 && (
        <div className="flex items-center justify-center gap-2  px-4 pb-3 sm:justify-end">
          <Button
            variant="outline"
            size="sm"
            className="h-9 cursor-pointer gap-1 px-3"
            disabled={page <= 1}
            onClick={() => goToPage(page - 1)}
          >
            <ChevronLeft className="size-4" />
            Previous
          </Button>

          <span className="rounded-md bg-muted px-3 py-1.5 text-sm font-medium tabular-nums text-foreground">
            {page} / {totalPages}
          </span>

          <Button
            variant="outline"
            size="sm"
            className="h-9 cursor-pointer gap-1 px-3"
            disabled={page >= totalPages}
            onClick={() => goToPage(page + 1)}
          >
            Next
            <ChevronRight className="size-4" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default InvoiceTablePage;