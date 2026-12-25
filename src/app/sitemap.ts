import type { MetadataRoute } from "next";
import { getCatalogue } from "@/lib/courses";
import { getSiteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const { courses } = await getCatalogue();
  return ["", "/courses", "/campus", "/about", ...courses.map((course) => `/courses/${course.slug}`)].map((path) => ({ url: `${base}${path}` }));
}
