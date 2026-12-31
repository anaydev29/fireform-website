import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  FileCheckIcon,
  Maximize2Icon,
  MicIcon,
  ScanTextIcon,
  ZoomInIcon,
} from './Icons';

interface StudioWalkthroughProps {
  onLightboxChange: (open: boolean) => void;
}

const SCREENSHOTS = [
  { id: 'shot-describe', src: '/assets/screenshots/describe.png', Icon: MicIcon },
  { id: 'shot-fill', src: '/assets/screenshots/fill.png', Icon: ScanTextIcon },
  { id: 'shot-review', src: '/assets/screenshots/review.png', Icon: FileCheckIcon },
] as const;

export function StudioWalkthrough({ onLightboxChange }: StudioWalkthroughProps) {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const viewportRef = useRef<HTMLElement>(null);

  const selectStep = useCallback((index: number) => {
    setCurrent((index + SCREENSHOTS.length) % SCREENSHOTS.length);
    setZoomed(false);
  }, []);

  const applyZoom = useCallback(
    (on: boolean) => {
      setZoomed(on);
      const viewport = viewportRef.current;
      if (viewport) {
        viewport.scrollTop = 0;
        viewport.scrollLeft = on && current === 0 ? viewport.scrollWidth : 0;
      }
    },
    [current],
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    if (viewport && !zoomed) {
      viewport.scrollTop = 0;
      viewport.scrollLeft = 0;
    }
  }, [current, zoomed]);

  const openModal = () => {
    const dialog = dialogRef.current;
    if (dialog && typeof dialog.showModal === 'function' && !dialog.open) {
      dialog.showModal();
    } else if (dialog) {
      dialog.setAttribute('open', '');
    }
    setZoomed(false);
    setModalOpen(true);
    onLightboxChange(true);
  };

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (dialog && typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else if (dialog) {
      dialog.removeAttribute('open');
    }
    setModalOpen(false);
    setZoomed(false);
    onLightboxChange(false);
  };

  const handleDialogClose = () => {
    setModalOpen(false);
    setZoomed(false);
    onLightboxChange(false);
  };

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (zoomed && event.target === viewportRef.current) return;
    if (event.key === 'ArrowLeft') selectStep(current - 1);
    if (event.key === 'ArrowRight') selectStep(current + 1);
  };

  const activeTitle = t(`home.howItWorks.steps.${current}.title`);
  const activeAlt = t(`home.howItWorks.steps.${current}.alt`);

  return (
    <>
      <section id="how-it-works">
        <div className="wrap">
          <div className="sectiontitle">
            <span className="over">{t('home.howItWorks.over')}</span>
            <h2>{t('home.howItWorks.heading')}</h2>
          </div>
          <div className="workflow">
            <div className="steps" role="group" aria-label={t('home.howItWorks.groupAria')}>
              {SCREENSHOTS.map(({ id, Icon }, index) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={current === index}
                  data-step={index}
                  onClick={() => selectStep(index)}
                >
                  <i>
                    <Icon />
                  </i>
                  <span>
                    <strong>{t(`home.howItWorks.steps.${index}.title`)}</strong>
                    <span>{t(`home.howItWorks.steps.${index}.description`)}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="viewer">
              <button
                type="button"
                className="photo"
                data-index={current}
                aria-label={t('home.howItWorks.enlargeAria')}
                aria-describedby={SCREENSHOTS[current].id}
                onClick={openModal}
              >
                {SCREENSHOTS.map(({ id, src }, index) => (
                  <img
                    key={id}
                    id={id}
                    src={src}
                    alt={t(`home.howItWorks.steps.${index}.alt`)}
                    hidden={index !== current}
                    loading="lazy"
                    width={2440}
                    height={1360}
                  />
                ))}
              </button>
              <div className="caption">
                <span>{t('home.howItWorks.caption')}</span>
                <button type="button" id="zoom" onClick={openModal}>
                  <Maximize2Icon />
                  {t('home.howItWorks.enlarge')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        id="lightbox"
        aria-label={t('home.lightbox.dialogAria')}
        onClose={handleDialogClose}
        onKeyDown={handleDialogKeyDown}
      >
        <div className="lighttools">
          <button
            type="button"
            aria-label={t('home.lightbox.prevAria')}
            id="back"
            onClick={() => selectStep(current - 1)}
          >
            <ChevronLeftIcon />
          </button>
          <span aria-live="polite">
            {modalOpen
              ? t('home.lightbox.counter', {
                  label: activeTitle,
                  current: current + 1,
                  total: SCREENSHOTS.length,
                })
              : ''}
          </span>
          <button
            type="button"
            aria-label={t('home.lightbox.nextAria')}
            id="forward"
            onClick={() => selectStep(current + 1)}
          >
            <ChevronRightIcon />
          </button>
          <button
            type="button"
            id="magnify"
            aria-label={t('home.lightbox.zoomAria')}
            aria-pressed={zoomed}
            onClick={() => applyZoom(!zoomed)}
          >
            <ZoomInIcon />
          </button>
          <button
            type="button"
            id="close"
            aria-label={t('home.lightbox.closeAria')}
            onClick={closeModal}
          >
            <CloseIcon />
          </button>
        </div>
        <section
          ref={viewportRef}
          className={zoomed ? 'full enlarge' : 'full'}
          aria-label={t('home.lightbox.screenshotAria')}
          tabIndex={0}
        >
          <img
            src={SCREENSHOTS[current].src}
            loading="lazy"
            alt={modalOpen ? activeAlt : t('home.lightbox.fallbackAlt')}
            onClick={() => applyZoom(!zoomed)}
          />
        </section>
      </dialog>
    </>
  );
}
