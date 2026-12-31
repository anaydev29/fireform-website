import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  FileTextIcon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
} from './Icons';

interface HeroDemoProps {
  lightboxOpen: boolean;
}

const SCAN_SECONDS = 8.35;
const CYCLE_SECONDS = 12;
const FADE_SECONDS = 0.65;
const WAVE_BAR_COUNT = 69;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => {
  const x = clamp(v);
  return x * x * (3 - 2 * x);
};

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function HeroDemo({ lightboxOpen }: HeroDemoProps) {
  const { t } = useTranslation();

  const [sampleIndex, setSampleIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !getInitialReducedMotion());

  const demoRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const spokenRef = useRef<HTMLSpanElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);
  const sampleRefs = useRef<Array<HTMLDivElement | null>>([]);

  const playingRef = useRef(playing);
  const lightboxOpenRef = useRef(lightboxOpen);
  const sampleIndexRef = useRef(sampleIndex);
  const inViewRef = useRef(false);
  const secondsRef = useRef(playing ? 0 : SCAN_SECONDS);
  const lastTimeRef = useRef<number | null>(null);
  const frameIdRef = useRef<number | null>(null);

  const metricsRef = useRef<{
    scanStart: number;
    scanLength: number;
    fields: Array<{ value: HTMLElement; top: number; height: number }>;
    rows: Array<{ top: number; phrase: string }>;
  }>({
    scanStart: 0,
    scanLength: 0,
    fields: [],
    rows: [],
  });

  const sampleCodes = useMemo(() => [t('home.demo.ics201.code'), t('home.demo.ics209.code')], [t]);
  const barIndices = useMemo(() => Array.from({ length: WAVE_BAR_COUNT }, (_, i) => i), []);

  const renderFrame = useCallback(() => {
    const { scanStart, scanLength, fields, rows } = metricsRef.current;
    const seconds = secondsRef.current;
    const progress = clamp(seconds / SCAN_SECONDS);
    const y = scanStart + progress * scanLength;
    const end = 1 - ease((seconds - CYCLE_SECONDS + FADE_SECONDS) / FADE_SECONDS);

    if (sweepRef.current) {
      sweepRef.current.style.top = `${y}px`;
      sweepRef.current.style.opacity = String(
        Math.min(ease(seconds * 3), ease((SCAN_SECONDS - seconds) * 4)),
      );
    }

    for (const { value, top, height } of fields) {
      const passed = y - top;
      value.style.clipPath =
        passed <= 0
          ? 'inset(0 0 100% 0)'
          : passed >= height
            ? 'none'
            : `inset(0 -2px ${height - passed}px -2px)`;
      value.style.opacity = passed <= 0 ? '0' : String(end);
      value.style.setProperty('--swipe', `${ease(passed / (height || 1)) * 100}%`);
    }

    let phrase = rows[0]?.phrase ?? '';
    for (const row of rows) {
      if (y >= row.top) phrase = row.phrase;
    }
    if (progress === 1) {
      phrase = t('home.demo.readyForReview');
    }
    if (spokenRef.current && spokenRef.current.textContent !== phrase) {
      spokenRef.current.textContent = phrase;
    }

    const waveEl = waveRef.current;
    if (waveEl) {
      const bars = waveEl.children;
      for (let i = 0; i < bars.length; i++) {
        const bar = bars[i] as HTMLElement;
        const x = i / bars.length;
        const amplitude = Math.abs(
          Math.sin(i * 0.8) * Math.cos(i * 0.204) + 0.2 * Math.cos(i * 3),
        );
        const pulse =
          0.48 +
          0.3 * Math.sin(seconds * 5 + i * 0.5) * (1 - ease(seconds - 8)) +
          0.22 * Math.exp(-((x - progress) ** 2) * 50);
        bar.style.transform = `scaleY(${0.1 + amplitude * pulse})`;
        bar.classList.toggle('lit', x <= progress);
      }
    }
  }, [t]);

  const measure = useCallback(() => {
    const paper = sheetRef.current;
    const sample = sampleRefs.current[sampleIndexRef.current];
    if (!paper || !sample) return;

    const top = paper.getBoundingClientRect().top + paper.clientTop;
    const grid = sample.querySelector('.form-grid');
    if (!grid) return;

    const bounds = grid.getBoundingClientRect();
    const fields = Array.from(sample.querySelectorAll<HTMLElement>('.value'), (value) => {
      const box = value.getBoundingClientRect();
      return { value, top: box.top - top, height: box.height };
    });
    const rows = Array.from(sample.querySelectorAll<HTMLElement>('[data-narrative]'), (cell) => ({
      top: cell.getBoundingClientRect().top - top,
      phrase: cell.dataset.narrative ?? '',
    }));

    metricsRef.current = {
      scanStart: bounds.top - top,
      scanLength: bounds.height,
      fields,
      rows,
    };
    renderFrame();
  }, [renderFrame]);

  const syncLoop = useCallback(() => {
    if (frameIdRef.current !== null) {
      cancelAnimationFrame(frameIdRef.current);
      frameIdRef.current = null;
    }
    lastTimeRef.current = null;

    const hero = demoRef.current?.closest('.hero');
    hero?.classList.toggle('paused', !playingRef.current);

    if (
      playingRef.current &&
      inViewRef.current &&
      !document.hidden &&
      !lightboxOpenRef.current
    ) {
      const tick = (time: number) => {
        if (lastTimeRef.current !== null) {
          secondsRef.current =
            (secondsRef.current + Math.min(80, time - lastTimeRef.current) / 1000) %
            CYCLE_SECONDS;
        }
        lastTimeRef.current = time;
        renderFrame();
        frameIdRef.current = requestAnimationFrame(tick);
      };
      frameIdRef.current = requestAnimationFrame(tick);
    }
  }, [renderFrame]);

  useEffect(() => {
    playingRef.current = playing;
    syncLoop();
  }, [playing, syncLoop]);

  useEffect(() => {
    lightboxOpenRef.current = lightboxOpen;
    syncLoop();
  }, [lightboxOpen, syncLoop]);

  useEffect(() => {
    sampleIndexRef.current = sampleIndex;
    secondsRef.current = playingRef.current ? 0 : SCAN_SECONDS;
    measure();
    syncLoop();
  }, [sampleIndex, measure, syncLoop]);

  useEffect(() => {
    const hero = demoRef.current?.closest('.hero');
    const paper = sheetRef.current;

    const reducedQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const onReducedChange = () => {
      const nextPlaying = !reducedQuery?.matches;
      playingRef.current = nextPlaying;
      setPlaying(nextPlaying);
      secondsRef.current = nextPlaying ? 0 : SCAN_SECONDS;
      measure();
      syncLoop();
    };
    reducedQuery?.addEventListener?.('change', onReducedChange);

    const onVisibility = () => syncLoop();
    document.addEventListener('visibilitychange', onVisibility);

    let intersectionObserver: IntersectionObserver | null = null;
    if (hero && typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(([entry]) => {
        inViewRef.current = entry.isIntersecting;
        syncLoop();
      });
      intersectionObserver.observe(hero);
    }

    let resizeObserver: ResizeObserver | null = null;
    if (paper && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(measure);
      resizeObserver.observe(paper);
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    measure();

    return () => {
      if (frameIdRef.current !== null) cancelAnimationFrame(frameIdRef.current);
      reducedQuery?.removeEventListener?.('change', onReducedChange);
      document.removeEventListener('visibilitychange', onVisibility);
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
    };
  }, [measure, syncLoop]);

  const selectSample = (index: number) => {
    setSampleIndex((index + sampleCodes.length) % sampleCodes.length);
  };

  const handleTogglePlay = () => {
    setPlaying((prev) => {
      const next = !prev;
      if (next && secondsRef.current === SCAN_SECONDS) {
        secondsRef.current = 0;
      }
      playingRef.current = next;
      return next;
    });
  };

  const handleReplay = () => {
    playingRef.current = true;
    secondsRef.current = 0;
    setPlaying(true);
    measure();
    syncLoop();
  };

  return (
    <div ref={demoRef} className="demo" role="group" aria-label={t('home.demo.groupAria')}>
      <div className="samplebar">
        <span>
          <FileTextIcon />
          <b id="which" aria-live="polite">
            {sampleCodes[sampleIndex]}
          </b>{' '}
          {t('home.demo.sampleFieldsSuffix')}
        </span>
        <div className="pages">
          <button
            type="button"
            id="prev"
            aria-label={t('home.demo.prevFormAria')}
            onClick={() => selectSample(sampleIndex - 1)}
          >
            <ChevronLeftIcon />
          </button>
          <i className={sampleIndex === 0 ? 'on' : undefined} />
          <i className={sampleIndex === 1 ? 'on' : undefined} />
          <button
            type="button"
            id="next"
            aria-label={t('home.demo.nextFormAria')}
            onClick={() => selectSample(sampleIndex + 1)}
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>

      <div className="stack">
        <div ref={sheetRef} className="sheet">
          <div
            ref={(el) => {
              sampleRefs.current[0] = el;
            }}
            className="sample"
            data-form={t('home.demo.ics201.code')}
            hidden={sampleIndex !== 0}
          >
            <div className="formtitle">{t('home.demo.ics201.title')}</div>
            <div className="form-grid">
              <div className="cell col-6" data-narrative={t('home.demo.ics201.f1Narrative')}>
                {t('home.demo.ics201.f1Label')}
                <div className="value">
                  <mark>{t('home.demo.ics201.f1Value')}</mark>
                </div>
              </div>
              <div className="cell col-6">
                {t('home.demo.ics201.f2Label')}
                <div className="value">
                  <mark>{t('home.demo.ics201.f2Value')}</mark>
                </div>
              </div>
              <div className="cell col-12" data-narrative={t('home.demo.ics201.f3Narrative')}>
                {t('home.demo.ics201.f3Label')}
                <div className="value">
                  <mark>{t('home.demo.ics201.f3Value')}</mark>
                </div>
              </div>
              <div className="cell col-12 long" data-narrative={t('home.demo.ics201.f7Narrative')}>
                {t('home.demo.ics201.f7Label')}
                <div className="value">
                  <mark>{t('home.demo.ics201.f7Value')}</mark>
                </div>
              </div>
              <div className="cell col-12 heading">{t('home.demo.ics201.f8Heading')}</div>
              <div className="cell col-3 line" data-narrative={t('home.demo.ics201.f8Row1Narrative')}>
                <div className="value">
                  <mark>{t('home.demo.ics201.f8Row1Time')}</mark>
                </div>
              </div>
              <div className="cell col-9 line">
                <div className="value">
                  <mark>{t('home.demo.ics201.f8Row1Text')}</mark>
                </div>
              </div>
              <div className="cell col-3 line" data-narrative={t('home.demo.ics201.f8Row2Narrative')}>
                <div className="value">
                  <mark>{t('home.demo.ics201.f8Row2Time')}</mark>
                </div>
              </div>
              <div className="cell col-9 line">
                <div className="value">
                  <mark>{t('home.demo.ics201.f8Row2Text')}</mark>
                </div>
              </div>
              <div className="cell col-7" data-narrative={t('home.demo.ics201.f6Narrative')}>
                {t('home.demo.ics201.f6Label')}
                <div className="value">
                  <mark>{t('home.demo.ics201.f6Value')}</mark>
                </div>
              </div>
              <div className="cell col-5">
                {t('home.demo.ics201.f6PosLabel')}
                <div className="value">
                  <mark>{t('home.demo.ics201.f6PosValue')}</mark>
                </div>
              </div>
            </div>
          </div>

          <div
            ref={(el) => {
              sampleRefs.current[1] = el;
            }}
            className="sample"
            data-form={t('home.demo.ics209.code')}
            hidden={sampleIndex !== 1}
          >
            <div className="formtitle">{t('home.demo.ics209.title')}</div>
            <div className="form-grid">
              <div className="cell col-6" data-narrative={t('home.demo.ics209.f1Narrative')}>
                {t('home.demo.ics209.f1Label')}
                <div className="value">
                  <mark>{t('home.demo.ics209.f1Value')}</mark>
                </div>
              </div>
              <div className="cell col-6">
                {t('home.demo.ics209.f2Label')}
                <div className="value">
                  <mark>{t('home.demo.ics209.f2Value')}</mark>
                </div>
              </div>
              <div className="cell col-12" data-narrative={t('home.demo.ics209.f4Narrative')}>
                {t('home.demo.ics209.f4Label')}
                <div className="value">
                  <mark>{t('home.demo.ics209.f4Value')}</mark>
                </div>
              </div>
              <div className="cell col-12 long" data-narrative={t('home.demo.ics209.locNarrative')}>
                {t('home.demo.ics209.locLabel')}
                <div className="value">
                  <mark>{t('home.demo.ics209.locValue')}</mark>
                </div>
              </div>
              <div className="cell col-12 heading">{t('home.demo.ics209.condHeading')}</div>
              <div className="cell col-3 line" data-narrative={t('home.demo.ics209.cond1Narrative')}>
                <div className="value">
                  <mark>{t('home.demo.ics209.cond1Key')}</mark>
                </div>
              </div>
              <div className="cell col-9 line">
                <div className="value">
                  <mark>{t('home.demo.ics209.cond1Val')}</mark>
                </div>
              </div>
              <div className="cell col-3 line" data-narrative={t('home.demo.ics209.cond2Narrative')}>
                <div className="value">
                  <mark>{t('home.demo.ics209.cond2Key')}</mark>
                </div>
              </div>
              <div className="cell col-9 line">
                <div className="value">
                  <mark>{t('home.demo.ics209.cond2Val')}</mark>
                </div>
              </div>
              <div className="cell col-7" data-narrative={t('home.demo.ics209.countyNarrative')}>
                {t('home.demo.ics209.countyLabel')}
                <div className="value">
                  <mark>{t('home.demo.ics209.countyValue')}</mark>
                </div>
              </div>
              <div className="cell col-5">
                {t('home.demo.ics209.stateLabel')}
                <div className="value">
                  <mark>{t('home.demo.ics209.stateValue')}</mark>
                </div>
              </div>
            </div>
          </div>

          <div className="sig">
            <span>{t('home.demo.previewLeft')}</span>
            <span>{t('home.demo.previewRight')}</span>
          </div>
          <div ref={sweepRef} id="sweep" />
        </div>
      </div>

      <div className="voice" role="group" aria-label={t('home.demo.animationGroupAria')}>
        <div className="controls">
          <button
            type="button"
            id="toggle"
            aria-label={playing ? t('home.demo.pauseAria') : t('home.demo.playAria')}
            onClick={handleTogglePlay}
          >
            <PauseIcon />
            <PlayIcon />
          </button>
        </div>
        <div className="sound">
          <div ref={waveRef} className="wave" aria-hidden="true">
            {barIndices.map((idx) => (
              <i key={idx} />
            ))}
          </div>
          <span ref={spokenRef} id="spoken" />
        </div>
        <div className="controls">
          <button
            type="button"
            id="replay"
            aria-label={t('home.demo.replayAria')}
            onClick={handleReplay}
          >
            <RotateCcwIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
