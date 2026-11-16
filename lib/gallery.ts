/** Public media records. Replace this source with published CMS records later.
 * Upload/editor/publishing requirements: docs/gallery-cms.md.
 */
type MediaBase = {
  id: string;
  title: string;
  category: string;
  source: string;
};
export type GalleryPhoto = MediaBase & {
  type: "photo";
  src: string;
  alt: string;
  width: number;
  height: number;
};
export type GalleryVideo = MediaBase & {
  type: "video";
  src: string;
  thumbnail: string;
};
export type GalleryMedia = GalleryPhoto | GalleryVideo;
const source = "https://banglaboxingstadium.com/";

export const galleryMedia: GalleryMedia[] = [
  { id: "high-kick", type: "photo", title: "In the middle of the action", category: "In the ring", src: "/media/kick.webp", alt: "Muay Thai fighters exchanging a high kick inside the ring", width: 1920, height: 1080, source },
  { id: "ringside", type: "photo", title: "Under the stadium lights", category: "In the ring", src: "/media/ring.webp", alt: "Muay Thai fighters exchanging strikes at close range", width: 320, height: 500, source },
  { id: "arena-wide", type: "photo", title: "A full house in Patong", category: "The stadium", src: "/media/wide.webp", alt: "A wide view of the boxing ring surrounded by spectators", width: 1920, height: 1080, source },
  { id: "wai-kru", type: "photo", title: "Before the opening bell", category: "Muay Thai traditions", src: "/media/wai-kru.webp", alt: "A fighter performing the Wai Kru ceremony in the ring", width: 1920, height: 1080, source },
  { id: "clinch", type: "photo", title: "Close-range exchanges", category: "In the ring", src: "/media/muay-thai-clinch.webp", alt: "Muay Thai fighters competing in a close-range clinch", width: 1920, height: 1080, source },
  { id: "interior", type: "photo", title: "Inside Bangla Boxing Stadium", category: "The stadium", src: "/media/stadium-interior.webp", alt: "The ring and tiered seating inside Bangla Boxing Stadium", width: 1920, height: 1280, source },
  { id: "crowd", type: "photo", title: "The fight night crowd", category: "The crowd", src: "/media/crowd.webp", alt: "Spectators watching a fight and filming from the stands", width: 240, height: 240, source },
  { id: "exterior", type: "photo", title: "Welcome to Bangla", category: "The stadium", src: "/media/stadium-exterior.webp", alt: "The illuminated exterior of Bangla Boxing Stadium at night", width: 1024, height: 576, source },
  { id: "fight-night", type: "photo", title: "Fight night in Phuket", category: "In the ring", src: "/media/fight-tonight.webp", alt: "Live Muay Thai action at Bangla Boxing Stadium", width: 1920, height: 1080, source },
  { id: "stands", type: "photo", title: "The view from the stands", category: "The stadium", src: "/media/arena.webp", alt: "The boxing ring seen from the spectator stands", width: 240, height: 240, source },
  { id: "visitors", type: "photo", title: "A night at the stadium", category: "The crowd", src: "/media/family-night.webp", alt: "A fight night at Bangla Boxing Stadium in Patong", width: 1920, height: 1080, source },
  { id: "highlights", type: "video", title: "A glimpse of fight night", category: "Fight highlights", src: "/media/hero.mp4", thumbnail: "/media/hero.webp", source },
];
