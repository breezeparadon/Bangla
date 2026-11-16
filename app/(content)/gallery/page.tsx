import type { Metadata } from "next";
import Link from "next/link";
import { schedulePath } from "@/lib/booking";
import { BookingCallout } from "@/components/booking-callout";
import { ContentHero } from "@/components/content-hero";
import { MediaGallery } from "@/components/media-gallery";
import { galleryMedia } from "@/lib/gallery";

const title = "Gallery | Bangla Boxing Stadium";
const description = "Explore photos and videos from Bangla Boxing Stadium. See live Muay Thai, the crowd and the arena before your fight night in Patong, Phuket.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };

export default function GalleryPage() {
  return (
    <>
      <ContentHero section="Inside Bangla" title="Fight night, up close." description="The action in the ring. The energy in the stands. Explore a night of live Muay Thai in Patong, Phuket." image={{ src: "/media/wide.webp", alt: "A full arena surrounding the boxing ring at Bangla Boxing Stadium", width: 1920, height: 1080 }}>
        <Link href={schedulePath} prefetch={false} className="button button-primary">Fight Schedule</Link>
      </ContentHero>
      <MediaGallery media={galleryMedia} />
      <BookingCallout />
    </>
  );
}
