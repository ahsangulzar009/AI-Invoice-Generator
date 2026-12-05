"use client";

import { Filter, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props = {
  stats: { total: number; paid: number; unpaid: number; drafts: number; overdue: number };
  search: string;
  onSearchChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  filteredCount?: number;
};

const STATUS_OPTIONS = [
  { value: "ALL", label: "All Statuses" },
  { value: "PAID", label: "Paid", color: "bg-emerald-500" },
  { value: "UNPAID", label: "Unpaid", color: "bg-amber-500" },
  { value: "OVERDUE", label: "Overdue", color: "bg-red-500" },
  { value: "DRAFT", label: "Draft", color: "bg-slate-400" },
];

const InvoiceFilters = ({
  stats = { total: 0, paid: 0, unpaid: 0, drafts: 0, overdue: 0 },
  search,
  onSearchChange,
  status,
  onStatusChange,
  filteredCount = 0,
}: Props) => {
  const items = [
    { label: "Total Invoices", value: stats.total },
    { label: "Paid", value: stats.paid },
    { label: "Unpaid", value: stats.unpaid },
    { label: "Drafts", value: stats.drafts },
    { label: "Overdue", value: stats.overdue },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {items.map((item) => (
          <Card key={item.label}>
            <CardContent className="space-y-1">
              <div className="text-2xl font-bold">{item.value}</div>
              <div className="text-sm text-muted-foreground">{item.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <Filter className="size-5" />
            </div>
            <CardTitle>Filters & Search</CardTitle>
          </div>
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold">{filteredCount}</span> of{" "}
            {stats.total} invoices
          </p>
        </CardHeader>

        <CardContent className="grid gap-4 md:grid-cols-[1fr_200px]">
          <div className="space-y-2">
            <label className="text-sm font-medium">Search Invoices</label>
            <div className="relative">
              <Search className="absolute left-3 top-6 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by client, invoice ID, email..."
                className="pl-9 mt-2"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Status</label>

            <Select
              value={status}
              onValueChange={(value) => onStatusChange(value ?? "All")}
            >
              <SelectTrigger className="w-full mt-2 h-10">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    className="cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      {option.color && (
                        <span className={`size-2.5 rounded-full ${option.color}`} />
                      )}
                      <span>{option.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InvoiceFilters;