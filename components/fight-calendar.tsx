"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { FightNight } from "@/lib/stadium";

const monthTitle = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function shiftMonth(month: string, offset: number) {
  const date = new Date(`${month}-01T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + offset);
  return date.toISOString().slice(0, 7);
}

export function FightCalendar({ nights, selected, onSelect, compact = false }: {
  nights: FightNight[];
  selected: string;
  onSelect: (date: string) => void;
  compact?: boolean;
}) {
  const [month, setMonth] = useState(selected.slice(0, 7));
  const first = new Date(`${month}-01T00:00:00Z`);
  const firstOffset = (first.getUTCDay() + 6) % 7;
  const followingMonth = shiftMonth(month, 1);
  const days = new Date(new Date(`${followingMonth}-01T00:00:00Z`).getTime() - 86400000).getUTCDate();
  const numberOfWeeks = Math.ceil((firstOffset + days) / 7);
  const available = new Map(nights.map((night) => [night.id, night]));

  return (
    <div className={`rounded-xl border border-neutral-200 p-3 ${compact ? "" : "sm:p-5"}`}>
      <div className="flex items-center justify-between gap-2">
        <button type="button" aria-label="Previous month" disabled={month <= nights[0].id.slice(0, 7)} onClick={() => setMonth(shiftMonth(month, -1))} className="icon-button border-neutral-200 hover:bg-mist disabled:opacity-35"><ChevronLeft size={19} aria-hidden="true" /></button>
        <p aria-live="polite" className="text-center text-sm font-bold sm:text-lg">{monthTitle.format(first)}</p>
        <button type="button" aria-label="Next month" disabled={month >= nights.at(-1)!.id.slice(0, 7)} onClick={() => setMonth(followingMonth)} className="icon-button border-neutral-200 hover:bg-mist disabled:opacity-35"><ChevronRight size={19} aria-hidden="true" /></button>
      </div>
      <table className="mt-4 w-full table-fixed text-center">
        <caption className="sr-only">Fight nights in {monthTitle.format(first)}</caption>
        <thead><tr>{weekdays.map((day) => <th key={day} scope="col" className="pb-2 text-[0.65rem] font-semibold text-neutral-600 sm:text-xs">{day}</th>)}</tr></thead>
        <tbody>
          {Array.from({ length: numberOfWeeks }, (_, week) => (
            <tr key={week}>
              {weekdays.map((day, index) => {
                const number = week * 7 + index - firstOffset + 1;
                if (number < 1 || number > days) return <td key={day} />;
                const date = `${month}-${String(number).padStart(2, "0")}`;
                const night = available.get(date);
                const chosen = selected === date;
                return (
                  <td key={day} className="py-0.5">
                    {night
                      ? <button type="button" aria-label={night.fullLabel} aria-pressed={chosen} onClick={() => onSelect(date)} className="mx-auto grid h-11 w-full place-items-center rounded-md font-semibold">
                          <span className={`grid aspect-square w-8 max-w-full place-items-center rounded-full border text-xs transition-colors sm:w-9 sm:text-sm ${chosen ? "border-brand bg-brand text-white" : "border-brand/50 bg-red-50 text-brand hover:border-brand hover:bg-red-100"}`}>{number}</span>
                        </button>
                      : <span className="mx-auto grid h-11 w-full place-items-center text-xs text-neutral-400 sm:text-sm" aria-label={`${number}, unavailable`}>{number}</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-neutral-200 pt-3 text-xs text-neutral-600">
        <span className="flex items-center gap-1.5"><span className="size-3 rounded-full border border-brand/50 bg-red-50" aria-hidden="true" /> Fight night</span>
        <span className="flex items-center gap-1.5"><span className="size-3 rounded-full bg-brand" aria-hidden="true" /> Selected</span>
        <span>Phuket time</span>
      </div>
    </div>
  );
}
