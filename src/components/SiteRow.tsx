import { ArrowUpRight, Code2 } from 'lucide-react';
import type { PublishedSite } from '../types';

interface SiteRowProps {
  site: PublishedSite;
  index: number;
}

function formatHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function SiteRow({ site, index }: SiteRowProps) {
  const displayIndex = String(index + 1).padStart(2, '0');
  const hostname = formatHostname(site.url);

  return (
    <li className="border-b border-[#E5E2D9] last:border-b-0">
      <div className="site-row relative -mx-3 sm:-mx-4 px-3 sm:px-4 py-5 rounded-xl flex items-start justify-between gap-4">
        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex-1 min-w-0 focus:outline-none"
        >
          <span className="absolute inset-0 rounded-xl" aria-hidden="true" />
          <div className="flex items-baseline gap-3 sm:gap-4">
            <span className="font-mono-meta text-[11px] tabular-nums text-[#918D83] shrink-0 pt-0.5">
              {displayIndex}
            </span>

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <h2 className="text-[16px] font-medium tracking-[-0.01em] text-[#181715] group-focus-visible:underline">
                  {site.title}
                </h2>

                {site.featured && (
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.06em] px-1.5 py-0.5 rounded bg-[#EAE7DE] text-[#4E4B44]">
                    Featured
                  </span>
                )}

                {site.status === 'beta' && (
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.06em] px-1.5 py-0.5 rounded border border-[#D5D1C6] text-[#66635B]">
                    Beta
                  </span>
                )}

                {site.status === 'archived' && (
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.06em] text-[#918D83]">
                    Archived
                  </span>
                )}
              </div>

              <p className="text-[14px] leading-[1.5] text-[#66635B] max-w-[52ch]">
                {site.description}
              </p>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-0.5 font-mono-meta text-[11px] text-[#918D83]">
                <span className="truncate max-w-[220px] sm:max-w-none text-[#66635B]">
                  {hostname}
                </span>
                <span aria-hidden="true">·</span>
                <span>{site.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{site.year}</span>
              </div>
            </div>
          </div>
        </a>

        <div className="relative z-10 flex items-center gap-1.5 shrink-0 pt-0.5">
          {site.repo && (
            <a
              href={site.repo}
              target="_blank"
              rel="noopener noreferrer"
              title={`View source code for ${site.title}`}
              aria-label={`View source code for ${site.title}`}
              className="pressable p-2 rounded-lg text-[#918D83] hover:text-[#181715] hover:bg-[#E8E5DC] focus-visible:outline-2 focus-visible:outline-[#181715]"
            >
              <Code2 className="h-4 w-4" strokeWidth={1.75} />
            </a>
          )}
          <span
            className="p-2 text-[#918D83] pointer-events-none"
            aria-hidden="true"
          >
            <ArrowUpRight
              className="site-row-arrow h-4 w-4"
              strokeWidth={1.75}
            />
          </span>
        </div>
      </div>
    </li>
  );
}
