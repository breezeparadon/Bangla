import type { Metadata } from "next";
import { connection } from "next/server";
import { CartView } from "@/components/cart-view";
import { getBookingNights } from "@/lib/booking";

const title = "Cart | Bangla Boxing Stadium";
const description = "Review your Bangla Boxing Stadium fight night tickets before checkout.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" }, robots: { index: false } };

export default async function CartPage() {
  await connection();
  return <CartView nights={getBookingNights()} />;
}
