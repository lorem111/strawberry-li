import type { Metadata } from "next";
import { SITE_URL } from "@/lib/links";

export interface SeoInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
}

export function createSeo({
  title,
  description,
  path,
  image = "/opengraph-image",
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: SeoInput): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const imageUrl = new URL(image, SITE_URL).toString();

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      type,
      url,
      siteName: "Strawberry",
      title,
      description,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && (modifiedTime ?? publishedTime)
        ? { modifiedTime: modifiedTime ?? publishedTime }
        : {}),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
