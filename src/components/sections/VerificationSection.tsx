import React, { useEffect, useRef, useState } from 'react';
import { VERIFICATION_CONTENT } from '../../data/landingContent';
import { IMAGE_MANIFEST } from '../../data/imageManifest';
import {
  Container,
  Eyebrow,
  Reveal,
  Section,
  SectionHeading,
  StatusIndicator,
} from '../ui/Primitives';
import { SegmentTag } from '../ui/RoadComponents';
import { useMotionFrame, usePrefersReducedMotion, useReveal } from '../../motion';

export const VerificationSection: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [revealRef, inView] = useReveal<HTMLDivElement>(true);
  const reduced = usePrefersReducedMotion();
  const targetPctRef = useRef<number>(50);
  const displayPctRef = useRef<number>(50);
  const [splitPct, setSplitPct] = useState<number>(50);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const [dragging, setDragging] = useState<boolean>(false);

  const rw05 = IMAGE_MANIFEST['RW-05'];
  const rw06 = IMAGE_MANIFEST['RW-06'];

  useEffect(() => {
    if (reduced || hasInteracted || !inView) return;
    const t1 = window.setTimeout(() => { targetPctRef.current = 72; }, 250);
    const t2 = window.setTimeout(() => { targetPctRef.current = 34; }, 1050);
    const t3 = window.setTimeout(() => { targetPctRef.current = 50; }, 1950);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [inView, hasInteracted, reduced]);

  useMotionFrame(() => {
    if (reduced) {
      if (displayPctRef.current !== targetPctRef.current) {
        displayPctRef.current = targetPctRef.current;
        setSplitPct(targetPctRef.current);
      }
      return;
    }
    const diff = targetPctRef.current - displayPctRef.current;
    if (Math.abs(diff) > 0.08) {
      displayPctRef.current += diff * 0.2;
      setSplitPct(Math.round(displayPctRef.current * 10) / 10);
    } else if (displayPctRef.current !== targetPctRef.current) {
      displayPctRef.current = targetPctRef.current;
      setSplitPct(targetPctRef.current);
    }
  });

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    targetPctRef.current = Math.round(pct * 10) / 10;
  };

  useEffect(() => {
    if (!dragging) return;
    const onPointerMove = (e: PointerEvent) => updateFromClientX(e.clientX);
    const onPointerUp = () => setDragging(false);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [dragging]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    setHasInteracted(true);
    const step = e.shiftKey ? 10 : 2;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      targetPctRef.current = Math.max(0, targetPctRef.current - step);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      targetPctRef.current = Math.min(100, targetPctRef.current + step);
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      targetPctRef.current = Math.max(0, targetPctRef.current - 10);
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      targetPctRef.current = Math.min(100, targetPctRef.current + 10);
    } else if (e.key === 'Home') {
      e.preventDefault();
      targetPctRef.current = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      targetPctRef.current = 100;
    }
  };

  return (
    <Section id="verification" theme="white" labelledBy="verification-heading" className="!pt-0">
      <div ref={revealRef} className="w-full mb-unit-48 lg:mb-unit-64">
        <div
          style={{
            clipPath: reduced || inView ? 'inset(0 0 0 0)' : 'inset(0 50% 0 50%)',
            transition: reduced ? undefined : 'clip-path 1200ms cubic-bezier(0.33, 1, 0.68, 1)',
          }}
        >
          <div
            ref={stageRef}
            onPointerDown={(e) => {
              setHasInteracted(true);
              setDragging(true);
              updateFromClientX(e.clientX);
            }}
            style={{ touchAction: 'pan-y' }}
            className="relative w-full aspect-[4/5] md:aspect-[2/1] md:min-h-[70vh] max-h-[820px] overflow-hidden rounded-none select-none bg-surface-soft cursor-pointer"
          >
            <img
              src={rw05.src}
              srcSet={rw05.srcSet}
              sizes={rw05.sizes}
              alt={rw05.alt}
              width={rw05.width}
              height={rw05.height}
              loading="eager"
              decoding="async"
              style={{ objectPosition: rw05.focalPoint }}
              className="absolute inset-0 w-full h-full object-cover rounded-none"
            />

            <div
              className="absolute inset-0 w-full h-full"
              style={{ clipPath: `inset(0 0 0 ${splitPct}%)` }}
            >
              <img
                src={rw06.src}
                srcSet={rw06.srcSet}
                sizes={rw06.sizes}
                alt={rw06.alt}
                width={rw06.width}
                height={rw06.height}
                loading="eager"
                decoding="async"
                style={{ objectPosition: rw06.focalPoint }}
                className="w-full h-full object-cover rounded-none"
              />
            </div>

            <SegmentTag
              segment="SEG-04 · CH 0+240"
              title="Before"
              className={`absolute left-[20px] md:left-[var(--page-gutter)] top-[20px] md:top-unit-32 z-10 transition-opacity duration-200 ${
                splitPct < 14 ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <SegmentTag
              segment="SEG-04 · CH 0+240"
              title="After"
              className={`absolute right-[20px] md:right-[var(--page-gutter)] top-[20px] md:top-unit-32 z-10 transition-opacity duration-200 ${
                splitPct > 86 ? 'opacity-0' : 'opacity-100'
              }`}
            />

            <div
              className={`pointer-events-none absolute left-1/2 bottom-[20px] -translate-x-1/2 z-10 bg-surface/[0.94] px-[12px] py-[4px] rounded-tag transition-opacity duration-300 ${
                hasInteracted ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <span className="type-mono-caption text-on-surface-secondary">Drag to compare</span>
            </div>

            {/* 3px white dashed lane-marking divider + 48px handle */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Before and after repair comparison"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(splitPct)}
              aria-valuetext={`${Math.round(splitPct)}% before, ${Math.round(100 - splitPct)}% after`}
              onKeyDown={handleKeyDown}
              onPointerDown={(e) => {
                e.stopPropagation();
                e.currentTarget.setPointerCapture(e.pointerId);
                setHasInteracted(true);
                setDragging(true);
                updateFromClientX(e.clientX);
              }}
              style={{ left: `${splitPct}%` }}
              className="absolute top-0 bottom-0 z-20 -translate-x-1/2 flex flex-col items-center cursor-grab active:cursor-grabbing touch-none focus-visible:outline-none group"
            >
              <svg aria-hidden="true" viewBox="0 0 4 400" preserveAspectRatio="none" className="w-[3px] flex-1">
                <line x1="2" y1="0" x2="2" y2="400" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="14 10" />
              </svg>
              <div
                className={`rounded-full bg-surface border border-outline shadow-[0_2px_10px_rgba(54,64,86,0.12)] group-focus-visible:ring-2 group-focus-visible:ring-primary group-focus-visible:ring-offset-2 flex items-center justify-center shrink-0 transition-all duration-200 ${
                  dragging
                    ? 'w-[52px] h-[52px] md:w-[56px] md:h-[56px]'
                    : 'w-[44px] h-[44px] md:w-[48px] md:h-[48px]'
                }`}
              >
                <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
                  <path d="M5.5 1.5L1 6L5.5 10.5" stroke="#364056" strokeWidth="1.5" strokeLinecap="square" />
                  <path d="M12.5 1.5L17 6L12.5 10.5" stroke="#364056" strokeWidth="1.5" strokeLinecap="square" />
                </svg>
              </div>
              <svg aria-hidden="true" viewBox="0 0 4 400" preserveAspectRatio="none" className="w-[3px] flex-1">
                <line x1="2" y1="0" x2="2" y2="400" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="14 10" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <Container>
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-unit-24 gap-y-unit-24 items-end mb-unit-48">
          <div className="col-span-4 md:col-span-5 lg:col-span-7">
            <Eyebrow className="mb-unit-16">{VERIFICATION_CONTENT.eyebrow}</Eyebrow>
            <SectionHeading
              id="verification-heading"
              lines={VERIFICATION_CONTENT.headlineLines}
              className="mb-unit-24"
            />
            <p className="type-lead text-on-surface-secondary max-w-[58ch]">
              {VERIFICATION_CONTENT.body}
            </p>
          </div>

          <div className="col-span-4 md:col-span-3 lg:col-start-9 lg:col-span-4 flex flex-col gap-[8px]">
            <StatusIndicator label="Awaiting verification · Verification Officer review required" active />
            <p className="type-mono-readout text-on-surface font-medium">
              {VERIFICATION_CONTENT.caption}
            </p>
          </div>
        </div>

        <div className="pt-unit-32 border-t border-outline grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-unit-24 gap-y-unit-24">
          {VERIFICATION_CONTENT.outcomes.map((outcome, idx) => (
            <Reveal
              key={outcome.label}
              delayMs={idx * 120}
              className="col-span-4 md:col-span-4 lg:col-span-4 p-unit-16 -mx-unit-16"
            >
              <h3 className="type-h3 text-on-surface mb-[8px] link-underline inline-block">
                {outcome.label}
              </h3>
              <p className="type-body text-on-surface-secondary">{outcome.note}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
};
