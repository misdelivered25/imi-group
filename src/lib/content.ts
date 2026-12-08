import type { Database } from "@/integrations/supabase/types";
import { divisionImages } from "@/data/divisions";

export type Project = Database["public"]["Tables"]["projects"]["Row"];
export type Partnership = Database["public"]["Tables"]["partnerships"]["Row"];
export type InsightArticle = Database["public"]["Tables"]["insights_articles"]["Row"];

export const PROJECT_KIND_LABELS: Record<string, string> = {
  selected_work: "Selected work",
  internal_product: "IMI product",
  concept: "Concept",
};

export function getProjectImage(project: Pick<Project, "cover_image_url" | "division">) {
  if (project.cover_image_url) return project.cover_image_url;
  if (project.division === "IMI Media") return divisionImages.media;
  if (project.division === "IMI Design") return divisionImages.design;
  return divisionImages.technologies;
}

export function getProjectImageAlt(project: Pick<Project, "image_alt" | "name">) {
  return project.image_alt || `${project.name} project preview`;
}

export function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90);
}

export function formatPublishedDate(value: string | null) {
  if (!value) return "Unscheduled";
  return new Intl.DateTimeFormat("en-ZW", { day: "numeric", month: "long", year: "numeric" }).format(new Date(value));
}

export const INSIGHT_CATEGORIES = ["Technology", "Business", "Media", "Design", "Innovation", "Company News"];
export const ENQUIRY_SERVICES = ["IMI Technologies", "IMI Media", "IMI Design", "Partnerships", "General Enquiry", "Other"];
