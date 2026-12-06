import React from 'react';
import { WORKFLOW_CONTENT } from '../../data/landingContent';
import { Container, Eyebrow, Section, SectionHeading } from '../ui/Primitives';
import { InspectionPoint, RoadRibbon } from '../ui/RoadComponents';
import { usePrefersReducedMotion, useScrollProgress } from '../../motion';

const ROLE_CHAINAGES = ['CH 0+000', 'CH 0+240', 'CH 0+480', 'CH 0+720', 'CH 0+960'];

export const WorkflowSection: React.FC = () => {
  const reduced = usePrefersReducedMotion();
  const [trackRef, progress] = useScrollProgress<HTMLDivElement>({
    startOffset: 0.7,
    endOffset: 0.2,
  });

  const t = reduced ? 1 : progress;
  const activeNodeIdx = Math.min(
    WORKFLOW_CONTENT.nodes.length - 1,
    Math.floor(t * WORKFLOW_CONTENT.nodes.length)
  );

  return (
    <Section
      id="workflow"
      theme="white"
      labelledBy="workflow-heading"
      className="relative overflow-hidden"
    >
      {/* Faint static SVG route-network pattern behind section (#6985B4 at 7%) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 700"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.07]"
      >
        <path d="M 0 180 Q 360 240 720 140 T 1440 220" fill="none" stroke="#6985B4" strokeWidth="1" />
        <path d="M 120 0 L 420 700" fill="none" stroke="#6985B4" strokeWidth="1" />
        <path d="M 980 0 L 1180 700" fill="none" stroke="#6985B4" strokeWidth="1" />
        <path d="M 0 520 Q 520 440 1440 580" fill="none" stroke="#6985B4" strokeWidth="1" />
      </svg>

      <Container className="relative z-10">
        <div
          ref={trackRef}
          className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-unit-24 gap-y-unit-24 items-end mb-unit-48 lg:mb-unit-64"
        >
          <div className="col-span-4 md:col-span-6 lg:col-span-6">
            <Eyebrow className="mb-unit-16">{WORKFLOW_CONTENT.eyebrow}</Eyebrow>
            <SectionHeading id="workflow-heading" lines={WORKFLOW_CONTENT.headlineLines} />
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-start-8 lg:col-span-5">
            <p className="type-body text-on-surface-secondary mb-[8px]">
              {WORKFLOW_CONTENT.body}
            </p>
            <p className="type-mono-readout text-on-surface font-medium">
              {WORKFLOW_CONTENT.authorityNote}
            </p>
          </div>
        </div>

        {/* Desktop (lg+): Horizontal RoadRibbon + 5 InspectionPoints + 168px 4:3 thumbnails */}
        <div className="hidden lg:block">
          <div className="relative pt-[8px]">
            <RoadRibbon orientation="horizontal" progress={t} className="mb-unit-24" />

            <div className="grid grid-cols-5 gap-x-unit-24 relative">
              {WORKFLOW_CONTENT.nodes.map((node, idx) => {
                const isActive = reduced ? true : idx <= activeNodeIdx;
                const isCurrent = reduced ? idx === 4 : idx === activeNodeIdx;

                return (
                  <div key={node.step} className="relative">
                    <div className="mb-unit-16">
                      <InspectionPoint
                        chainage={`${node.step} · ${ROLE_CHAINAGES[idx]}`}
                        active={isCurrent}
                        hollow={!isActive}
                      />
                    </div>

                    <h3
                      className={`font-display text-[22px] leading-[1.2] tracking-[-0.02em] font-medium mb-[8px] transition-colors duration-300 ${
                        isActive ? 'text-on-surface' : 'text-on-surface-secondary'
                      }`}
                    >
                      {node.role}
                    </h3>
                    <p className="font-body text-[16px] leading-[1.55] text-on-surface-secondary">
                      {node.description}
                    </p>

                    {/* Road-responsibility gate checkpoint between node 3 and 4 */}
                    {idx === 2 && (
                      <div className="mt-unit-24 pl-unit-16 border-l-2 border-primary">
                        <div className="type-mono-caption text-primary">
                          Gate · {WORKFLOW_CONTENT.gateTitle}
                        </div>
                        <p className="type-small text-on-surface-secondary mt-[4px]">
                          {WORKFLOW_CONTENT.gateNote}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-unit-48 pt-unit-16 border-t border-outline grid grid-cols-6 gap-x-unit-16">
            {WORKFLOW_CONTENT.statusRail.map((status, idx) => {
              const isMatch = idx === activeNodeIdx || (activeNodeIdx === 4 && idx >= 4);
              return (
                <div
                  key={status}
                  className={`pt-[12px] border-t-2 -mt-[17px] transition-colors duration-300 ${
                    isMatch ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <span
                    className={`font-mono text-[13px] leading-[18px] tracking-[0.04em] uppercase ${
                      isMatch ? 'text-primary font-medium' : 'text-on-surface-secondary'
                    }`}
                  >
                    {status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tablet & Mobile (< 1024px): Vertical RoadRibbon + 96px thumbnails */}
        <div className="lg:hidden">
          <div className="relative pl-[32px]">
            <div className="absolute left-0 top-0 bottom-0">
              <RoadRibbon orientation="vertical" progress={t} />
            </div>

            <ol className="space-y-unit-24">
              {WORKFLOW_CONTENT.nodes.map((node, idx) => (
                  <li key={node.step} className="relative">
                    <div>
                      <InspectionPoint
                        chainage={`${node.step} · ${node.activeStatus}`}
                        active={idx <= activeNodeIdx}
                        className="mb-[4px]"
                      />
                      <h3 className="font-display text-[20px] leading-[1.2] font-medium text-on-surface mb-[4px]">
                        {node.role}
                      </h3>
                      <p className="type-small text-on-surface-secondary">{node.description}</p>

                      {idx === 2 && (
                        <div className="mt-unit-16 pl-unit-16 border-l-2 border-primary">
                          <div className="type-mono-caption text-primary">
                            Gate · {WORKFLOW_CONTENT.gateTitle}
                          </div>
                          <p className="type-small text-on-surface-secondary mt-[4px]">
                            {WORKFLOW_CONTENT.gateNote}
                          </p>
                        </div>
                      )}
                    </div>
                  </li>
              ))}
            </ol>
          </div>

          <div className="mt-unit-32 pt-unit-16 border-t border-outline flex flex-wrap gap-x-unit-16 gap-y-unit-8">
            {WORKFLOW_CONTENT.statusRail.map((status) => (
              <span key={status} className="type-mono-caption text-on-surface-secondary">
                {status}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};
