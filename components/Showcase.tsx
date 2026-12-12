"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";

/** Run a DOM update inside a View Transition when the browser supports it. */
function withTransition(update: () => void) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}

/**
 * A framed screenshot that opens full screen. The frame and the open view
 * share a view-transition-name, so the image grows out of its frame
 * instead of popping in.
 */
export function Showcase({
  src,
  alt,
  id,
}: {
  src: string;
  alt: string;
  id: string;
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const name = `showcase-${id}`;

  function show() {
    withTransition(() => {
      setOpen(true);
      dialogRef.current?.showModal();
    });
  }

  function hide() {
    withTransition(() => {
      setOpen(false);
      dialogRef.current?.close();
    });
  }

  return (
    <>
      <button
        type="button"
        className="showcase"
        onClick={show}
        data-cursor="media"
        aria-label={`View larger: ${alt}`}
        style={{ viewTransitionName: open ? "none" : name }}
      >
        {/* Static export: plain <img>, no image optimisation server. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" decoding="async" />
        <span className="showcase-hint" aria-hidden="true">
          View
        </span>
      </button>
      <dialog
        ref={dialogRef}
        className="lightbox"
        onClick={hide}
        onCancel={(e) => {
          e.preventDefault();
          hide();
        }}
      >
        {open && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} style={{ viewTransitionName: name }} />
        )}
        <span className="lightbox-close" aria-hidden="true">
          Close · Esc
        </span>
      </dialog>
    </>
  );
}
