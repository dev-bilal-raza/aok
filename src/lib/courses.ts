import "server-only";
import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { isDemoEnabled } from "./config";
import { previewCourses } from "./preview-fixture";
import type { CatalogueResult, Course, CourseModule } from "./types";

export function validateLocalImagePath(path: string | null): string | null {
  if (!path) return null;
  if (!/^\/images\/[A-Za-z0-9._/-]+\.(?:png|jpe?g|webp|avif)$/.test(path)) return null;
  if (path.includes("..")) return null;
  return path;
}

/** The owner edits this JSON by hand, so drop anything the page could not render. */
function normalizeModules(value: unknown): CourseModule[] | null {
  if (!Array.isArray(value)) return null;
  const modules = value.flatMap((entry): CourseModule[] => {
    const { title, topics } = (entry ?? {}) as { title?: unknown; topics?: unknown };
    if (typeof title !== "string" || !title.trim() || !Array.isArray(topics)) return [];
    return [{ title, topics: topics.filter((topic): topic is string => typeof topic === "string") }];
  });
  return modules.length ? modules : null;
}

export const getCatalogue = cache(async (): Promise<CatalogueResult> => {
  if (isDemoEnabled()) return { status: "ok", courses: previewCourses, isDemo: true };

  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !key) {
    return { status: "missing_config", courses: [], isDemo: false };
  }

  try {
    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await supabase
      .from("courses")
      // "*" keeps the site working if the code deploys before a column migration runs.
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("title", { ascending: true });
    if (error) return { status: "database_error", courses: [], isDemo: false };
    if (!data || data.length === 0) return { status: "empty", courses: [], isDemo: false };
    const courses = (data as Course[]).map((course) => ({ ...course, modules: normalizeModules(course.modules) }));
    return { status: "ok", courses, isDemo: false };
  } catch {
    return { status: "database_error", courses: [], isDemo: false };
  }
});

export async function getCourse(slug: string): Promise<{ status: "ok"; course: Course; isDemo: boolean } | { status: "not_found" } | { status: "database_error" } | { status: "missing_config" } | { status: "empty" }> {
  const catalogue = await getCatalogue();
  if (catalogue.status === "database_error") return { status: "database_error" };
  if (catalogue.status === "missing_config") return { status: "missing_config" };
  if (catalogue.status === "empty") return { status: "empty" };
  const course = catalogue.courses.find((item) => item.slug === slug);
  if (!course) return { status: "not_found" };
  return { status: "ok", course, isDemo: catalogue.isDemo };
}
