import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking-flow";
import { getBookingNights, selectionFromQuery, type BookingQuery } from "@/lib/booking";

const title = "Checkout | Bangla Boxing Stadium";
const description = "Review your Bangla Boxing Stadium fight night, ticket selection and contact details in the booking preview.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<BookingQuery> }) {
  const query = await searchParams;
  const nights = getBookingNights();
  const selection = selectionFromQuery(query, nights);
  return <BookingFlow key={JSON.stringify(selection)} nights={nights} selection={selection} mode="checkout" unavailable={query.date !== undefined && !selection} />;
}
