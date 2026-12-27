import Link from "next/link";
import { Button } from "@dohun0310/components/button";
import type { Metadata } from "next";
import { resume } from "@/lib/data/resume";
import PrintButton from "@/components/print-button";
import Detail from "@/components/project-detail/detail";
import PageShell from "@/components/page-shell";

export const metadata: Metadata = {
  title: "프로젝트 모아보기",
};

export default function ProjectsPrintPage() {
  const { projects } = resume;

  return (
    <PageShell>
      <nav aria-label="페이지 메뉴" className="print-hidden fixed right-4 top-4 z-50 flex gap-2">
        <Button asChild variant="ghost" className="h-auto rounded-lg border border-gray-200 bg-white text-gray-700 shadow-lg transition-colors hover:bg-gray-100 hover:text-gray-700 focus-visible:ring-2 focus-visible:ring-ring dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-gray-300">
          <Link href="/">메인으로</Link>
        </Button>
        <PrintButton />
      </nav>

      <main className="mx-auto flex w-full max-w-3xl flex-col gap-16 px-4 py-16 sm:px-6 lg:py-24">
        {projects.map((project) => (
          <article key={project.slug} className="projects-print-item">
            <Detail project={project} eagerImages />
          </article>
        ))}
      </main>
    </PageShell>
  );
}
