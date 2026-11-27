export const stadium = {
  name: "Bangla Boxing Stadium",
  location: "Patong, Phuket",
  address: "155/16 Phang Muang Sai Kor Rd., Patong, Phuket 83150, Thailand",
  phone: "+66 98 014 4264",
  phoneHref: "tel:+66980144264",
  email: "banglaboxingstadium.phuket@gmail.com",
  whatsapp: "https://wa.me/66980144264",
  map: "https://www.google.com/maps/dir/?api=1&destination=7.8920025%2C98.3008494",
  mapEmbed: "https://www.google.com/maps/embed?pb=%211m18%211m12%211m3%211d2161.0193226991328%212d98.3010983243994%213d7.891126218869137%212m3%211f0%212f0%213f0%213m2%211i1024%212i768%214f13.1%213m3%211m2%211s0x30503b89425dcf9d%3A0x2eaf6af1ddea097b%212sBangla+Boxing+Stadium%215e1%213m2%211sen%212sth%214v1755172074998%215m2%211sen%212sth",
  website: "https://banglaboxingstadium.com",
  start: "9:00 PM",
  doors: "8:00 PM",
};

export const ticketTypes = {
  standard: { name: "Stadium", seat: "Raised view of the ring", price: 1600 },
  vip: { name: "Ringside", seat: "Seats beside the ring", price: 2000 },
} as const;

export type TicketType = keyof typeof ticketTypes;
export type FightNight = { id: string; day: string; month: string; label: string; fullLabel: string };
export type Booking = { date: string; ticket: TicketType; quantity: number };

const bangkokClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Bangkok",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  hourCycle: "h23",
});

const dateLabel = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" });

const dateFormat = dateLabel({ weekday: "short", day: "numeric", month: "short" });
const fullDateFormat = dateLabel({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
const monthFormat = dateLabel({ month: "short" });

export function getPreviewNights(now = new Date(), count = 7): FightNight[] {
  const parts = Object.fromEntries(bangkokClock.formatToParts(now).map(({ type, value }) => [type, value]));
  const dayOffset = Number(parts.hour) >= 21 ? 1 : 0;

  return Array.from({ length: count }, (_, offset) => {
    const date = new Date(Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day) + dayOffset + offset));
    return {
      id: date.toISOString().slice(0, 10),
      day: String(date.getUTCDate()).padStart(2, "0"),
      month: monthFormat.format(date),
      label: dateFormat.format(date),
      fullLabel: fullDateFormat.format(date),
    };
  });
}

export function formatPrice(amount: number) {
  return `฿${amount.toLocaleString("en-GB")}`;
}
