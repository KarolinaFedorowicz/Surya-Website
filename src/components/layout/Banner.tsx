import Link from "next/link";
import { announcement } from "@content/announcement";

/**
 * The announcement bar. Fixed directly below the header, on every page,
 * always solid — unlike the header it never goes transparent, because it
 * carries no imagery behind it to read against.
 *
 * Gilded Gold ground + Aubergine text, so a restock notice stands out from
 * the Sand Paper page beneath it; Gilda Display per the brief, sized at --text-caption rather
 * than a display size — this is persistent chrome, not a headline, and the
 * type scale's own rule reserves the display face for "large and rare."
 */
export default function Banner() {
  return (
    <div
      className="bg-gilded-gold text-aubergine-ink fixed inset-x-0 z-40 flex items-center justify-center px-[var(--gutter)]"
      style={{ top: "var(--header-h)", height: "var(--banner-h)" }}
    >
      <p className="font-display text-caption tracking-caption text-center uppercase">
        {announcement.href ? (
          <Link
            href={announcement.href}
            className="underline-offset-4 hover:underline"
          >
            {announcement.message}
          </Link>
        ) : (
          announcement.message
        )}
      </p>
    </div>
  );
}
