import React, { useEffect, useState } from 'react';
import { HERO_STEPS } from '../data/landingContent';
import { AnnotationTag, ArrowIcon, NumberedMarker } from './ui/Primitives';
import { motionEngine, usePrefersReducedMotion, useScrollProgress } from '../motion';

interface HeroProps {
  onAction?: (action: 'sign-in' | 'get-started') => void;
}

export const Hero: React.FC<HeroProps> = ({ onAction }) => {
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);
  const reduced = usePrefersReducedMotion();
  const [confidenceCount, setConfidenceCount] = useState<number>(reduced ? 94 : 0);
  const [stageRef, scrollProgress] = useScrollProgress<HTMLElement>({
    startOffset: 0,
    endOffset: -1,
  });

  const current = HERO_STEPS[activeStep - 1];
  const parallaxY = reduced ? 0 : Math.round(scrollProgress * 44);

  // Confidence count-up (0 -> 94% over 500ms starting at 1800ms)
  useEffect(() => {
    if (reduced) {
      setConfidenceCount(94);
      return;
    }
    let startTs = 0;
    const timer = window.setTimeout(() => {
      const unsub = motionEngine.subscribeFrame((now) => {
        if (!startTs) startTs = now;
        const p = Math.min(1, (now - startTs) / 500);
        setConfidenceCount(Math.round(p * 94));
        if (p >= 1) unsub();
      });
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  const handleExplore = () => {
    motionEngine.scrollToHash('#approach');
  };

  const handleStripKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveStep(HERO_STEPS[(idx + 1) % HERO_STEPS.length].step);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveStep(HERO_STEPS[(idx + HERO_STEPS.length - 1) % HERO_STEPS.length].step);
    }
  };

  return (
    <div id="top" className="w-full bg-surface">
      {/* =====================================================================
          MOBILE HERO (< 768px)
          ===================================================================== */}
      <div className="md:hidden pt-[64px]">
        <div className="page-container pt-unit-24 pb-unit-32 flex flex-col items-start bg-[var(--hero-sky)]">
          <div className="inline-flex items-center gap-[12px] mb-unit-16">
            <span className="w-[24px] h-[1px] bg-on-surface" aria-hidden="true" />
            <span className="font-mono text-[12px] tracking-[0.14em] uppercase font-medium text-on-surface">
              Road Maintenance Intelligence
            </span>
          </div>

          <h1 className="font-display text-[38px] leading-[1.05] tracking-[-0.035em] font-medium text-on-surface mb-unit-16 max-w-[14ch]">
            Smarter roads begin with better intelligence.
          </h1>

          <p className="font-body text-[16px] leading-[1.55] text-on-surface-secondary mb-unit-24">
            ROADWISE AI helps road maintenance teams detect road damage, understand its severity,
            prioritise repairs and verify completed work through one intelligent platform.
          </p>

          <div className="w-full flex flex-col gap-[12px]">
            <button
              type="button"
              onClick={handleExplore}
              className="btn-arrow w-full h-[56px] px-[28px] rounded bg-primary text-on-primary text-[16px] font-medium inline-flex items-center justify-center gap-[10px] hover:bg-primary-hover transition-colors duration-300"
            >
              <span>Explore the Platform</span>
              <ArrowIcon />
            </button>
            <a
              href="#sign-in"
              onClick={(e) => {
                e.preventDefault();
                onAction?.('sign-in');
              }}
              className="w-full h-[56px] rounded border border-on-surface/30 text-[16px] font-medium text-on-surface hover:bg-surface transition-colors duration-300 inline-flex items-center justify-center"
            >
              Sign In
            </a>
          </div>
        </div>

        {/* Full-Bleed 4:5 Photograph */}
        <div className="relative w-full aspect-[4/5] overflow-hidden rounded-none bg-[var(--hero-sky)]">
          <img
            src="/images/hero-before.jpg"
            alt="Weathered asphalt road with foreground pothole"
            width={800}
            height={1000}
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-[66%_75%] saturate-[0.85] contrast-[1.04] rounded-none select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[96px] bg-gradient-to-b from-[var(--hero-sky)] to-transparent"
          />

          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 800 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 288 680 L 395 662 L 510 672 L 580 710 L 598 760 L 560 812 L 458 838 L 330 830 L 242 796 L 216 746 L 240 698 Z"
              fill="#0058DD"
              fillOpacity="0.06"
              stroke="#0058DD"
              strokeWidth="2"
            />
            <g stroke="#0058DD" strokeWidth="1.5" fill="none">
              <path d="M 212 668 V 656 H 224" />
              <path d="M 590 656 H 602 V 668" />
              <path d="M 212 830 V 842 H 224" />
              <path d="M 590 842 H 602 V 830" />
            </g>
            <path d="M 395 662 V 608 H 425" fill="none" stroke="#0058DD" strokeWidth="1.5" />
          </svg>

          <AnnotationTag
            title={current.tagTitle}
            className="absolute right-[20px] top-[52%] z-20"
          >
            {activeStep === 1 && (
              <div className="flex items-center gap-[8px]">
                <span className="font-mono text-[12px] tracking-[0.08em] uppercase text-on-surface-secondary tabular-nums whitespace-nowrap">
                  {confidenceCount}% Confidence
                </span>
                <span className="block w-[56px] h-[3px] bg-primary-tint overflow-hidden" aria-hidden="true">
                  <span className="block h-full w-[94%] bg-primary" />
                </span>
              </div>
            )}
          </AnnotationTag>
        </div>

        {/* Mobile 4-segment stepper */}
        <section
          aria-label="Lifecycle Stepper"
          className="page-container py-unit-24 bg-surface border-b border-outline"
        >
          <div className="grid grid-cols-4 gap-unit-8 mb-unit-16">
            {HERO_STEPS.map((item, idx) => {
              const isActive = item.step === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(item.step)}
                  onKeyDown={(e) => handleStripKeyDown(e, idx)}
                  aria-label={`Step ${item.num}: ${item.label}`}
                  aria-pressed={isActive}
                  className="py-[18px] flex items-center"
                >
                  <span
                    className={`block w-full rounded-none ${
                      isActive ? 'h-[3px] bg-primary' : 'h-[1px] bg-outline'
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <div className="flex items-baseline justify-between gap-unit-16">
            <div className="flex items-baseline gap-[8px]">
              <NumberedMarker num={current.num} active />
              <span className="font-display text-[22px] font-medium text-on-surface">
                {current.label}
              </span>
            </div>
            <span className="type-mono-readout text-on-surface-secondary tabular-nums text-right">
              {current.mobileReadout}
            </span>
          </div>
        </section>
      </div>

      {/* =====================================================================
          TABLET & DESKTOP HERO (md / lg+)
          ===================================================================== */}
      <div className="hidden md:block">
        <section
          ref={stageRef}
          className="relative w-full h-[calc(100svh-116px)] min-h-[640px] max-h-[920px] overflow-hidden rounded-none bg-[var(--hero-sky)]"
        >
          {/* Sky-extended full-bleed photograph aligned to bottom, feathered at top */}
          <div
            className="anim-img-wrap absolute inset-x-0 bottom-0 h-[52%] lg:h-[48%] rounded-none"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 30%, black 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 30%, black 100%)',
            }}
          >
            <img
              src="/images/hero-before.jpg"
              alt="Weathered two-lane asphalt road with foreground pothole in right lane"
              width={1920}
              height={1080}
              loading="eager"
              fetchPriority="high"
              style={{
                transformOrigin: activeStep === 2 ? '72% 80%' : 'center center',
                transform:
                  activeStep === 2
                    ? 'scale(1.1)'
                    : `translate3d(0, ${parallaxY}px, 0) scale(1)`,
                transition: 'transform 900ms cubic-bezier(0.33, 1, 0.68, 1)',
              }}
              className="anim-img-inner w-full h-full object-cover object-[62%_88%] saturate-[0.85] contrast-[1.04] rounded-none select-none"
            />

            {/* Illustrative 2px #0058DD scan line + trailing 6% blue wash (1100ms, never crosses text) */}
            {!reduced && (
              <div
                aria-hidden="true"
                className="anim-scan pointer-events-none absolute inset-y-0 left-0 w-[122px] opacity-0 flex justify-end"
              >
                <div className="w-[120px] h-full bg-gradient-to-r from-transparent to-primary/[0.06]" />
                <div className="w-[2px] h-full bg-primary" />
              </div>
            )}
          </div>

          {/* ONE LEFT-ALIGNED TEXT STACK ON SKY (columns 1 to 8) */}
          <div className="relative z-10 page-container pt-[88px] lg:pt-[96px] grid grid-cols-12 gap-x-unit-24">
            <div className="col-span-10 lg:col-span-8 flex flex-col items-start">
              <div className="inline-flex items-center gap-[12px] mb-[14px] lg:mb-[16px]">
                <span className="w-[24px] h-[1px] bg-on-surface" aria-hidden="true" />
                <span className="font-mono text-[13px] tracking-[0.14em] uppercase font-medium text-on-surface">
                  Road Maintenance Intelligence
                </span>
              </div>

              <h1
                aria-label="Smarter roads begin with better intelligence."
                className="type-hero-display text-on-surface max-w-[16ch]"
              >
                <span
                  aria-hidden="true"
                  className="block overflow-hidden pb-[0.08em] -mb-[0.08em]"
                  style={{ contain: 'paint' }}
                >
                  <span className="anim-rise-1">Smarter roads begin</span>
                </span>
                <span
                  aria-hidden="true"
                  className="block overflow-hidden pb-[0.08em] -mb-[0.08em]"
                  style={{ contain: 'paint' }}
                >
                  <span className="anim-rise-2">with better intelligence.</span>
                </span>
              </h1>

              <p className="font-body text-[18px] lg:text-[20px] leading-[1.5] text-on-surface-secondary max-w-[520px] mt-[20px] lg:mt-[24px] anim-fade-body">
                ROADWISE AI helps road maintenance teams detect road damage, understand its
                severity, prioritise repairs and verify completed work through one intelligent
                platform.
              </p>

              <div className="mt-[24px] lg:mt-[28px] flex items-center gap-[16px] anim-fade-body">
                <button
                  type="button"
                  onClick={handleExplore}
                  className="btn-arrow inline-flex items-center justify-center gap-[10px] h-[52px] lg:h-[56px] px-[28px] lg:px-[32px] rounded bg-primary text-on-primary text-[16px] font-medium transition-colors duration-300 ease-in-out hover:bg-primary-hover whitespace-nowrap"
                >
                  <span>Explore the Platform</span>
                  <ArrowIcon />
                </button>
                <a
                  href="#sign-in"
                  onClick={(e) => {
                    e.preventDefault();
                    onAction?.('sign-in');
                  }}
                  className="inline-flex items-center justify-center h-[52px] lg:h-[56px] px-[24px] lg:px-[28px] rounded border border-on-surface/30 text-[16px] font-medium text-on-surface bg-surface/85 hover:bg-surface transition-colors duration-300 whitespace-nowrap"
                >
                  Sign In
                </a>
              </div>
            </div>
          </div>

          {/* TIGHT POTHOLE ANNOTATION LAYER */}
          <svg
            className="pothole-group absolute inset-0 w-full h-full z-10 pointer-events-auto"
            viewBox="0 0 1440 800"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 885 594 L 980 584 L 1085 596 L 1165 628 L 1185 668 L 1135 712 L 1020 726 L 892 710 L 820 672 L 808 626 Z"
              fill="#0058DD"
              fillOpacity="0.06"
            />
            <path
              className="boundary-path anim-boundary transition-[stroke-width] duration-200"
              d="M 885 594 L 980 584 L 1085 596 L 1165 628 L 1185 668 L 1135 712 L 1020 726 L 892 710 L 820 672 L 808 626 Z"
              fill="none"
              stroke="#0058DD"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <g stroke="#0058DD" strokeWidth="1.5" fill="none">
              <path d="M 804 592 V 580 H 816" />
              <path d="M 1177 580 H 1189 V 592" />
              <path d="M 804 718 V 730 H 816" />
              <path d="M 1177 730 H 1189 V 718" />
            </g>
            <path
              className="anim-leader"
              d="M 980 584 V 536 H 1024"
              fill="none"
              stroke="#0058DD"
              strokeWidth="1"
            />
          </svg>

          {/* ONE AnnotationTag attached by short leader */}
          <AnnotationTag
            title={current.tagTitle}
            className="anim-tag absolute z-20 right-[var(--page-gutter)] lg:right-auto lg:left-[71%] top-[63%]"
          >
            {activeStep === 1 && (
              <div className="flex items-center gap-[10px]">
                <span className="font-mono text-[13px] tracking-[0.06em] uppercase text-on-surface-secondary tabular-nums whitespace-nowrap">
                  {confidenceCount}% Confidence
                </span>
                <span className="block w-[80px] h-[3px] bg-primary-tint overflow-hidden" aria-hidden="true">
                  <span className="anim-bar block h-full w-full bg-primary" />
                </span>
              </div>
            )}
            {activeStep === 2 && (
              <div className="flex items-center gap-[4px]">
                <span className="w-[24px] h-[4px] bg-primary-tint" />
                <span className="w-[24px] h-[4px] bg-primary" />
                <span className="w-[24px] h-[4px] bg-primary-tint" />
                <span className="font-mono text-[13px] tracking-[0.06em] uppercase text-on-surface-secondary ml-[6px]">
                  Moderate
                </span>
              </div>
            )}
            {activeStep === 3 && (
              <div className="font-mono text-[13px] tracking-[0.06em] uppercase text-on-surface-secondary tabular-nums">
                Score 68 / 100 · High
              </div>
            )}
          </AnnotationTag>

          {/* Single 12px mono caption at bottom-left */}
          <div className="absolute left-[var(--page-gutter)] bottom-unit-16 z-20 bg-surface/[0.94] px-[10px] py-[4px] rounded-tag">
            <span className="type-mono-caption text-on-surface-secondary tabular-nums">
              Segment 04 · 12.9716° N, 77.5946° E · Illustrative detection · Sample data
            </span>
          </div>
        </section>

        {/* FOUR-STEP READOUT STRIP */}
        <section
          aria-label="Lifecycle Readout Strip"
          className="w-full bg-surface border-b border-outline"
        >
          <div className="page-container py-[20px] grid grid-cols-2 lg:grid-cols-12 gap-unit-24">
            {HERO_STEPS.map((item, idx) => {
              const isActive = item.step === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(item.step)}
                  onKeyDown={(e) => handleStripKeyDown(e, idx)}
                  aria-pressed={isActive}
                  className={`col-span-1 lg:col-span-3 text-left pt-[14px] transition-colors duration-300 ${
                    isActive ? 'border-t-[3px] border-primary' : 'border-t border-outline'
                  }`}
                >
                  <div className="mb-[4px]">
                    <NumberedMarker num={item.num} active={isActive} />
                  </div>
                  <div
                    className={`font-display text-[24px] leading-[1.2] font-medium mb-[4px] ${
                      isActive ? 'text-on-surface' : 'text-on-surface-secondary'
                    }`}
                  >
                    {item.label}
                  </div>
                  <div className="type-mono-readout text-on-surface-secondary tabular-nums">
                    {item.readout}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
