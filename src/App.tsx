import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import portfolioRaw from './data/sites.json';
import type { PortfolioData } from './types';
import { Header } from './components/Header';
import { SiteRow } from './components/SiteRow';

const data = portfolioRaw as PortfolioData;

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [query, setQuery] = useState<string>('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const site of data.sites) {
      counts.set(site.category, (counts.get(site.category) ?? 0) + 1);
    }
    return [
      { name: 'All', count: data.sites.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, []);

  const filteredSites = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return [...data.sites]
      .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
      .filter((site) => {
        const matchesCategory =
          activeCategory === 'All' || site.category === activeCategory;
        if (!matchesCategory) return false;
        if (!normalized) return true;
        return (
          site.title.toLowerCase().includes(normalized) ||
          site.description.toLowerCase().includes(normalized) ||
          site.category.toLowerCase().includes(normalized) ||
          site.url.toLowerCase().includes(normalized) ||
          site.year.includes(normalized)
        );
      });
  }, [activeCategory, query]);

  // Instant keyboard shortcut: '/' to focus search, 'Escape' to clear
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (
        event.key === 'Escape' &&
        document.activeElement === searchInputRef.current
      ) {
        setQuery('');
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#181715]">
      <main className="mx-auto max-w-[680px] px-5 sm:px-8 pt-12 pb-20 sm:pt-20 sm:pb-24">
        <Header profile={data.profile} />

        <section aria-label="Published websites" className="pt-8">
          <div className="space-y-4 pb-6">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#918D83]">
                Published Index
              </span>

              {data.sites.length >= 4 && (
                <div className="relative w-44 sm:w-52 shrink-0">
                  <Search
                    className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#918D83]"
                    strokeWidth={1.75}
                  />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter sites..."
                    aria-label="Filter published websites"
                    className="w-full rounded-lg border border-[#E5E2D9] bg-[#FAF9F6] pl-8 pr-7 py-1.5 text-xs text-[#181715] placeholder:text-[#918D83] focus:border-[#181715] focus:outline-none transition-colors duration-150"
                  />
                  {query ? (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear filter"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[#918D83] hover:text-[#181715] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <kbd className="pointer-events-none hidden sm:inline-block absolute right-2 top-1/2 -translate-y-1/2 font-mono-meta text-[10px] text-[#918D83] border border-[#E5E2D9] rounded px-1">
                      /
                    </kbd>
                  )}
                </div>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {categories.map(({ name, count }) => {
                const isActive = activeCategory === name;
                return (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(name)}
                    className={`pressable inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium cursor-pointer ${
                      isActive
                        ? 'bg-[#181715] text-[#FAF9F6]'
                        : 'bg-transparent text-[#66635B] hover:bg-[#F3F1EB] hover:text-[#181715]'
                    }`}
                  >
                    <span>{name}</span>
                    <span
                      className={`font-mono-meta text-[10px] tabular-nums ${
                        isActive ? 'text-[#C8C4B8]' : 'text-[#918D83]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredSites.length > 0 ? (
            <ol className="border-t border-[#E5E2D9]">
              {filteredSites.map((site, idx) => (
                <SiteRow key={site.id} site={site} index={idx} />
              ))}
            </ol>
          ) : (
            <div className="border-t border-[#E5E2D9] py-14 text-center space-y-2">
              <p className="text-sm text-[#66635B]">
                No published websites match &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('All');
                }}
                className="pressable text-xs font-medium text-[#181715] underline underline-offset-4 cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </section>

        <footer className="mt-14 pt-6 border-t border-[#E5E2D9] flex flex-wrap items-center justify-between gap-2 font-mono-meta text-[11px] text-[#918D83]">
          <span className="tabular-nums">
            {String(data.sites.length).padStart(2, '0')} published websites
          </span>
          <span>
            &copy; {currentYear} {data.profile.name}
          </span>
        </footer>
      </main>
    </div>
  );
}
