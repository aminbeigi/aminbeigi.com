import type { CSSProperties } from 'react';
import atlassianLogo from '../../assets/logos/atlassian.svg';
import iagLogo from '../../assets/logos/iag.svg';

interface TJob {
  role: string;
  company: string;
  logo: string;
  startYear: number;
  endYear?: number; // omit for the current job
  description: string;
}

// Newest first
const JOBS: TJob[] = [
  {
    role: 'Site Reliability Engineer',
    company: 'IAG',
    logo: iagLogo,
    startYear: 2025,
    description:
      'Building tooling to reduce operational toil and improve observability for major insurance brands such as CGU.',
  },
  {
    role: 'Software Engineer',
    company: 'Atlassian',
    logo: atlassianLogo,
    startYear: 2023,
    endYear: 2024,
    description: 'Developed collaborative editing in the Confluence editor.',
  },
  {
    role: 'Intern',
    company: 'Atlassian',
    logo: atlassianLogo,
    startYear: 2021,
    endYear: 2022,
    description: 'Built tooling to improve performance in the Jira backend.',
  },
];

const FIRST_YEAR = Math.min(...JOBS.map((job) => job.startYear));

// How far through its year a date is, from 0 to 1
function getYearProgress(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 1).getTime();
  const end = new Date(date.getFullYear() + 1, 0, 1).getTime();
  return (date.getTime() - start) / (end - start);
}

function Work() {
  const now = new Date();
  const currentYear = now.getFullYear();
  const years = Array.from(
    { length: currentYear - FIRST_YEAR + 1 },
    (_, index) => FIRST_YEAR + index
  );
  const toPercent = (yearCount: number) =>
    `${(yearCount / years.length) * 100}%`;

  return (
    <section className="font-grotesk">
      <h2 className="mb-6 text-2xl font-medium">Work</h2>

      <div className="relative">
        {/* Year columns. Hidden from screen readers: each job states its dates. */}
        <div aria-hidden className="absolute inset-0 flex">
          {years.map((year) => (
            <div
              key={year}
              className="min-w-0 flex-1 border-l border-white/10 max-lg:h-7"
            >
              <div className="h-7 border-b border-white/10 pl-0.5 text-[11px] text-text-grey lg:pl-2.5 lg:text-sm">
                {year}
              </div>
            </div>
          ))}
        </div>

        <ol className="relative space-y-6 pt-12 pb-2">
          {JOBS.map((job) => {
            // Past jobs fill their last year; the current job stops at today
            const end = job.endYear
              ? job.endYear + 1
              : currentYear + getYearProgress(now);
            const position = {
              '--start': toPercent(job.startYear - FIRST_YEAR),
              '--length': toPercent(end - job.startYear),
            } as CSSProperties;

            return (
              <li key={`${job.company}-${job.startYear}`} style={position}>
                <div
                  aria-hidden
                  className={`relative ml-(--start) h-3.5 w-(--length) rounded-sm ${
                    job.endYear
                      ? 'bg-zinc-700'
                      : 'bg-linear-to-r from-violet-800 to-violet-400'
                  }`}
                >
                  {!job.endYear && (
                    <span
                      data-testid="now-marker"
                      className="absolute -top-1 -right-px h-5.5 w-0.5 rounded-full bg-violet-200 shadow-[0_0_12px_3px_var(--color-violet-400)] motion-safe:animate-[pulse_3s_ease-in-out_infinite]"
                    />
                  )}
                </div>
                <div className="flex gap-3 bg-background-black pt-4 pb-1 lg:ml-[calc(var(--start)+1px)] lg:w-[calc(var(--length)-1px)] lg:min-w-64">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-white">
                    <img src={job.logo} alt="" className="size-8" />
                  </div>
                  <div>
                    <h3 className="text-lg leading-snug font-semibold">
                      {job.role}
                    </h3>
                    <p className="text-sm">
                      {job.company}, {job.startYear} to{' '}
                      {job.endYear ?? 'present'}
                    </p>
                    <p className="mt-1 leading-normal text-text-grey">
                      {job.description}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default Work;
