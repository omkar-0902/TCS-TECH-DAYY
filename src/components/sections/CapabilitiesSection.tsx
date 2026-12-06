import React, { useState } from 'react';
import { CAPABILITIES_CONTENT } from '../../data/landingContent';
import {
  AnnotationTag,
  Container,
  Eyebrow,
  NumberedMarker,
  Section,
  SectionHeading,
  StatusIndicator,
} from '../ui/Primitives';
import { HOVER_CROSSFADE, MOTION_TIMING, usePrefersReducedMotion } from '../../motion';

interface CapabilityViewportProps {
  activeIndex: number;
  noDetectionMode: boolean;
  onToggleDetectionMode: () => void;
}

const CapabilityViewport: React.FC<CapabilityViewportProps> = ({
  activeIndex,
  noDetectionMode,
  onToggleDetectionMode,
}) => {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="w-full bg-surface-soft rounded-none overflow-hidden">
      {/* Single top hairline separating viewport header from visual */}
      <div className="px-unit-24 py-unit-16 bg-surface border-b border-outline flex items-center justify-between gap-unit-16">
        <span className="type-mono-caption text-on-surface">
          {CAPABILITIES_CONTENT.items[activeIndex]?.num} ·{' '}
          {CAPABILITIES_CONTENT.items[activeIndex]?.title}
        </span>
        <span className="type-mono-caption text-on-surface-secondary">Sample data</span>
      </div>

      <div
        key={activeIndex}
        className="p-unit-24 lg:p-unit-32 bg-surface-soft min-h-[380px] lg:min-h-[440px] flex flex-col justify-between"
        style={{
          animation: reduced
            ? `fadeUp ${MOTION_TIMING.reducedCrossfadeDuration}ms ease-in-out forwards`
            : `tagUnfold ${MOTION_TIMING.crossfadeDuration}ms ${HOVER_CROSSFADE} forwards`,
        }}
      >
        {activeIndex === 0 && (
          <div className="flex flex-col gap-unit-24">
            <div className="relative w-full aspect-[4/3] max-h-[280px] overflow-hidden rounded-none">
              <img
                src="/images/hero-before.jpg"
                alt="Field inspection road photograph"
                width={720}
                height={540}
                loading="eager"
                className="w-full h-full object-cover object-[66%_72%] rounded-none"
              />
              <div className="absolute left-[12px] bottom-[12px] bg-surface/[0.94] px-[10px] py-[4px] rounded-tag">
                <span className="type-mono-caption text-on-surface">
                  Segment 04 · 12.9716° N, 77.5946° E
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-unit-16 pt-unit-8">
              <div>
                <div className="type-mono-caption text-on-surface-secondary">Road / Segment</div>
                <div className="type-mono-readout text-on-surface mt-[4px]">Ring Rd · Seg 04</div>
              </div>
              <div>
                <div className="type-mono-caption text-on-surface-secondary">Date</div>
                <div className="type-mono-readout text-on-surface mt-[4px]">09 Mar 2026</div>
              </div>
              <div>
                <div className="type-mono-caption text-on-surface-secondary">Source</div>
                <div className="type-mono-readout text-on-surface mt-[4px]">Field Inspector</div>
              </div>
              <div>
                <div className="type-mono-caption text-on-surface-secondary">Notes</div>
                <div className="type-mono-readout text-on-surface mt-[4px]">Right-lane spalling</div>
              </div>
            </div>
          </div>
        )}

        {activeIndex === 1 && (
          <div className="flex flex-col gap-unit-16">
            <div className="flex flex-wrap items-center justify-between gap-unit-16">
              <span className="type-mono-readout text-on-surface-secondary">
                Pretrained detection preview · Staff review required
              </span>
              <button
                type="button"
                onClick={onToggleDetectionMode}
                className="type-mono-caption px-[12px] py-[8px] border border-outline bg-surface rounded-tag hover:border-primary hover:text-primary transition-colors min-h-[44px]"
              >
                {noDetectionMode ? 'Show detection state' : 'Show no-detection state'}
              </button>
            </div>
            <div className="relative w-full aspect-[4/3] max-h-[300px] overflow-hidden rounded-none">
              <img
                src={noDetectionMode ? '/images/hero-after.jpg' : '/images/hero-before.jpg'}
                alt={
                  noDetectionMode
                    ? 'Asphalt road surface with no pothole detected'
                    : 'Asphalt road surface with AI pothole boundary suggestion'
                }
                width={720}
                height={540}
                loading="lazy"
                className="w-full h-full object-cover object-[66%_72%] rounded-none"
              />
              {!noDetectionMode && (
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 1440 780"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 885 538 L 968 530 L 1065 546 L 1128 582 L 1142 608 L 1098 638 L 1002 648 L 892 634 L 824 598 L 808 564 L 845 542 Z"
                    fill="#0058DD"
                    fillOpacity="0.08"
                    stroke="#0058DD"
                    strokeWidth="2"
                  />
                </svg>
              )}
              <AnnotationTag
                title={noDetectionMode ? 'No pothole detected' : 'Potential Pothole Detected'}
                className="absolute right-[16px] top-[16px]"
              >
                <span className="type-mono-caption text-on-surface-secondary">
                  {noDetectionMode
                    ? '0 regions · Human review available'
                    : '94% Confidence · Suggested region'}
                </span>
              </AnnotationTag>
            </div>
          </div>
        )}

        {activeIndex === 2 && (
          <div className="flex flex-col gap-unit-24">
            <div className="flex flex-wrap items-baseline justify-between gap-unit-16 pb-unit-16 border-b border-outline">
              <div>
                <div className="type-mono-caption text-on-surface-secondary">
                  Example priority breakdown
                </div>
                <div className="type-h3 text-on-surface mt-[4px]">68 / 100 · High</div>
              </div>
              <span className="type-mono-caption text-primary">
                Estimated severity: Moderate
              </span>
            </div>

            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="py-[8px] type-mono-caption text-on-surface-secondary font-medium">
                    Factor
                  </th>
                  <th className="py-[8px] type-mono-caption text-on-surface-secondary font-medium text-right">
                    Prototype weight
                  </th>
                  <th className="py-[8px] type-mono-caption text-on-surface-secondary font-medium text-right">
                    Sample points
                  </th>
                </tr>
              </thead>
              <tbody>
                {CAPABILITIES_CONTENT.priorityFactors.map((row) => (
                  <tr key={row.factor}>
                    <td className="py-[10px] type-small text-on-surface">{row.factor}</td>
                    <td className="py-[10px] type-mono-readout text-on-surface-secondary text-right tabular-nums">
                      {row.maxPoints} pts
                    </td>
                    <td className="py-[10px] type-mono-readout text-on-surface text-right tabular-nums font-medium">
                      {row.samplePoints}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex flex-wrap items-center justify-between gap-unit-16 pt-unit-8">
              <div className="flex flex-wrap gap-unit-16 type-mono-caption text-on-surface-secondary">
                {CAPABILITIES_CONTENT.priorityBands.map((b) => (
                  <span key={b.band}>
                    {b.band} {b.range}
                  </span>
                ))}
              </div>
              <span className="type-mono-caption text-on-surface-secondary">
                Prototype decision-support score, not a certified assessment.
              </span>
            </div>
          </div>
        )}

        {activeIndex === 3 && (
          <div className="flex flex-col gap-unit-16">
            <div className="flex flex-wrap gap-unit-8">
              {['Priority: High', 'Severity: All', 'Status: Open', 'Road: Seg 04'].map((filter) => (
                <span
                  key={filter}
                  className="type-mono-caption px-[10px] py-[4px] bg-surface rounded-tag text-on-surface-secondary"
                >
                  {filter}
                </span>
              ))}
            </div>
            <div className="relative w-full h-[280px] bg-surface overflow-hidden">
              <svg
                viewBox="0 0 640 280"
                className="w-full h-full"
                role="img"
                aria-label="Static illustrative road segment map with three report markers"
              >
                <path d="M 40 220 Q 190 180 320 135 T 600 55" fill="none" stroke="#D8DBE3" strokeWidth="14" />
                <path d="M 40 220 Q 190 180 320 135 T 600 55" fill="none" stroke="#6985B4" strokeWidth="1.5" strokeDasharray="6 6" />
                <path d="M 140 30 L 260 250" fill="none" stroke="#D8DBE3" strokeWidth="8" />
                <path d="M 410 20 L 490 260" fill="none" stroke="#D8DBE3" strokeWidth="8" />

                <g transform="translate(190, 174)">
                  <circle r="7" fill="#FFFFFF" stroke="#41537A" strokeWidth="2" />
                  <text x="14" y="4" fill="#41537A" fontSize="12" fontFamily="IBM Plex Mono, monospace">
                    RPT-104 · MEDIUM
                  </text>
                </g>
                <g transform="translate(328, 132)">
                  <circle r="9" fill="#0058DD" />
                  <circle r="15" fill="none" stroke="#0058DD" strokeWidth="1.5" />
                  <text x="20" y="4" fill="#364056" fontSize="12" fontFamily="IBM Plex Mono, monospace" fontWeight="500">
                    RPT-108 · HIGH (68)
                  </text>
                </g>
                <g transform="translate(492, 84)">
                  <circle r="7" fill="#FFFFFF" stroke="#41537A" strokeWidth="2" />
                  <text x="-126" y="-14" fill="#41537A" fontSize="12" fontFamily="IBM Plex Mono, monospace">
                    RPT-112 · VERIFIED
                  </text>
                </g>
              </svg>
            </div>
          </div>
        )}

        {activeIndex === 4 && (
          <div className="flex flex-col gap-unit-24">
            <p className="type-mono-readout text-on-surface-secondary">
              Responsibility classification determines repair-assignment eligibility.
            </p>
            <div className="space-y-unit-16">
              {CAPABILITIES_CONTENT.responsibilityRows.map((row) => (
                <div
                  key={row.type}
                  className="bg-surface p-unit-16 sm:p-unit-24 flex flex-col sm:flex-row sm:items-center justify-between gap-unit-16"
                >
                  <span className="type-h3 text-on-surface">{row.type}</span>
                  <StatusIndicator label={row.eligibility} active={row.eligible} />
                </div>
              ))}
            </div>
            <p className="type-mono-caption text-on-surface-secondary">
              ROADWISE AI does not verify legal contracts or grant permission to work on a road.
            </p>
          </div>
        )}

        {activeIndex === 5 && (
          <div className="flex flex-col gap-unit-24">
            <p className="type-mono-readout text-on-surface-secondary">
              Status lifecycle for eligible repair jobs
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-unit-16">
              {CAPABILITIES_CONTENT.repairStatuses.map((status, idx) => {
                const isHighlight = status === 'Awaiting Verification';
                return (
                  <div
                    key={status}
                    className={`p-unit-16 bg-surface border-t-2 ${
                      isHighlight ? 'border-primary' : 'border-outline'
                    }`}
                  >
                    <NumberedMarker num={`0${idx + 1}`} active={isHighlight} />
                    <div className="type-small font-medium text-on-surface mt-[6px]">
                      {status}
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="type-mono-caption text-on-surface-secondary">
              Jobs return to Needs Rework or Reopened when verification evidence is incomplete.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export const CapabilitiesSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [noDetectionMode, setNoDetectionMode] = useState<boolean>(false);

  return (
    <Section id="capabilities" theme="white" labelledBy="capabilities-heading">
      <Container>
        <div className="max-w-[760px] mb-unit-48 lg:mb-unit-64">
          <Eyebrow className="mb-unit-16">{CAPABILITIES_CONTENT.eyebrow}</Eyebrow>
          <SectionHeading id="capabilities-heading" lines={CAPABILITIES_CONTENT.headlineLines} />
        </div>

        {/* Desktop & Tablet: sticky numbered list + large 7-col viewport */}
        <div className="hidden md:grid grid-cols-8 lg:grid-cols-12 gap-x-unit-24 gap-y-unit-32 items-start">
          <div className="col-span-8 lg:col-span-5 lg:sticky lg:top-[104px]">
            <ul className="border-t border-outline" role="tablist" aria-label="Core capabilities">
              {CAPABILITIES_CONTENT.items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onFocus={() => setActiveIndex(idx)}
                      className={`w-full text-left py-unit-16 lg:py-[20px] pl-unit-16 border-l-2 transition-colors duration-300 min-h-[44px] ${
                        isActive ? 'border-primary' : 'border-transparent'
                      }`}
                    >
                      <div className="flex items-baseline gap-unit-16">
                        <NumberedMarker num={item.num} active={isActive} className="shrink-0" />
                        <div>
                          <div
                            className={`type-h3 ${
                              isActive ? 'text-on-surface' : 'text-on-surface-secondary'
                            }`}
                          >
                            {item.title}
                          </div>
                          {isActive && (
                            <p className="type-body text-on-surface-secondary mt-[8px] max-w-[52ch]">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="col-span-8 lg:col-span-7">
            <CapabilityViewport
              activeIndex={activeIndex}
              noDetectionMode={noDetectionMode}
              onToggleDetectionMode={() => setNoDetectionMode((prev) => !prev)}
            />
          </div>
        </div>

        {/* Mobile: accordion-style list with inline visual per item */}
        <div className="md:hidden border-t border-outline">
          {CAPABILITIES_CONTENT.items.map((item, idx) => {
            const isOpen = idx === activeIndex;
            return (
              <div key={item.id} className="border-b border-outline">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveIndex(idx)}
                  className="w-full text-left py-unit-16 flex items-baseline justify-between gap-unit-16 min-h-[44px]"
                >
                  <div className="flex items-baseline gap-[12px]">
                    <NumberedMarker num={item.num} active={isOpen} />
                    <span className="type-h3 text-on-surface">{item.title}</span>
                  </div>
                  <span className="type-mono-readout text-on-surface-secondary">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-unit-24 flex flex-col gap-unit-16">
                    <p className="type-body text-on-surface-secondary">{item.description}</p>
                    <CapabilityViewport
                      activeIndex={idx}
                      noDetectionMode={noDetectionMode}
                      onToggleDetectionMode={() => setNoDetectionMode((prev) => !prev)}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom row: three clear 16px links with arrows */}
        <div className="mt-unit-48 pt-unit-24 border-t border-outline flex flex-wrap items-center justify-between gap-unit-24">
          <div className="flex flex-wrap items-center gap-unit-24 lg:gap-unit-32">
            <a
              href="#verification"
              className="link-underline font-label text-[16px] leading-[24px] font-medium text-on-surface inline-flex items-center gap-[8px] min-h-[44px]"
            >
              <span>Repair verification</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#recurrence"
              className="link-underline font-label text-[16px] leading-[24px] font-medium text-on-surface inline-flex items-center gap-[8px] min-h-[44px]"
            >
              <span>Recurrence intelligence</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#workflow"
              className="link-underline font-label text-[16px] leading-[24px] font-medium text-on-surface inline-flex items-center gap-[8px] min-h-[44px]"
            >
              <span>Dashboard and reports</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
          <p className="type-mono-readout text-on-surface-secondary">
            {CAPABILITIES_CONTENT.dashboardMetrics.join(' · ')}
          </p>
        </div>
      </Container>
    </Section>
  );
};
