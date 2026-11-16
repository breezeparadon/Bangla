import { UpcomingFightNights } from "@/components/upcoming-fight-nights";
import { redirect } from "next/navigation";
import { BookingExperience } from "@/components/booking-experience";
import { HomeSections } from "@/components/home-sections";
import { SiteFooter } from "@/components/site-footer";
import { checkoutPath, getBookingNights, schedulePath } from "@/lib/booking";

export default async function Home({ searchParams }: { searchParams: Promise<{ preview?: string | string[] }> }) {
  const { preview } = await searchParams;
  if (preview === "schedule") redirect(schedulePath);
  if (preview === "cart") redirect(checkoutPath);
  const nights = getBookingNights();

  return (
    <>
      <BookingExperience nights={nights}><UpcomingFightNights nights={nights.slice(0, 7)} /><HomeSections /></BookingExperience>
      <SiteFooter />
    </>
  );
}
