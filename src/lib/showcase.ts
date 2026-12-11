export const BROWSE_CATEGORIES = ["Institutional & Organisational Collaborations", "Events & Campaign Projects", "Brand & Commercial Projects", "Technology & Innovation Projects", "Creative & Media Collaborations", "Selected Project Highlights"] as const;
export const RELATIONSHIP_TYPES = ["Strategic Partnership", "Institutional Collaboration", "Organisational Engagement", "Client Project", "Event Campaign", "Creative Design Project", "Technology Project", "Media Production Project"] as const;
export function isConfirmedRelationship(item: { status: string; publication_permission: boolean; verified: boolean; relationship_type: string }) {
  return item.status === "published" && item.publication_permission && item.verified && ["Strategic Partnership", "Institutional Collaboration"].includes(item.relationship_type);
}
export function canShowProject(item: { published: boolean; publication_permission: boolean }) { return item.published && item.publication_permission; }
export function matchesShowcaseCategory(item: { browse_category: string; featured: boolean }, category: string) {
  return category === "All" || (category === "Selected Project Highlights" ? item.featured : item.browse_category === category);
}