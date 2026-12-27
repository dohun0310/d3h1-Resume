import Link from "next/link";
import { Button } from "@dohun0310/components/button";
import { resume } from "@/lib/data/resume";
import PrintButton from "@/components/print-button";
import { Card } from "@dohun0310/components/card";
import PageShell from "@/components/page-shell";
import CompactResume from "@/components/compact-resume";
import Profile from "@/components/sections/profile";
import Introduction from "@/components/sections/introduction";
import Skills from "@/components/sections/skills";
import Education from "@/components/sections/education";
import Experiences from "@/components/sections/experiences";
import Projects from "@/components/sections/projects";

export default function Home() {
  const { profile, skills, education, experience, projects } = resume;

  return (
    <PageShell>
      <nav aria-label="페이지 메뉴" className="print-hidden fixed right-4 top-4 z-50 flex gap-2">
        <Button asChild variant="ghost" className="h-auto rounded-lg border border-gray-200 bg-white text-gray-700 shadow-lg transition-colors hover:bg-gray-100 hover:text-gray-700 focus-visible:ring-2 focus-visible:ring-ring dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-gray-300">
          <Link href="/projects/print">프로젝트 PDF</Link>
        </Button>
        <PrintButton />
      </nav>
      <main className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 lg:py-24 print:hidden">
        <div className="resume-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          <Card className="p-6 md:col-span-2 lg:col-span-12">
            <Profile profile={profile} />
          </Card>
          <Card className="p-6 md:col-span-2 lg:col-span-8">
            <Introduction introduction={profile.introduction} />
          </Card>
          <Card className="p-6 md:col-span-1 lg:col-span-4">
            <Skills skills={skills} />
          </Card>
          <Card className="p-6 md:col-span-1 lg:col-span-4">
            <Education education={education} />
          </Card>
          <Card className="p-6 md:col-span-2 lg:col-span-8">
            <Experiences experience={experience} />
          </Card>
          <Card className="p-6 md:col-span-2 lg:col-span-12">
            <Projects projects={projects} />
          </Card>
        </div>
      </main>
      <CompactResume resume={resume} />
    </PageShell>
  );
}
