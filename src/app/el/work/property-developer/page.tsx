import type { Metadata } from "next";
import { ProjectView } from "@/components/project/ProjectView";
import { Footer } from "@/components/SiteFooter";
import { projectBySlug, projectPath } from "@/components/project/data";
import { pageMeta } from "@/lib/i18n";

const project = projectBySlug("property-developer");
const t = project.text.el;
export const metadata: Metadata = pageMeta("el", projectPath(project.slug), t.title, t.intro[0]);

export default function Page() {
  return (
    <>
      <ProjectView project={project} lang="el" />
      <Footer lang="el" />
    </>
  );
}
