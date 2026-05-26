import { MetadataRoute } from "next";
import { SERVICE_CATEGORIES, BLOG_POSTS, SERVICE_AREAS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://proconcretelevelingofhouston.com";

  const staticPages = [
    { path: "", priority: 1.0, changeFreq: "weekly" as const },
    { path: "/about", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/services", priority: 0.9, changeFreq: "weekly" as const },
    { path: "/reviews", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/service-areas", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/faq", priority: 0.8, changeFreq: "weekly" as const },
    { path: "/blog", priority: 0.7, changeFreq: "weekly" as const },
    { path: "/privacy-policy", priority: 0.3, changeFreq: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFreq: "yearly" as const },
  ];

  const serviceCategoryPages = SERVICE_CATEGORIES.map((cat) => ({
    url: `${baseUrl}/services/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const subServicePages = SERVICE_CATEGORIES.flatMap((cat) =>
    cat.services
      ? cat.services.map((svc) => ({
          url: `${baseUrl}/services/${cat.slug}/${svc.slug}`,
          lastModified: new Date(),
          changeFrequency: "weekly" as const,
          priority: 0.7,
        }))
      : []
  );

  const blogPages = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const areaPages = SERVICE_AREAS.map((area) => ({
    url: `${baseUrl}/service-areas#${area.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const staticSitemaps = staticPages.map((page) => ({
    url: `${baseUrl}${page.path}`,
    lastModified: new Date(),
    changeFrequency: page.changeFreq,
    priority: page.priority,
  }));

  return [
    ...staticSitemaps,
    ...serviceCategoryPages,
    ...subServicePages,
    ...blogPages,
    ...areaPages,
  ];
}
