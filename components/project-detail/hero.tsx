import { Badge } from "@dohun0310/components/badge";
import { Button } from "@dohun0310/components/button";
import { formatPeriodAndRole } from "@/lib/utils/period";
import type { ProjectPeriod, ProjectLink } from "@/lib/types/resume";

export default function Hero({
  title,
  period,
  role,
  stack,
  links,
}: {
  title: string;
  period: ProjectPeriod;
  role: string;
  stack: string[];
  links?: ProjectLink[];
}) {
  return (
    <header className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold">{title}</h1>
        <p className="text-sm text-gray-700 dark:text-gray-400">
          {formatPeriodAndRole(period, role)}
        </p>
      </div>

      {stack.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <li key={tech}>
              <Badge variant="secondary" className="border-0 px-4 py-1 text-sm font-normal whitespace-normal overflow-visible">{tech}</Badge>
            </li>
          ))}
        </ul>
      ) : null}

      {links && links.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {links.map((link) => (
            <Button key={link.href} asChild className="h-auto rounded-lg bg-gray-900 text-white transition-colors hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-ring dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100">
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </Button>
          ))}
        </div>
      ) : null}
    </header>
  );
}
