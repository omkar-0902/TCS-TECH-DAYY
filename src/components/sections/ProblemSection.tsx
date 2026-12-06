import React from 'react';
import { PROBLEM_CONTENT } from '../../data/landingContent';
import { IMAGE_MANIFEST } from '../../data/imageManifest';
import { Container, Eyebrow, NumberedMarker, Reveal, Section, SectionHeading } from '../ui/Primitives';
import { LaneDivider, PhotoFrame } from '../ui/RoadComponents';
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

  const alignT = reduced || isMobile ? 1 : Math.min(1, progress / 0.72);
  const lineT = reduced || isMobile ? 1 : Math.max(0, Math.min(1, (progress - 0.55) / 0.35));

  const rw03 = IMAGE_MANIFEST['RW-03'];
  const rw04 = IMAGE_MANIFEST['RW-04'];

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

          {/* Right (columns 7–12): large macro photograph RW-03 + overlapping real-DOM fragments */}
          <div className="col-span-4 md:col-span-4 lg:col-start-7 lg:col-span-6 min-w-0">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-unit-24 items-start">
              {/* Unannotated raw damage evidence */}
              <div className="xl:col-span-5">
                <PhotoFrame
                  slot={rw03}
                  reveal="macro"
                  className="w-full aspect-[4/5] xl:aspect-[3/4]"
                />
              </div>

              {/* Four fragments aligning on scroll */}
              <div className="xl:col-span-7 relative md:pl-unit-24">
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute left-0 top-0 bottom-[28px] w-[2px] bg-primary origin-top"
                  style={{
                    transform: `scaleY(${lineT})`,
                    opacity: lineT > 0.02 ? 1 : 0,
                  }}
                />

                <div className="space-y-unit-16">
                  {/* 1. Camera-roll thumbnail from RW-04 */}
                  <div
                    className="bg-surface-soft p-unit-16 flex items-center gap-unit-16"
                    style={{
                      transform: `translate3d(${Math.round(-24 * mult * (1 - alignT))}px, ${Math.round(-12 * mult * (1 - alignT))}px, 0) rotate(${-2.2 * (1 - alignT)}deg)`,
                    }}
                  >
                    <img
                      src={rw04.src}
                      srcSet={rw04.srcSet}
                      sizes="88px"
                      alt={rw04.alt}
                      width={88}
                      height={88}
                      loading="lazy"
                      className="w-[72px] h-[72px] object-cover rounded-none shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="type-mono-caption text-on-surface-secondary">
                        Camera roll · Inspection photo
                      </div>
                      <div className="type-small text-on-surface font-medium mt-[4px]">
                        IMG_4819.JPG — unlinked
                      </div>
                    </div>
                  </div>

                  {/* 2. Message snippet */}
                  <div
                    className="bg-surface-soft p-unit-16"
                    style={{
                      transform: `translate3d(${Math.round(20 * mult * (1 - alignT))}px, ${Math.round(6 * mult * (1 - alignT))}px, 0) rotate(${1.4 * (1 - alignT)}deg)`,
                    }}
                  >
                    <div className="type-mono-caption text-on-surface-secondary">
                      Message thread · Location
                    </div>
                    <div className="type-small text-on-surface mt-[4px]">
                      “Near km 14 culvert, eastbound lane — check shoulder.”
                    </div>
                  </div>

                  {/* 3. Spreadsheet-style rows */}
                  <div
                    className="bg-surface-soft p-unit-16"
                    style={{
                      transform: `translate3d(${Math.round(-12 * mult * (1 - alignT))}px, ${Math.round(10 * mult * (1 - alignT))}px, 0) rotate(${-1.1 * (1 - alignT)}deg)`,
                    }}
                  >
                    <div className="type-mono-caption text-on-surface-secondary mb-[6px]">
                      Spreadsheet · Repair update
                    </div>
                    <div className="type-mono-readout text-on-surface space-y-[2px] tabular-nums">
                      <div>ROW 83 | SEG-04 | ASSIGNED | —</div>
                      <div>ROW 84 | SEG-04 | PENDING | NO PHOTO</div>
                    </div>
                  </div>

                  {/* 4. Paper note */}
                  <div
                    className="bg-surface-soft p-unit-16"
                    style={{
                      transform: `translate3d(${Math.round(14 * mult * (1 - alignT))}px, ${Math.round(-6 * mult * (1 - alignT))}px, 0) rotate(${1.6 * (1 - alignT)}deg)`,
                    }}
                  >
                    <div className="type-mono-caption text-on-surface-secondary">
                      Paper record · Notes
                    </div>
                    <div className="type-small text-on-surface mt-[4px]">
                      Patching scheduled — follow-up evidence not attached.
                    </div>
                  </div>
                </div>

                <div className="pt-unit-16 flex items-center gap-[12px]">
                  <span className="w-[16px] h-[2px] bg-primary shrink-0" aria-hidden="true" />
                  <p className="type-mono-readout text-on-surface font-medium">
                    {PROBLEM_CONTENT.resolvedCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* LaneDivider separating consequences */}
        <LaneDivider className="mt-[48px] md:mt-[64px] mb-unit-32" />

        {/* Three large numbered statements */}
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-unit-24 gap-y-unit-32">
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
