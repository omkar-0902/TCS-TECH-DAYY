import React from 'react';
import { WORKFLOW_CONTENT } from '../../data/landingContent';
import { Container, Eyebrow, NumberedMarker, Section, SectionHeading } from '../ui/Primitives';
import { usePrefersReducedMotion, useScrollProgress } from '../../motion';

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
    <Section id="workflow" theme="white" labelledBy="workflow-heading">
      <Container>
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

        {/* Desktop (lg+): Horizontal 2px path with 20px nodes, no dead spacer */}
        <div className="hidden lg:block">
          <div className="relative pt-[10px]">
            <div className="relative h-[2px] w-full bg-outline mb-unit-32">
              <div
                className="h-full bg-primary origin-left"
                style={{ transform: `scaleX(${t})` }}
              />
            </div>

            <div className="grid grid-cols-5 gap-x-unit-24 relative">
              {WORKFLOW_CONTENT.nodes.map((node, idx) => {
                const isActive = reduced ? true : idx <= activeNodeIdx;
                const isCurrent = reduced ? idx === 4 : idx === activeNodeIdx;

                return (
                  <div key={node.step} className="relative">
                    {/* 20px node with mono numeral */}
                    <div
                      aria-hidden="true"
                      className={`w-[20px] h-[20px] rounded-full border-2 -mt-[43px] mb-unit-24 flex items-center justify-center transition-colors duration-300 ${
                        isCurrent
                          ? 'bg-primary border-primary text-on-primary'
                          : isActive
                          ? 'bg-surface border-primary text-primary'
                          : 'bg-surface border-outline text-on-surface-secondary'
                      }`}
                    >
                      <span className="w-[6px] h-[6px] rounded-full bg-current" />
                    </div>

                    <div className="mb-[6px]">
                      <NumberedMarker num={node.step} active={isCurrent} />
                    </div>
                    <h3
                      className={`font-display text-[24px] leading-[1.2] tracking-[-0.02em] font-medium mb-[8px] transition-colors duration-300 ${
                        isActive ? 'text-on-surface' : 'text-on-surface-secondary'
                      }`}
                    >
                      {node.role}
                    </h3>
                    <p className="font-body text-[16px] leading-[1.55] text-on-surface-secondary">
                      {node.description}
                    </p>

                    {/* Road-responsibility gate bracket between node 3 and 4 */}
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

          {/* Segmented status tab row at 13-14px */}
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

        {/* Tablet & Mobile (< 1024px): Vertical timeline */}
        <div className="lg:hidden">
          <ol className="relative border-l-2 border-outline pl-unit-24 space-y-unit-24">
            {WORKFLOW_CONTENT.nodes.map((node, idx) => (
              <li key={node.step} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-[4px] w-[16px] h-[16px] rounded-full bg-surface border-2 border-primary"
                />
                <div className="type-mono-caption text-primary mb-[4px]">
                  {node.step} · {node.activeStatus}
                </div>
                <h3 className="font-display text-[22px] leading-[1.2] font-medium text-on-surface mb-[6px]">
                  {node.role}
                </h3>
                <p className="type-body text-on-surface-secondary">{node.description}</p>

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
              </li>
            ))}
          </ol>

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
