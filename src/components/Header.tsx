import { useState } from 'react';
import { ArrowUpRight, Check, Link2 } from 'lucide-react';
import type { Profile } from '../types';

interface HeaderProps {
  profile: Profile;
}

export function Header({ profile }: HeaderProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in non-secure contexts
    }
  };

  return (
    <header className="pb-10 border-b border-[#E5E2D9]">
      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="inline-block h-2 w-2 rounded-full bg-[#2E7D5B] shrink-0"
            aria-hidden="true"
          />
          <span className="font-mono-meta text-[11px] uppercase tracking-[0.08em] text-[#66635B] truncate">
            {profile.availability ?? profile.handle}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopyUrl}
          className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#E5E2D9] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#181715] hover:bg-[#F3F1EB] hover:border-[#D5D1C6] cursor-pointer shrink-0"
          aria-label="Copy portfolio link"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#2E7D5B]" strokeWidth={2} />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5 text-[#66635B]" strokeWidth={1.75} />
              <span>Copy link</span>
            </>
          )}
        </button>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h1 className="font-serif-editorial text-[42px] sm:text-[52px] leading-[1.04] tracking-[-0.015em] text-[#181715]">
            {profile.name}
          </h1>
          <span className="font-mono-meta text-xs text-[#918D83]">
            {profile.handle}
          </span>
        </div>

        <p className="text-[13px] font-medium text-[#66635B]">
          {profile.role}
          {profile.location ? (
            <>
              <span className="mx-2 text-[#C8C4B8]" aria-hidden="true">
                /
              </span>
              <span>{profile.location}</span>
            </>
          ) : null}
        </p>

        <p className="text-[15px] leading-[1.6] text-[#4E4B44] max-w-[54ch] pt-1">
          {profile.bio}
        </p>
      </div>

      {profile.socials.length > 0 && (
        <nav
          aria-label="Social links"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-7"
        >
          {profile.socials.map((social) => {
            const isExternal = !social.url.startsWith('mailto:');
            return (
              <a
                key={social.label}
                href={social.url}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="group inline-flex items-center gap-1 text-[13px] font-medium text-[#181715] underline decoration-[#D5D1C6] underline-offset-4 hover:decoration-[#181715] transition-colors duration-150"
              >
                <span>{social.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#918D83] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#181715]"
                  strokeWidth={1.75}
                />
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
