import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import ContentImage from "./ContentImage";
import { getProjectImage, getProjectImageAlt, PROJECT_KIND_LABELS, type Project } from "@/lib/content";

export default function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <Link to={`/portfolio/${project.slug}`} className="project-card group block h-full">
      <div className={`image-frame rounded-lg border border-border ${featured ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
        <ContentImage src={getProjectImage(project)} alt={getProjectImageAlt(project)} className="h-full w-full object-cover" />
        <span className="project-open" aria-hidden="true">View project <ArrowUpRight className="h-4 w-4" /></span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-gold">{project.project_type} · {PROJECT_KIND_LABELS[project.project_kind] || "Project"}</div>
          <h3 className="mt-2 font-display text-xl transition-colors group-hover:text-gold">{project.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{project.summary || project.description}</p>
        </div>
        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-gold transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
