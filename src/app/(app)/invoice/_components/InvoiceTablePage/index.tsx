"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import InvoiceFilter from "./InvoiceFilter";
import InvoiceTable, { type Invoice } from "./InvoiceTable";

type Props = {
  invoices: Invoice[];
  initialSearch: string;
  initialStatus: string;
};

const InvoiceTablePage = ({ invoices, initialSearch, initialStatus }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState(initialStatus);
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
    total: invoices.length,
    paid: invoices.filter((i) => i.status === "PAID").length,
    unpaid: invoices.filter((i) => i.status === "UNPAID").length,
    drafts: invoices.filter((i) => i.status === "DRAFT").length,
    overdue: invoices.filter((i) => i.status === "OVERDUE").length,
  };

  return (
    <div className="space-y-6">
      <InvoiceFilter
        stats={stats}
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
        filteredCount={invoices.length}
      />
      <InvoiceTable
        invoices={invoices}
        onView={(inv) => router.push(`/invoice/${inv.id}`)}
      />
    </div>
  );
};

export default InvoiceTablePage;