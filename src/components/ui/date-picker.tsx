"use client";

import * as React from "react";
import { format } from "date-fns";
import { ChevronDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const pad = (n: number) => String(n).padStart(2, "0");
const DEFAULT_TIME = "10:30";

type DatePickerTimeProps = {
  id: string;
  value?: string | null; // ISO string (form value)
  onChange: (value: string | null) => void;
  onBlur?: () => void;
  invalid?: boolean;
  nullable?: boolean;
};

export function DatePickerTime({
  id,
  value,
  onChange,
  onBlur,
  invalid,
  nullable,
}: DatePickerTimeProps) {
  const [open, setOpen] = React.useState(false);

  const parsed = value ? new Date(value) : undefined;
  const date = parsed && !isNaN(parsed.getTime()) ? parsed : undefined;
  const time = date
    ? `${pad(date.getHours())}:${pad(date.getMinutes())}`
    : DEFAULT_TIME;

  const emit = (d: Date | undefined, t: string) => {
    if (!d) {
      onChange(nullable ? null : "");
      return;
    }
    const [h, m] = (t || DEFAULT_TIME).split(":").map(Number);
    const next = new Date(d);
    next.setHours(h || 0, m || 0, 0, 0);
    onChange(next.toISOString());
  };

  return (
    <div className="flex gap-2">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              type="button"
              variant="outline"
              id={id}
              aria-invalid={invalid}
              onBlur={onBlur}
              className="min-w-0 flex-1 justify-between font-normal"
            >
              <span className="truncate">
                {date ? format(date, "PPP") : "Select date"}
              </span>
              <ChevronDownIcon data-icon="inline-end" />
            </Button>
          }
        />
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            captionLayout="dropdown"
            defaultMonth={date}
            onSelect={(d) => {
              emit(d, time);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>

      <Input
        type="time"
        aria-label="Time"
        value={time}
        disabled={!date}
        aria-invalid={invalid}
        onChange={(e) => emit(date, e.target.value)}
        onBlur={onBlur}
        className="w-28 shrink-0 appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
      />
    </div>
  );
}