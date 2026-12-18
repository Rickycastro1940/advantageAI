import type { Metadata } from "next";
import { site } from "./site";

/**
 * Social share image. A compressed 1200×630 JPEG so link previews stay under 1 MB.
 * On-page photos are left at their original quality.
 */
export const shareImage = {
  url: "/images/og-share.jpg",
  width: 1200,
  height: 630,
  alt: "Illustrative South Florida home from the Advantage AI Solutions listing workflow",
} as const;

type ShareImage = {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
};

/**
 * Title, description, canonical URL, and the Open Graph / Twitter tags for one page.
 * A page that sets `openGraph` replaces the root object, so each page includes the
 * shared site name, type, and share image along with its own title and URL.
 */
export function pageMetadata({
  title,
  description,
  path,
  absolute = false,
  image = shareImage,
}: {
  title: string;
  description: string;
  path: string;
  /** Use `title` as the full document title instead of the site title template. */
  absolute?: boolean;
  image?: ShareImage;
}): Metadata {
  const socialTitle = absolute ? title : `${title} | ${site.name}`;
  const images = [image];
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      url: path,
      title: { absolute: socialTitle },
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: { absolute: socialTitle },
      description,
      images,
    },
  };
}
