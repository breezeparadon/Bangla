import { notFound, redirect } from "next/navigation";
import { bookingPath, bookingUrl, getBookingNights, selectionFromQuery } from "@/lib/booking";

export default async function FightDatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const selection = selectionFromQuery({ date: slug }, getBookingNights());
  if (!selection) notFound();
  redirect(bookingUrl(bookingPath, selection));
}
