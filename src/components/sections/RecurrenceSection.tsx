import React, { useState } from 'react';
import { RECURRENCE_CONTENT } from '../../data/landingContent';
import { Container, Eyebrow, Section, SectionHeading, StatusIndicator } from '../ui/Primitives';
import { usePrefersReducedMotion, useScrollProgress } from '../../motion';

const MARKER_PCT = [10, 30, 50, 70, 90];

export const RecurrenceSection: React.FC = () => {
  const [trackRef, progress] = useScrollProgress<HTMLDivElement>({
    startOffset: 0.85,
    endOffset: 0.3,
  });
  const reduced = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState<string>('evt-5');

  const drawT = reduced ? 1 : progress;
  const lineLength = 640;
  const dashOffset = lineLength * (1 - drawT);
  const pulseActive = drawT > 0.92;

  return (
    <Section id="recurrence" theme="soft" labelledBy="recurrence-heading">
      <Container>
        {/* Header */}
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-unit-24 gap-y-unit-24 items-end mb-unit-48">
          <div className="col-span-4 md:col-span-6 lg:col-span-7">
            <Eyebrow className="mb-unit-16">{RECURRENCE_CONTENT.eyebrow}</Eyebrow>
            <SectionHeading
              id="recurrence-heading"
              lines={RECURRENCE_CONTENT.headlineLines}
            />
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-start-8 lg:col-span-5">
            <p className="type-body text-on-surface-secondary max-w-[54ch]">
              {RECURRENCE_CONTENT.body}
            </p>
          </div>
        </div>

        {/* Visual-first layout: wide road segment band + timeline on left, repair history on right */}
        <div
          ref={trackRef}
          className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-unit-24 gap-y-unit-32 items-start"
        >
          <div className="col-span-4 md:col-span-8 lg:col-span-7 min-w-0">
            <div className="md:hidden type-mono-caption text-on-surface-secondary mb-[8px]">
              Scroll segment timeline →
            </div>
            <div data-lenis-prevent className="w-full overflow-x-auto pb-[8px]">
              <div className="min-w-[640px]">
                {/* Wide road segment band (21:9) with chainage ticks & pinned markers */}
                <div className="relative w-full aspect-[21/9] overflow-hidden rounded-none bg-outline/20">
                  <img
                    src="/images/road-recurrence.jpg"
                    alt="High-angle view of a road segment showing an older darker repair patch beside fresh damage"
                    width={840}
                    height={360}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center rounded-none select-none"
                  />
                  {/* Pinned markers along road band */}
                  {RECURRENCE_CONTENT.events.map((evt, idx) => {
                    const leftPct = MARKER_PCT[idx];
                    const isSelected = activeId === evt.id;
                    return (
                      <button
                        key={evt.id}
                        type="button"
                        onClick={() => setActiveId(evt.id)}
                        onMouseEnter={() => setActiveId(evt.id)}
                        onFocus={() => setActiveId(evt.id)}
                        aria-label={`${evt.date}: ${evt.status}`}
                        style={{ left: `${leftPct}%` }}
                        className="absolute bottom-[16px] -translate-x-1/2 flex flex-col items-center group"
                      >
                        <span
                          className={`px-[8px] py-[2px] rounded-tag type-mono-caption mb-[6px] whitespace-nowrap ${
                            evt.flagged
                              ? 'bg-primary text-on-primary'
                              : isSelected
                              ? 'bg-on-surface text-surface'
                              : 'bg-surface/[0.94] text-on-surface'
                          }`}
                        >
                          {evt.chainage}
                        </span>
                        <span
                          className={`w-[12px] h-[12px] rounded-full border-2 ${
                            evt.flagged || isSelected
                              ? 'bg-primary border-surface'
                              : 'bg-surface border-on-surface'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Aligned timeline directly beneath */}
                <svg
                  viewBox="0 0 740 84"
                  className="w-full h-auto mt-unit-16"
                  role="img"
                  aria-label="Road segment repair and recurrence timeline"
                >
                  <line x1="60" y1="22" x2="680" y2="22" stroke="#D8DBE3" strokeWidth="2" />
                  <line
                    x1="60"
                    y1="22"
                    x2="680"
                    y2="22"
                    stroke="#0058DD"
                    strokeWidth="2"
                    strokeDasharray={lineLength}
                    strokeDashoffset={dashOffset}
                  />
                  {RECURRENCE_CONTENT.events.map((evt, idx) => {
                    const x = 74 + idx * 148;
                    const threshold = idx / (RECURRENCE_CONTENT.events.length - 1);
                    const visible = drawT >= threshold * 0.85;
                    const isSelected = activeId === evt.id;
                    return (
                      <g
                        key={evt.id}
                        transform={`translate(${x}, 22)`}
                        style={{ opacity: visible ? 1 : 0.25, cursor: 'pointer' }}
                        onClick={() => setActiveId(evt.id)}
                        onMouseEnter={() => setActiveId(evt.id)}
                      >
                        {evt.flagged && pulseActive && (
                          <circle
                            r="14"
                            fill="none"
                            stroke="#0058DD"
                            strokeWidth="1.5"
                            className="recurrence-pulse-once"
                          />
                        )}
                        <circle
                          r={isSelected ? '7' : '5'}
                          fill={evt.flagged || isSelected ? '#0058DD' : '#364056'}
                        />
                        <text
                          x="0"
                          y="26"
                          textAnchor="middle"
                          fill="#364056"
                          fontSize="15"
                          fontFamily="Instrument Sans, sans-serif"
                          fontWeight="500"
                        >
                          {evt.status}
                        </text>
                        <text
                          x="0"
                          y="46"
                          textAnchor="middle"
                          fill="#41537A"
                          fontSize="12"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {evt.date}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-[8px] flex flex-wrap items-center justify-between gap-unit-16">
                  <StatusIndicator label={RECURRENCE_CONTENT.flagLabel} active />
                  <span className="type-mono-caption text-on-surface-secondary">
                    Sample data · Segment 04
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Repair history list beside it at 16px */}
          <div className="col-span-4 md:col-span-8 lg:col-start-9 lg:col-span-4">
            <div className="type-mono-caption text-on-surface mb-[12px]">Repair history</div>
            <ol className="border-t border-outline">
              {RECURRENCE_CONTENT.events.map((evt) => {
                const isSelected = activeId === evt.id;
                return (
                  <li
                    key={evt.id}
                    onMouseEnter={() => setActiveId(evt.id)}
                    className={`py-unit-16 pl-unit-16 border-l-2 transition-colors duration-300 ${
                      isSelected ? 'border-l-primary bg-surface' : 'border-l-transparent'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-unit-8">
                      <span
                        className={`font-display text-[17px] leading-[24px] font-medium ${
                          evt.flagged ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        {evt.status}
                      </span>
                      <span className="type-mono-caption text-on-surface-secondary tabular-nums">
                        {evt.date} · {evt.chainage}
                      </span>
                    </div>
                    <p className="font-body text-[16px] leading-[24px] text-on-surface-secondary mt-[4px]">
                      {evt.note}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
};
