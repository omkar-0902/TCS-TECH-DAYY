import React from 'react';
import { PROBLEM_CONTENT } from '../../data/landingContent';
import { Container, Eyebrow, NumberedMarker, Reveal, Section, SectionHeading } from '../ui/Primitives';
import { useBreakpoint, useMotionMultiplier, usePrefersReducedMotion, useScrollProgress } from '../../motion';

export const ProblemSection: React.FC = () => {
  const [trackRef, progress] = useScrollProgress<HTMLDivElement>({
    startOffset: 0.85,
    endOffset: 0.35,
  });
  const reduced = usePrefersReducedMotion();
  const bp = useBreakpoint();
  const mult = useMotionMultiplier();
  const isMobile = bp === 'mobile';

  // Mobile uses one-time stagger (no scrub); Desktop/Tablet scrub [85, 35]
  const alignT = reduced || isMobile ? 1 : Math.min(1, progress / 0.72);
  const lineT = reduced || isMobile ? 1 : Math.max(0, Math.min(1, (progress - 0.55) / 0.35));

  return (
    <Section id="problem" theme="white" labelledBy="problem-heading">
      <Container>
        <div
          ref={trackRef}
          className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-unit-24 gap-y-unit-48 items-start"
        >
          {/* Left (columns 1–5): eyebrow, H2, lead paragraph */}
          <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:sticky lg:top-[112px]">
            <Eyebrow className="mb-unit-16">{PROBLEM_CONTENT.eyebrow}</Eyebrow>
            <SectionHeading
              id="problem-heading"
              lines={PROBLEM_CONTENT.headlineLines}
              className="mb-unit-24"
            />
            <p className="type-lead text-on-surface-secondary max-w-[52ch]">
              {PROBLEM_CONTENT.body}
            </p>
          </div>

          {/* Right (columns 7–12): composed collage of real artefacts aligning into one record */}
          <div className="col-span-4 md:col-span-4 lg:col-start-7 lg:col-span-6 min-w-0">
            <div className="relative md:pl-unit-32">
              {/* Single blue line connecting aligned artefacts to the resolved caption */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute left-0 top-0 bottom-[28px] w-[2px] bg-primary origin-top"
                style={{
                  transform: `scaleY(${lineT})`,
                  opacity: lineT > 0.02 ? 1 : 0,
                }}
              />

              <div className="space-y-unit-24">
                {/* 1. Camera-roll photo crop */}
                <div
                  className="bg-surface-soft p-unit-16 flex items-center gap-unit-16"
                  style={{
                    transform: `translate3d(${Math.round(-28 * mult * (1 - alignT))}px, ${Math.round(-16 * mult * (1 - alignT))}px, 0) rotate(${-2.4 * (1 - alignT)}deg)`,
                  }}
                >
                  <img
                    src="/images/road-cracks-macro.jpg"
                    alt="Camera-roll inspection photo of cracked asphalt"
                    width={120}
                    height={90}
                    loading="lazy"
                    className="w-[96px] h-[72px] sm:w-[120px] sm:h-[90px] object-cover rounded-none shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="type-mono-caption text-on-surface-secondary">
                      Camera roll · Inspection photo
                    </div>
                    <div className="type-body text-on-surface font-medium mt-[4px]">
                      IMG_4819.JPG — unlinked
                    </div>
                  </div>
                </div>

                {/* 2. Message snippet */}
                <div
                  className="bg-surface-soft p-unit-16 sm:p-unit-24"
                  style={{
                    transform: `translate3d(${20 * (1 - alignT)}px, ${6 * (1 - alignT)}px, 0) rotate(${1.4 * (1 - alignT)}deg)`,
                  }}
                >
                  <div className="type-mono-caption text-on-surface-secondary">
                    Message thread · Location
                  </div>
                  <div className="type-body text-on-surface mt-[4px]">
                    “Near km 14 culvert, eastbound lane — check shoulder.”
                  </div>
                </div>

                {/* 3. Spreadsheet-style rows in mono */}
                <div
                  className="bg-surface-soft p-unit-16 sm:p-unit-24"
                  style={{
                    transform: `translate3d(${-12 * (1 - alignT)}px, ${10 * (1 - alignT)}px, 0) rotate(${-1.1 * (1 - alignT)}deg)`,
                  }}
                >
                  <div className="type-mono-caption text-on-surface-secondary mb-[8px]">
                    Spreadsheet · Repair update
                  </div>
                  <div className="type-mono-readout text-on-surface space-y-[4px] tabular-nums">
                    <div>ROW 83 | SEG-04 | ASSIGNED | —</div>
                    <div>ROW 84 | SEG-04 | PENDING  | NO PHOTO</div>
                  </div>
                </div>

                {/* 4. Paper note */}
                <div
                  className="bg-surface-soft p-unit-16 sm:p-unit-24"
                  style={{
                    transform: `translate3d(${14 * (1 - alignT)}px, ${-6 * (1 - alignT)}px, 0) rotate(${1.6 * (1 - alignT)}deg)`,
                  }}
                >
                  <div className="type-mono-caption text-on-surface-secondary">
                    Paper record · Notes
                  </div>
                  <div className="type-body text-on-surface mt-[4px]">
                    Patching scheduled — follow-up evidence not attached.
                  </div>
                </div>
              </div>

              <div className="pt-unit-24 flex items-center gap-[12px]">
                <span className="w-[16px] h-[2px] bg-primary shrink-0" aria-hidden="true" />
                <p className="type-mono-readout text-on-surface font-medium">
                  {PROBLEM_CONTENT.resolvedCaption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Three large numbered statements (ENTRANCE once, 120ms stagger) */}
        <div className="mt-[48px] md:mt-[64px] pt-unit-32 border-t border-outline grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-unit-24 gap-y-unit-32">
          {PROBLEM_CONTENT.consequences.map((item, idx) => (
            <Reveal key={item.num} delayMs={idx * 120} className="col-span-4 md:col-span-4 lg:col-span-4">
              <div className="mb-[8px]">
                <NumberedMarker num={item.num} active />
              </div>
              <p className="type-h3 text-on-surface">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
};
