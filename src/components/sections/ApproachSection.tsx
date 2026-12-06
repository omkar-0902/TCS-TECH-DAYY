import React, { useRef, useState } from 'react';
import { APPROACH_CONTENT } from '../../data/landingContent';
import { Container, Eyebrow, NumberedMarker, Section, SectionHeading } from '../ui/Primitives';
import { useMotionFrame, usePrefersReducedMotion, useScrollProgress } from '../../motion';

export const ApproachSection: React.FC = () => {
  const [listRef, lineProgress] = useScrollProgress<HTMLDivElement>({
    startOffset: 0.6,
    endOffset: 0.5,
  });
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const reduced = usePrefersReducedMotion();

  // Single shared rAF loop with 8% hysteresis to avoid flicker
  useMotionFrame(() => {
    const vh = window.innerHeight || 900;
    const mid = vh * 0.5;
    let closestIdx = activeIdx;
    let minDist = Infinity;
    let currentDist = Infinity;

    rowRefs.current.forEach((el, idx) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height * 0.5;
      const dist = Math.abs(center - mid);
      if (idx === activeIdx) currentDist = dist;
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeIdx && minDist < currentDist - vh * 0.08) {
      setActiveIdx(closestIdx);
    } else if (currentDist === Infinity && closestIdx !== activeIdx) {
      setActiveIdx(closestIdx);
    }
  });

  return (
    <Section id="approach" theme="soft" labelledBy="approach-heading">
      <Container>
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-unit-24 mb-unit-48">
          <div className="col-span-4 md:col-span-6 lg:col-span-7">
            <Eyebrow className="mb-unit-16">{APPROACH_CONTENT.eyebrow}</Eyebrow>
            <SectionHeading id="approach-heading" lines={APPROACH_CONTENT.headlineLines} />
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-start-9 lg:col-span-4 flex items-end pt-unit-16 lg:pt-0">
            <p className="type-mono-readout text-on-surface-secondary">
              {APPROACH_CONTENT.footnote}
            </p>
          </div>
        </div>

        {/* Connected typographic index with continuous vertical blue line & node dots */}
        <div ref={listRef} className="relative md:pl-unit-32 border-t border-outline">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[5px] top-0 bottom-0 w-[2px] bg-outline"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[5px] top-0 bottom-0 w-[2px] bg-primary origin-top"
            style={{
              transform: `scaleY(${reduced ? 1 : lineProgress})`,
            }}
          />

          {APPROACH_CONTENT.rows.map((row, idx) => {
            const isCurrent = idx === activeIdx;

            return (
              <div
                key={row.num}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                className="relative py-unit-24 lg:py-unit-32 border-b border-outline grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-unit-24 gap-y-unit-24 items-center"
              >
                {/* Node dot on continuous vertical line */}
                <span
                  aria-hidden="true"
                  className={`hidden md:block absolute -left-[32px] top-1/2 -translate-y-1/2 w-[12px] h-[12px] rounded-full border-2 transition-colors duration-300 ${
                    isCurrent
                      ? 'bg-primary border-primary'
                      : idx < activeIdx
                      ? 'bg-surface border-primary'
                      : 'bg-surface border-outline'
                  }`}
                />

                {/* Label + Numeral (columns 1–4) */}
                <div className="col-span-4 md:col-span-3 lg:col-span-4 flex items-baseline gap-unit-16">
                  <NumberedMarker num={row.num} active={isCurrent} />
                  <h3
                    className={`type-approach-display transition-colors duration-300 ${
                      isCurrent ? 'text-on-surface' : 'text-on-surface-secondary'
                    }`}
                  >
                    {row.label}
                  </h3>
                </div>

                {/* Description (columns 5–7) */}
                <div className="col-span-4 md:col-span-5 lg:col-span-3">
                  <p
                    className={`type-body max-w-[60ch] transition-colors duration-300 ${
                      isCurrent ? 'text-on-surface' : 'text-on-surface-secondary'
                    }`}
                  >
                    {row.description}
                  </p>
                </div>

                {/* Large 3:2 image strip (columns 8–12, 5 grid cols) — always visible */}
                <div className="col-span-4 md:col-span-8 lg:col-span-5">
                  <div className="relative w-full aspect-[3/2] max-h-[220px] overflow-hidden rounded-none bg-outline/20">
                    <img
                      src={row.image}
                      alt={row.imageAlt}
                      width={540}
                      height={360}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover object-center rounded-none select-none"
                    />

                    {/* Distinct per-row visual overlay */}
                    {idx === 0 && (
                      <svg
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        viewBox="0 0 1440 780"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M 885 538 L 968 530 L 1065 546 L 1128 582 L 1142 608 L 1098 638 L 1002 648 L 892 634 L 824 598 L 808 564 L 845 542 Z"
                          fill="#0058DD"
                          fillOpacity="0.1"
                          stroke="#0058DD"
                          strokeWidth="3"
                        />
                      </svg>
                    )}

                    {idx === 1 && (
                      <div className="absolute right-[12px] top-[12px] bg-surface/[0.94] rounded-tag border-l-2 border-primary px-[12px] py-[8px] flex items-center gap-[6px]">
                        <span className="w-[18px] h-[4px] bg-primary-tint" />
                        <span className="w-[18px] h-[4px] bg-primary" />
                        <span className="w-[18px] h-[4px] bg-primary-tint" />
                        <span className="type-mono-caption text-on-surface ml-[6px]">
                          Moderate
                        </span>
                      </div>
                    )}

                    {idx === 2 && (
                      <div className="absolute right-[12px] top-[12px] bg-surface/[0.94] rounded-tag border-l-2 border-primary px-[12px] py-[8px]">
                        <div className="type-mono-caption text-on-surface">
                          Score 68 · High
                        </div>
                        <div className="type-mono-caption text-on-surface-secondary mt-[2px]">
                          Sev 24 · Traffic 18 · Repeat 10
                        </div>
                      </div>
                    )}

                    {idx === 3 && (
                      <div className="absolute inset-y-0 left-1/2 w-[2px] bg-surface pointer-events-none" />
                    )}

                    <div className="absolute left-[12px] bottom-[12px] bg-surface/[0.94] px-[10px] py-[4px] rounded-tag">
                      <span className="type-mono-caption text-on-surface">
                        {row.stripCaption}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
};
