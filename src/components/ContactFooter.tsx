import { useState } from 'react';
import { ArrowRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import { PORTFOLIO_SITE } from '../data/portfolio';
import { SocialIcon } from './Icons';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PORTFOLIO_SITE.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer id="contact" className="bg-[#080B14]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Giant condensed LET'S WORK TOGETHER */}
          <div className="lg:col-span-5">
            <h2
              className="text-5xl leading-[0.92] tracking-[0.02em] text-[#F8FAFC] sm:text-6xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              LET&apos;S WORK
              <span className="block text-[#60A5FA]">TOGETHER</span>
            </h2>

            <p className="mt-4 max-w-[34ch] text-sm leading-6 text-[#8A96AC]">
              Open to AI/ML engineering internships, research collaborations, and
              technical discussions on retrieval, NLP, and computer vision.
            </p>

            <a
              href={`mailto:${PORTFOLIO_SITE.email}`}
              className="mt-6 inline-flex h-11 items-center gap-3 rounded-lg bg-[#F8FAFC] px-5 text-sm font-medium text-[#080B14] transition-[background-color,transform] duration-150 hover:bg-[#E2E8F0] active:scale-[0.98]"
            >
              <span>Send email</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>

          {/* Right: Hairline-divided contact & social rows with circular icon badges */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
            {/* Email row with one-click copy */}
            <div className="flex items-center justify-between gap-3 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-[#0F1626] text-[#60A5FA]">
                  <Mail className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <a
                  href={`mailto:${PORTFOLIO_SITE.email}`}
                  className="truncate font-mono text-xs text-[#F8FAFC] transition-colors duration-150 hover:text-[#60A5FA]"
                >
                  {PORTFOLIO_SITE.email}
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-white/[0.10] bg-[#0F1626] px-2.5 font-mono text-xs text-[#C8D1E0] transition-colors duration-150 hover:border-[#60A5FA]/50 hover:text-[#F8FAFC]"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#60A5FA]" strokeWidth={1.5} aria-hidden="true" />
                    <span className="text-[#60A5FA]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#8A96AC]" strokeWidth={1.5} aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>

            {PORTFOLIO_SITE.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 py-3.5 transition-colors duration-150 hover:text-[#F8FAFC]"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-[#0F1626] text-[#8A96AC] transition-colors duration-150 group-hover:border-[#60A5FA]/50 group-hover:text-[#60A5FA]">
                  <SocialIcon id={social.id} />
                </span>
                <span className="min-w-0 flex-1 truncate font-mono text-xs text-[#C8D1E0] group-hover:text-[#F8FAFC]">
                  {social.handle}
                </span>
                <span className="font-mono text-xs text-[#8A96AC]">{social.label}</span>
              </a>
            ))}

            <div className="flex items-center gap-3 py-3.5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-[#0F1626] text-[#8A96AC]">
                <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="font-mono text-xs text-[#C8D1E0]">
                {PORTFOLIO_SITE.location}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom copyright strip */}
        <div className="mt-12 border-t border-white/[0.08] pt-6 text-center text-xs text-[#8A96AC]">
          <p className="font-mono tabular-nums">
            &copy; {PORTFOLIO_SITE.copyrightYear} {PORTFOLIO_SITE.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
