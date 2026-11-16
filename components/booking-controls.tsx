"use client";

import { Minus, Plus } from "lucide-react";
import { guestLimit } from "@/lib/booking";

export function Quantity({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <div className="field flex items-center justify-between gap-1 px-1" role="group" aria-label="Number of guests">
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Remove one guest" className="grid size-11 shrink-0 place-items-center rounded-md hover:bg-mist disabled:cursor-default disabled:text-neutral-400 disabled:hover:bg-transparent">
        <Minus size={16} aria-hidden="true" />
      </button>
      <output aria-label="Guests" className="min-w-[1ch] text-center font-semibold tabular-nums">{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= guestLimit} aria-label="Add one guest" className="grid size-11 shrink-0 place-items-center rounded-md hover:bg-mist disabled:cursor-default disabled:text-neutral-400 disabled:hover:bg-transparent">
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
