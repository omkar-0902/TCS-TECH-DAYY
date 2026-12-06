import React, { useState } from 'react';
import { CAPABILITIES_CONTENT } from '../../data/landingContent';
import { IMAGE_MANIFEST } from '../../data/imageManifest';
import {
  Container,
  Eyebrow,
  NumberedMarker,
  Section,
  SectionHeading,
  StatusIndicator,
} from '../ui/Primitives';
import { InspectionPoint, SegmentTag } from '../ui/RoadComponents';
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
  const rw02 = IMAGE_MANIFEST['RW-02'];
  const rw03 = IMAGE_MANIFEST['RW-03'];
  const rw07 = IMAGE_MANIFEST['RW-07-LIGHT'];
  const rw08 = IMAGE_MANIFEST['RW-08'];

  return (
    <div className="w-full bg-surface-soft rounded-none overflow-hidden">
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
                src={rw02.src}
                srcSet={rw02.srcSet}
                sizes={rw02.sizes}
                alt={rw02.alt}
                width={rw02.width}
                height={rw02.height}
                loading="eager"
                className="w-full h-full object-cover rounded-none"
              />
              <div className="absolute left-[12px] bottom-[12px] bg-surface/[0.94] px-[10px] py-[4px] rounded-tag">
                <span className="type-mono-caption text-on-surface">
                  SEG-04 · CH 0+240 · 12.9716° N, 77.5946° E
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
                src={noDetectionMode ? rw03.src : rw02.src}
                srcSet={noDetectionMode ? rw03.srcSet : rw02.srcSet}
                sizes={rw02.sizes}
                alt={noDetectionMode ? rw03.alt : rw02.alt}
                width={rw02.width}
                height={rw02.height}
                loading="lazy"
                className="w-full h-full object-cover rounded-none"
              />
              {!noDetectionMode && (
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 800 600"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 220 260 L 360 235 L 540 250 L 630 315 L 645 380 L 560 445 L 380 465 L 220 430 L 170 345 Z"
                    fill="#0058DD"
                    fillOpacity="0.08"
                    stroke="#0058DD"
                    strokeWidth="2.5"
                  />
                </svg>
              )}
              <SegmentTag
                segment="SEG-04 · CH 0+240"
                inspectionRef="INS-0412"
                title={noDetectionMode ? 'No pothole detected' : 'Potential Pothole Detected'}
                className="absolute right-[16px] top-[16px]"
              >
                <span className="type-mono-caption text-on-surface-secondary">
                  {noDetectionMode
                    ? '0 regions · Human review available'
                    : '94% Confidence · Suggested region'}
                </span>
              </SegmentTag>
            </div>
          </div>
        )}

        {activeIndex === 2 && (
          <div className="flex flex-col gap-unit-24">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-unit-16 items-center pb-unit-16 border-b border-outline">
              <div className="sm:col-span-7">
                <div className="type-mono-caption text-on-surface-secondary">
                  Example priority breakdown
                </div>
                <div className="type-h3 text-on-surface mt-[4px]">68 / 100 · High</div>
                <span className="type-mono-caption text-primary">
                  Estimated severity: Moderate
                </span>
              </div>
              <div className="sm:col-span-5">
                <img
                  src={rw07.src}
                  srcSet={rw07.srcSet}
                  sizes="260px"
                  alt={rw07.alt}
                  width={rw07.width}
                  height={rw07.height}
                  loading="lazy"
                  className="w-full h-[84px] object-cover rounded-none"
                />
              </div>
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
              {['Priority: High', 'Severity: All', 'Status: Open', 'Illustrative map context'].map(
                (filter) => (
                  <span
                    key={filter}
                    className="type-mono-caption px-[10px] py-[4px] bg-surface rounded-tag text-on-surface-secondary"
                  >
                    {filter}
                  </span>
                )
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-unit-16 items-stretch">
              <div className="sm:col-span-7 relative h-[260px] overflow-hidden bg-surface">
                <img
                  src={rw08.src}
                  srcSet={rw08.srcSet}
                  sizes="420px"
                  alt={rw08.alt}
                  width={rw08.width}
                  height={rw08.height}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute left-[22%] top-[58%] bg-surface/[0.92] px-[8px] py-[4px] rounded-tag">
                  <InspectionPoint chainage="RPT-104" />
                </div>
                <div className="absolute left-[46%] top-[42%] bg-surface/[0.94] px-[8px] py-[4px] rounded-tag">
                  <InspectionPoint chainage="RPT-108 · 68" active />
                </div>
                <div className="absolute left-[68%] top-[28%] bg-surface/[0.92] px-[8px] py-[4px] rounded-tag">
                  <InspectionPoint chainage="RPT-112" />
                </div>
              </div>
              <div className="sm:col-span-5 bg-surface p-unit-16 flex flex-col justify-between">
                <div className="type-mono-caption text-on-surface-secondary mb-[8px]">
                  Report list (sample)
                </div>
                <div className="space-y-[12px]">
                  <div className="border-l-2 border-primary pl-[10px]">
                    <div className="type-small font-medium text-on-surface">RPT-108 · CH 0+240</div>
                    <div className="type-mono-caption text-on-surface-secondary">High (68) · Assigned</div>
                  </div>
                  <div className="border-l-2 border-outline pl-[10px]">
                    <div className="type-small font-medium text-on-surface">RPT-104 · CH 0+110</div>
                    <div className="type-mono-caption text-on-surface-secondary">Medium (46) · Under Review</div>
                  </div>
                  <div className="border-l-2 border-outline pl-[10px]">
                    <div className="type-small font-medium text-on-surface">RPT-112 · CH 0+580</div>
                    <div className="type-mono-caption text-on-surface-secondary">Low (22) · Verified</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeIndex === 4 && (
          <div className="flex flex-col gap-unit-16">
            <div className="relative w-full h-[140px] overflow-hidden">
              <img
                src={rw07.src}
                srcSet={rw07.srcSet}
                sizes="600px"
                alt={rw07.alt}
                width={rw07.width}
                height={rw07.height}
                loading="lazy"
                className="w-full h-full object-cover opacity-80"
              />
              <svg viewBox="0 0 600 140" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
                <line x1="20" y1="88" x2="220" y2="68" stroke="#0058DD" strokeWidth="4" />
                <line x1="220" y1="68" x2="410" y2="52" stroke="#0058DD" strokeWidth="4" strokeDasharray="10 6" />
                <line x1="410" y1="52" x2="580" y2="40" stroke="#6985B4" strokeWidth="4" strokeDasharray="6 6" />
              </svg>
            </div>
            <div className="space-y-unit-8">
              {CAPABILITIES_CONTENT.responsibilityRows.map((row) => (
                <div
                  key={row.type}
                  className="bg-surface p-unit-16 flex flex-col sm:flex-row sm:items-center justify-between gap-unit-8"
                >
                  <span className="type-small font-medium text-on-surface">{row.type}</span>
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
