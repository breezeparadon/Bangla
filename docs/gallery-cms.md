# Gallery: draft and future uploads

## Current draft

- Route `/gallery/`; shared Header places Gallery immediately after Blog on desktop and mobile.
- Reuses Home's Poppins, red/black/white/Light Gray tokens, ContentHero and BookingCallout.
- `lib/gallery.ts` is the single typed public data source; `MediaGallery` receives serializable records and owns only viewing/filter state.
- Photos: native CSS masonry columns using intrinsic dimensions, lazy Next Image thumbnails, 9 items initially, View More adds 9. Filtering resets the visible limit; the lightbox navigates the currently loaded, filtered collection.
- Videos: 16:9 thumbnail only; a video element and its source are mounted only after a click. Closing/Escape unmounts the player and stops playback. No parallel players.
- Available seed assets: 11 existing project photos and the existing Home highlight clip (`hero.mp4`). Video View More appears automatically when a category contains more than 9 records; no duplicate clips are invented to fill the grid.
- Assets reuse the project's existing Bangla media set. Reference website: https://banglaboxingstadium.com/ and original Gallery: https://banglaboxingstadium.com/gallery/. Confirm original high-resolution files, ownership and categorization with the client before publication. The current ring image is 320×500; crowd and arena images are 240×240 and will look soft when enlarged.

## Proposed WordPress editing workflow (future phase)

1. Client signs in to the WordPress admin with a Gallery Editor role scoped to media and gallery records.
2. Upload a photo/video to Media Library or select an existing approved asset. For longer videos, use an approved hosted-video service with an allowlisted provider; never arbitrary embed HTML.
3. Create a Gallery Item with type, title, alt text for photos, category, asset, intrinsic dimensions, video thumbnail, optional caption/transcript, source/rights, display order, and draft/published status.
4. Require video thumbnail before publish. Create thumbnails, responsive image sizes and web-friendly video transcodes asynchronously; allow publishing only after processing finishes.
5. Preview, publish, reorder or unpublish items. The frontend reads only published records. Uploads are never exposed as a public visitor action.

### Data and pagination contract

Use a `gallery_item` custom post type and media-specific category taxonomy. Map public records to the discriminated `GalleryMedia` union in `lib/gallery.ts`; CMS IDs remain stable. A server-side WPGraphQL adapter should expose `type`, `category`, `first`, `after` filters, with `nodes`, `totalCount` and `pageInfo { endCursor, hasNextPage }`. Tabs/filter changes reset the cursor and cancel stale requests; View More appends unique IDs. Counts and categories come from published CMS records. Keep CMS credentials server-side; revalidate the public gallery after publish/unpublish. Switch `MediaGallery` from local slicing to cursor requests when the API is ready, including loading/retry states and focus on newly appended items.

### Upload and publishing controls

Decide size/duration limits with hosting capacity. Validate extension, MIME and decoded content on the server, enforce role/nonce checks, sanitize metadata, generate safe asset names, and reject unsupported/oversized files. Store original files plus optimized derivatives; use a CDN. Reserve dimensions to avoid shifts, lazy-load thumbnails, and fetch a player only on click. For spoken videos, provide captions/transcripts before publishing.

## Client decisions/assets needed

- Confirm photos and final category names, preferred ordering and the right to publish each asset.
- Supply high-resolution originals for the low-resolution ring/crowd/arena images.
- Supply additional approved video clips, poster frames, captions/transcripts and titles; currently one highlight clip is available.
- Choose self-hosted MP4 vs approved streaming provider; agree upload size, duration, storage and processing limits.
- Confirm Gallery Editor accounts, approval/publishing workflow and WordPress/WPGraphQL endpoint in the CMS phase.

## Review checklist

Photos/Videos switch without navigation; categories match selected media; switching tabs resets filters; View More appends and disappears at the end; photos open and navigate with buttons/arrow keys; Escape/backdrop/close restore focus; video loads only after click and stops on close; mobile layout has no horizontal overflow; Gallery is after Blog and links from Home/Footer; CTA opens booking.

## Draft verification

- Production build and TypeScript pass; `/gallery/` is statically generated.
- Inspected desktop 1440px and mobile 390px screenshots.
- Headless interaction checks pass for tab/filter changes, photo View More (9 → 11), lightbox keyboard navigation/Escape/focus restoration, video mounting only on click/removal on close, mobile menu ordering and booking CTA.
- No horizontal overflow at 390, 768, 1024, 1080, 1135 and 1440px.
- Video file responds with HTTP 206 and valid MP4 byte ranges. The headless test attaches the selected source and starts playback intent, but reports readyState 0 without a decode error; actual decoded playback remains to be verified in a normal browser. Native controls and a playback-error fallback are present.
- Gallery Hero action updated to “Fight Schedule” linking to `/fight-schedule/` per review.
