import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, MouseEvent } from "react";
import type { Project, Shot } from "./projects";
import { ArrowIcon, CloseIcon, ExternalIcon, PlayIcon } from "./icons";

const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const OPEN_MS = 460;
const CLOSE_MS = 320;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Where the project's card sits, as a clip-path inset on the panel, so the
 * panel can grow out of the card and shrink back into it. Null when the card
 * is off screen, in which case the panel simply fades.
 */
function cardInset(id: string, panel: HTMLElement): string | null {
  const card = document.getElementById(id)?.getBoundingClientRect();
  if (!card || card.bottom < 0 || card.top > window.innerHeight || card.width === 0) return null;
  const p = panel.getBoundingClientRect();
  const top = card.top - p.top;
  const left = card.left - p.left;
  const right = p.right - card.right;
  const bottom = p.bottom - card.bottom;
  return `inset(${top}px ${right}px ${bottom}px ${left}px round 24px)`;
}

export function ProjectModal({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const closing = useRef(false);

  useLayoutEffect(() => {
    const d = dialog.current!;
    const root = document.documentElement;
    root.classList.add("modal-open");
    if (!d.open) d.showModal();

    const timing = { duration: reducedMotion() ? 1 : OPEN_MS, easing: EASE, fill: "both" as const };
    scrim.current!.animate({ opacity: [0, 1] }, { ...timing, easing: "ease-out" });
    const from = reducedMotion() ? null : cardInset(p.id, panel.current!);
    if (from) {
      panel.current!.animate({ clipPath: [from, "inset(0px 0px 0px 0px round 24px)"] }, timing);
      content.current!.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], timing);
    } else {
      panel.current!.animate({ opacity: [0, 1], transform: ["translateY(16px) scale(0.98)", "none"] }, timing);
    }

    return () => {
      root.classList.remove("modal-open");
      if (d.open) d.close();
    };
  }, [p.id]);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const duration = reducedMotion() ? 1 : CLOSE_MS;
    const timing = { duration, easing: EASE, fill: "both" as const };
    const to = reducedMotion() ? null : cardInset(p.id, panel.current!);
    scrim.current!.animate({ opacity: [1, 0] }, { ...timing, easing: "ease-in" });
    const anim = to
      ? panel.current!.animate({ clipPath: ["inset(0px 0px 0px 0px round 24px)", to] }, timing)
      : panel.current!.animate({ opacity: [1, 0], transform: ["none", "translateY(12px) scale(0.98)"] }, timing);
    content.current!.animate({ opacity: [1, 0] }, { duration: duration * 0.6, fill: "both" });
    anim.finished.then(onClose, onClose);
  }, [p.id, onClose]);

  // Tapping anywhere outside the panel closes it.
  const onDialogClick = (e: MouseEvent) => {
    if (!panel.current?.contains(e.target as Node)) close();
  };

  const style = { "--bg": p.bg, "--accent": p.accent } as CSSProperties;

  return (
    <dialog
      ref={dialog}
      className="modal"
      aria-labelledby={`${p.id}-title`}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={onDialogClick}
    >
      <div ref={scrim} className="modal__scrim" aria-hidden="true" />
      <div className="modal__frame">
        <div ref={panel} className="modal__panel" style={style}>
          <button type="button" className="modal__close" aria-label="Close" onClick={close}>
            <CloseIcon />
          </button>
          <div className="modal__scroll">
            <div ref={content} className="modal__content">
              <header className="modal__head">
                <span className="card__kicker">{p.kicker}</span>
                <h2 id={`${p.id}-title`} className="modal__name">{p.name}</h2>
              </header>

              <Carousel shots={p.shots} />

              <div className="modal__body">
                <div className="modal__text">
                  <p>{p.description}</p>
                  {p.link && (
                    <a className="card__action" href={p.link.url} target="_blank" rel="noopener">
                      {p.link.label === "Play" && <PlayIcon />}
                      {p.link.label}
                      <ExternalIcon />
                    </a>
                  )}
                </div>
                <dl className="modal__facts">
                  {p.role && (<><dt>Role</dt><dd>{p.role}</dd></>)}
                  {p.platforms && (<><dt>Platforms</dt><dd>{p.platforms}</dd></>)}
                  {p.stack && (<><dt>Built with</dt><dd>{p.stack}</dd></>)}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}

/**
 * A row of screenshots that scrolls sideways: swipe on touch, arrows or the
 * keyboard elsewhere. Every image is shown whole, scaled to fit the stage.
 */
function Carousel({ shots }: { shots: Shot[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: true });

  const hasPhone = shots.some((s) => s.frame === "phone");
  // Landscape-only sets size the stage so the tallest image fills the width.
  const minRatio = Math.min(...shots.map((s) => s.w / s.h));
  const style = { "--ratio": minRatio } as CSSProperties;

  const measure = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const mid = t.scrollLeft + t.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(t.children).forEach((el, i) => {
      const s = el as HTMLElement;
      const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    const max = t.scrollWidth - t.clientWidth;
    const start = t.scrollLeft <= 2;
    const end = t.scrollLeft >= max - 2;
    // At either end, the first or last slide counts as current.
    setIndex(start ? 0 : end ? shots.length - 1 : best);
    setEdges({ start, end });
  }, [shots.length]);

  useEffect(() => {
    measure();
    const t = track.current!;
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    t.querySelectorAll("img").forEach((img) => img.addEventListener("load", measure));
    return () => ro.disconnect();
  }, [measure]);

  const go = (i: number) => {
    const t = track.current;
    const slide = t?.children[Math.max(0, Math.min(shots.length - 1, i))] as HTMLElement | undefined;
    if (!t || !slide) return;
    t.scrollTo({
      left: slide.offsetLeft + slide.offsetWidth / 2 - t.clientWidth / 2,
      behavior: reducedMotion() ? "auto" : "smooth",
    });
  };

  /** Brings the next slide that isn't fully in view to the middle. */
  const step = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const slides = Array.from(t.children) as HTMLElement[];
    const left = t.scrollLeft;
    const right = left + t.clientWidth;
    const target =
      dir === 1
        ? slides.findIndex((s) => s.offsetLeft + s.offsetWidth > right + 2)
        : slides.map((s) => s.offsetLeft < left - 2).lastIndexOf(true);
    go(target === -1 ? (dir === 1 ? shots.length - 1 : 0) : target);
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  };

  const scrolls = !(edges.start && edges.end);

  return (
    <section
      className={`carousel${hasPhone ? " carousel--phone" : ""}`}
      style={style}
      aria-roledescription="carousel"
      aria-label="Screenshots"
      onKeyDown={onKey}
    >
      <div ref={track} className="carousel__track" onScroll={measure} tabIndex={scrolls ? 0 : -1}>
        {shots.map((s, i) => (
          <figure
            key={s.src}
            className={`slide slide--${s.frame}`}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${shots.length}`}
          >
            <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading={i < 3 ? "eager" : "lazy"} draggable={false} />
          </figure>
        ))}
      </div>
      {scrolls && (
        <div className="carousel__controls">
          <button type="button" aria-label="Previous screenshot" disabled={edges.start} onClick={() => step(-1)}>
            <ArrowIcon dir="prev" />
          </button>
          <span className="carousel__count" aria-live="polite">
            {index + 1} / {shots.length}
          </span>
          <button type="button" aria-label="Next screenshot" disabled={edges.end} onClick={() => step(1)}>
            <ArrowIcon dir="next" />
          </button>
        </div>
      )}
    </section>
  );
}
