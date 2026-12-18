"use client";

import Image from "next/image";
import { Fragment, useRef, useState, type KeyboardEvent } from "react";
import type { hvacScreenshots } from "../content/images";
import type { copy } from "../content/site";

type DemoGalleryProps = {
  title: string;
  trigger: string;
  sourceHref?: string;
  sourceLabel?: string;
  requestDemo: string;
  requestDemoNote: string;
  labels: typeof copy.work.gallery;
  screenshots: typeof hvacScreenshots;
};

export function DemoGallery({ title, trigger, sourceHref, sourceLabel, labels, requestDemo, requestDemoNote, screenshots }: DemoGalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const thumbnails = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const current = screenshots[selected];
  const zoomLabel = zoomed ? labels.zoomOut : labels.zoomIn;

  function select(index: number, moveFocus = false) {
    const next = (index + screenshots.length) % screenshots.length;
    setSelected(next);
    setZoomed(false);
    const thumbnail = thumbnails.current?.querySelectorAll("button")[next];
    thumbnail?.scrollIntoView({ block: "nearest" });
    if (moveFocus) thumbnail?.focus({ preventScroll: true });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (zoomed && event.target instanceof HTMLElement && event.target.classList.contains("gallery-image")) return;
    event.preventDefault();
    const direction = event.key === "ArrowLeft" ? -1 : 1;
    select(selected + direction, thumbnails.current?.contains(document.activeElement));
  }

  return (
    <>
      <div className="flex flex-wrap gap-4">
        <button
          type="button"
          className="button"
          aria-haspopup="dialog"
          onClick={(event) => {
            const modal = dialog.current;
            if (!modal) return;
            event.currentTarget.focus({ preventScroll: true });
            // Reserve only the space used by a visible scrollbar before locking the page.
            modal.toggleAttribute("data-gutter", window.innerWidth > document.documentElement.clientWidth);
            modal.showModal();
            select(0);
          }}
        >
          {trigger}
        </button>
        {sourceHref && sourceLabel && <a className="button" href={sourceHref} target="_blank" rel="noopener noreferrer">{sourceLabel}</a>}
      </div>
      <dialog
        ref={dialog}
        aria-label={title}
        className="demo-gallery"
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="gallery-panel">
          <header className="gallery-header">
            <strong>{title}</strong>
            <span className="gallery-count">{selected + 1} / {screenshots.length}</span>
            <button
              type="button"
              className="gallery-control"
              aria-label={zoomLabel}
              title={zoomLabel}
              onClick={() => setZoomed(!zoomed)}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <circle cx="10" cy="10" r="7" />
                <path d="M15 15l6 6M7 10h6" />
                {!zoomed && <path d="M10 7v6" />}
              </svg>
            </button>
            <button
              type="button"
              className="gallery-control"
              aria-label={labels.close}
              title={labels.close}
              onClick={() => dialog.current?.close()}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </header>
          <div className="gallery-thumbnails" ref={thumbnails}>
            {screenshots.map(({ device, view, src }, index) => (
              <Fragment key={src.src}>
                {device !== screenshots[index - 1]?.device && (
                  <span className="gallery-device">{labels[device]}</span>
                )}
                <button
                  type="button"
                  className="gallery-thumbnail"
                  aria-label={`${labels[device]} · ${labels[view].title}`}
                  aria-pressed={index === selected}
                  onClick={() => select(index)}
                >
                  <Image src={src} alt="" sizes="72px" />
                  <span>{labels[view].title}</span>
                </button>
              </Fragment>
            ))}
          </div>
          <figure className="gallery-preview">
            <div className="gallery-image" key={current.src.src} data-zoomed={zoomed}
              tabIndex={zoomed ? 0 : undefined}>
              <Image src={current.src} alt={labels[current.view].alt} unoptimized />
            </div>
            <figcaption>
              <button type="button" className="gallery-control" aria-label={labels.previous}
                onClick={() => select(selected - 1)}>
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <span aria-live="polite" aria-atomic="true">
                {labels[current.device]} · {labels[current.view].title}
              </span>
              <button type="button" className="gallery-control" aria-label={labels.next}
                onClick={() => select(selected + 1)}>
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </figcaption>
          </figure>
          <footer className="gallery-request">
            <p>{requestDemoNote}</p>
            <a className="button" href="#contact" onClick={() => dialog.current?.close()}>
              {requestDemo}
            </a>
          </footer>
        </div>
      </dialog>
    </>
  );
}
