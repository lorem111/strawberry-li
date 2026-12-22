import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { ALTERNATIVES } from "@/lib/alternatives";
import { SITE_URL } from "@/lib/links";

const BRAND_GUIDES = [
  "samsung",
  "xiaomi",
  "pixel",
  "oneplus",
  "nothing",
  "motorola",
] as const;

const ROUTE_DATES = {
  home: new Date("2026-12-22"),
  pro: new Date("2026-12-22"),
  christmas: new Date("2026-12-22"),
  voices: new Date("2026-12-22"),
  download: new Date("2026-12-22"),
  replaceAssistant: new Date("2026-12-22"),
  carMode: new Date("2026-12-22"),
  noLogin: new Date("2026-12-22"),
  alternatives: new Date("2026-12-22"),
  getStarted: new Date("2026-12-22"),
  blog: new Date("2026-12-22"),
  privacy: new Date("2026-12-22"),
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: ROUTE_DATES.home,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/pro`,
      lastModified: ROUTE_DATES.pro,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/christmas-2026`,
      lastModified: ROUTE_DATES.christmas,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/voices`,
      lastModified: ROUTE_DATES.voices,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/download`,
      lastModified: ROUTE_DATES.download,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/replace-google-assistant`,
      lastModified: ROUTE_DATES.replaceAssistant,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...BRAND_GUIDES.map((brand) => ({
      url: `${SITE_URL}/replace-google-assistant/${brand}`,
      lastModified: ROUTE_DATES.replaceAssistant,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: `${SITE_URL}/car-mode-voice-ai`,
      lastModified: ROUTE_DATES.carMode,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/voice-assistant-without-login`,
      lastModified: ROUTE_DATES.noLogin,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/alternatives`,
      lastModified: ROUTE_DATES.alternatives,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...ALTERNATIVES.map((a) => ({
      url: `${SITE_URL}/alternatives/${a.slug}`,
      lastModified: ROUTE_DATES.alternatives,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: `${SITE_URL}/get-started`,
      lastModified: ROUTE_DATES.getStarted,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: ROUTE_DATES.blog,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: ROUTE_DATES.privacy,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const blogUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...blogUrls];
}
