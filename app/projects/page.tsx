import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ProjectsSection from "@/components/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected personal and academic software development projects by Malsha Prabhasara.",
};

export default function ProjectsPage() {
  return (
    <PageShell backHref="/">
      <div className="animate-enter">
        <ProjectsSection />
      </div>
    </PageShell>
  );
}
