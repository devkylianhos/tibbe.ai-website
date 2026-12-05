import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://tibbe.ai",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://tibbe.ai/webshops",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: "https://tibbe.ai/websites", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://tibbe.ai/automatisering", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://tibbe.ai/launch", changeFrequency: "monthly", priority: 0.5 },
    { url: "https://tibbe.ai/privacy", changeFrequency: "yearly", priority: 0.3 },
    { url: "https://tibbe.ai/voorwaarden", changeFrequency: "yearly", priority: 0.3 },
    { url: "https://tibbe.ai/cookies", changeFrequency: "yearly", priority: 0.3 },
  ];
}
