import type { TPageLoad } from './usePageLoad';

const formatMs = (ms?: number) =>
  ms === undefined ? '–' : `${Math.round(ms)} ms`;

// One line version, for small screens
export function PageLoadSummary({ firstPaint }: TPageLoad) {
  return (
    // Keeps its height while empty so the page doesn't jump
    <p className="min-h-5 text-sm text-text-grey">
      {firstPaint !== undefined && `Loaded in ${formatMs(firstPaint)}`}
    </p>
  );
}

function PageLoadTrace({ steps }: TPageLoad) {
  const total = steps[steps.length - 1].end;

  return (
    <section aria-labelledby="page-load-trace">
      <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
        <h2 id="page-load-trace" className="text-text-grey">
          Your visit, traced
        </h2>
        <p className="text-2xl font-semibold tabular-nums">{formatMs(total)}</p>
      </div>

      <ol className="space-y-3.5 pt-4">
        {steps.map(({ name, end }, index) => {
          const from = index === 0 ? 0 : steps[index - 1].end;
          const duration =
            from === undefined || end === undefined ? undefined : end - from;

          return (
            <li key={name}>
              <div className="mb-1.5 flex justify-between text-sm">
                <span>{name}</span>
                <span className="text-text-grey tabular-nums">
                  {formatMs(duration)}
                </span>
              </div>
              <div aria-hidden className="flex h-2 bg-white/5">
                {total && from !== undefined && duration !== undefined && (
                  <div
                    data-testid="trace-bar"
                    className={`min-w-0.5 rounded-sm ${
                      index === steps.length - 1
                        ? 'bg-violet-400'
                        : 'bg-zinc-600'
                    }`}
                    style={{
                      marginLeft: `${(from / total) * 100}%`,
                      width: `${(duration / total) * 100}%`,
                    }}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default PageLoadTrace;
