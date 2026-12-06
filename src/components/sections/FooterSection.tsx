import React from 'react';
import { FOOTER_CONTENT } from '../../data/landingContent';
import { BrandMark, Container } from '../ui/Primitives';
import { usePrefersReducedMotion, useReveal } from '../../motion';

interface FooterSectionProps {
  onAction?: (action: 'sign-in' | 'get-started') => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onAction }) => {
  const year = new Date().getFullYear();
  const [ref, revealed] = useReveal<HTMLElement>(true);
  const reduced = usePrefersReducedMotion();

  return (
    <footer
      id="about"
      ref={ref}
      className="w-full bg-on-surface text-surface border-t border-surface/15 transition-opacity duration-500"
      style={{ opacity: reduced || revealed ? 1 : 0 }}
    >
      <Container className="py-unit-64 lg:py-[80px]">
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-unit-24 gap-y-unit-48 pb-unit-48 border-b border-surface/15">
          {/* Brand block */}
          <div className="col-span-4 md:col-span-4 lg:col-span-5 flex flex-col gap-unit-16">
            <a href="#top" className="inline-flex items-center self-start min-h-[44px]">
              <BrandMark dark />
            </a>
            <p className="type-small text-surface/85 max-w-[42ch]">
              {FOOTER_CONTENT.description}
            </p>
            <p className="type-mono text-primary-dark-accent">{FOOTER_CONTENT.tagline}</p>
          </div>

          {/* Navigation links */}
          <div className="col-span-2 md:col-span-2 lg:col-start-7 lg:col-span-3">
            <div className="type-mono-caption text-surface/75 mb-unit-16">Platform</div>
            <ul className="flex flex-col">
              {FOOTER_CONTENT.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="link-underline type-small font-medium text-surface hover:text-primary-dark-accent transition-colors duration-300 inline-flex items-center min-h-[44px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Access links */}
          <div className="col-span-2 md:col-span-2 lg:col-span-3">
            <div className="type-mono-caption text-surface/75 mb-unit-16">Access</div>
            <div className="flex flex-col items-start">
              <button
                type="button"
                onClick={() => onAction?.('get-started')}
                className="link-underline type-small font-medium text-surface hover:text-primary-dark-accent transition-colors duration-300 inline-flex items-center min-h-[44px]"
              >
                Get Started
              </button>
              <a
                href="#sign-in"
                onClick={(e) => {
                  e.preventDefault();
                  onAction?.('sign-in');
                }}
                className="link-underline type-small font-medium text-surface hover:text-primary-dark-accent transition-colors duration-300 inline-flex items-center min-h-[44px]"
              >
                Sign In
              </a>
            </div>
          </div>
        </div>

        <div className="pt-unit-24 flex flex-col sm:flex-row sm:items-center justify-between gap-unit-16">
          <p className="type-mono-caption text-surface/80">{FOOTER_CONTENT.disclaimer}</p>
          <p className="type-mono-caption text-surface/80">© {year} ROADWISE AI</p>
        </div>
      </Container>
    </footer>
  );
};
