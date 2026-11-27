import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking-flow";
import { TicketAbout } from "@/components/ticket-about";
import { TicketTerms } from "@/components/ticket-terms";
import { getBookingNights, selectionFromQuery, type BookingQuery } from "@/lib/booking";

const title = "Book Tickets | Bangla Boxing Stadium";
const description = "Choose a fight night in Phuket and compare Stadium and Ringside tickets for Bangla Boxing Stadium.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };

export default async function BookTicketPage({ searchParams }: { searchParams: Promise<BookingQuery> }) {
  const query = await searchParams;
  const nights = getBookingNights();
  const selection = selectionFromQuery(query, nights);
  return (
    <>
      <BookingFlow key={JSON.stringify(selection)} nights={nights} selection={selection} mode="booking" unavailable={query.date !== undefined && !selection} />
      <TicketAbout />
      <TicketTerms />
    </>
  );
}
