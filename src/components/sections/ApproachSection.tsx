import React, { useRef, useState } from 'react';
import { APPROACH_CONTENT } from '../../data/landingContent';
import { IMAGE_MANIFEST } from '../../data/imageManifest';
import { Container, Eyebrow, Section, SectionHeading } from '../ui/Primitives';
import { InspectionPoint, PhotoFrame, RoadRibbon, SegmentTag } from '../ui/RoadComponents';
import { useMotionFrame, useScrollProgress } from '../../motion';

const ROW_CHAINAGES = ['CH 0+000', 'CH 0+240', 'CH 0+480', 'CH 0+720'];

export const ApproachSection: React.FC = () => {
  const [listRef, lineProgress] = useScrollProgress<HTMLDivElement>({
    startOffset: 0.6,
    endOffset: 0.3,
  });
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState<number>(0);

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

  const rowSlots = [
    IMAGE_MANIFEST['RW-01'],
    IMAGE_MANIFEST['RW-03'],
    IMAGE_MANIFEST['RW-07-LIGHT'],
    IMAGE_MANIFEST['RW-06'],
  ];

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

        {/* Connected typographic index with RoadRibbon down the left + InspectionPoints */}
        <div ref={listRef} className="relative pl-[28px] md:pl-[40px] border-t border-outline">
          <div className="absolute left-0 top-0 bottom-0">
            <RoadRibbon orientation="vertical" progress={lineProgress} />
          </div>

          {APPROACH_CONTENT.rows.map((row, idx) => {
            const isCurrent = idx === activeIdx;
            const slot = rowSlots[idx];

            return (
              <div
                key={row.num}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                className="relative py-unit-24 lg:py-unit-32 border-b border-outline grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-unit-24 gap-y-unit-24 items-center"
              >
                {/* Label + InspectionPoint with chainage */}
                <div className="col-span-4 md:col-span-3 lg:col-span-4 flex flex-col gap-[8px]">
                  <InspectionPoint chainage={`${row.num} · ${ROW_CHAINAGES[idx]}`} active={isCurrent} />
                  <h3
                    className={`type-approach-display transition-colors duration-300 ${
                      isCurrent ? 'text-on-surface' : 'text-on-surface-secondary'
                    }`}
                  >
                    {row.label}
                  </h3>
                </div>

                {/* Description */}
                <div className="col-span-4 md:col-span-5 lg:col-span-3">
                  <p
                    className={`type-body max-w-[60ch] transition-colors duration-300 ${
                      isCurrent ? 'text-on-surface' : 'text-on-surface-secondary'
                    }`}
                  >
                    {row.description}
                  </p>
                </div>

                {/* 5-col 3:2 strip using all 4 treatments */}
                <div className="col-span-4 md:col-span-8 lg:col-span-5">
                  <PhotoFrame
                    slot={slot}
                    reveal={idx === 2 ? 'iris' : 'macro'}
                    irisOrigin="62% 52%"
                    imgClassName={isCurrent ? 'scale-100' : 'scale-[1.04]'}
                    className="w-full aspect-[3/2] max-h-[230px]"
                  >
                    {idx === 0 && (
                      <>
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
                        <SegmentTag
                          title="Potential pothole · 94%"
                          className="absolute right-[12px] top-[12px]"
                        />
                      </>
                    )}

                    {idx === 1 && (
                      <SegmentTag title="Severity: Moderate" className="absolute right-[12px] top-[12px]">
                        <div className="flex items-center gap-[4px]">
                          <span className="w-[18px] h-[4px] bg-primary-tint" />
                          <span className="w-[18px] h-[4px] bg-primary" />
                          <span className="w-[18px] h-[4px] bg-primary-tint" />
                        </div>
                      </SegmentTag>
                    )}

                    {idx === 2 && (
                      <>
                        <svg
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          viewBox="0 0 600 400"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                        >
                          <line x1="120" y1="220" x2="480" y2="170" stroke="#0058DD" strokeWidth="14" strokeOpacity="0.22" />
                          <line x1="120" y1="220" x2="480" y2="170" stroke="#0058DD" strokeWidth="3" />
                        </svg>
                        <SegmentTag
                          title="Priority score 68 · High"
                          className="absolute right-[12px] top-[12px]"
                        />
                      </>
                    )}

                    {idx === 3 && (
                      <div className="absolute inset-y-0 left-1/2 w-[2px] bg-surface pointer-events-none" />
                    )}
                  </PhotoFrame>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
};
