"use client";

import { useEffect } from "react";
import { runDesignChoreography } from "./design-choreography";

const THREE_SRC =
  "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
const THREE_TIMEOUT_MS = 8000;

/** Window/document event types registered by the design choreography. */
const TRACKED_EVENTS = new Set([
  "scroll",
  "resize",
  "mousemove",
  "mousedown",
  "mouseup",
  "click",
  "pointerdown",
  "pointerup",
  "pointermove",
  "wheel",
  "globe-quality",
  "globe-box-resized",
]);

type TrackedListener = {
  target: EventTarget;
  type: string;
  listener: EventListenerOrEventListenerObject;
  options?: boolean | AddEventListenerOptions;
};

function loadThree(): Promise<void> {
  if ((window as unknown as { THREE?: unknown }).THREE) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = THREE_SRC;
    script.async = true;
    script.onload = () => resolve();
    // Degrade gracefully: the globe/coin IIFEs guard `typeof THREE`.
    script.onerror = () => resolve();
    document.head.appendChild(script);
  });
}

/**
 * Runs the verbatim choreography from the standalone design once the page is
 * mounted. Tracks every requestAnimationFrame and window listener the script
 * registers so they can all be torn down when the page unmounts.
 *
 * If the script throws, a `landing-choreo-failed` class is added to <html> so
 * CSS can reveal the sections that start at opacity: 0.
 */
export function LandingChoreography() {
  useEffect(() => {
    let disposed = false;
    let ran = false;

    // --- rAF instrumentation -------------------------------------------------
    const rafIds = new Set<number>();
    const origRaf = window.requestAnimationFrame.bind(window);
    const origCaf = window.cancelAnimationFrame.bind(window);
    window.requestAnimationFrame = (cb: FrameRequestCallback) => {
      const id = origRaf((time) => {
        rafIds.delete(id);
        cb(time);
      });
      rafIds.add(id);
      return id;
    };
    window.cancelAnimationFrame = (id: number) => {
      rafIds.delete(id);
      origCaf(id);
    };

    // --- listener instrumentation -------------------------------------------
    const tracked: TrackedListener[] = [];
    const origWindowAdd = window.addEventListener.bind(window);
    const origWindowRemove = window.removeEventListener.bind(window);
    const origDocAdd = document.addEventListener.bind(document);
    const origDocRemove = document.removeEventListener.bind(document);

    window.addEventListener = function (
      type: string,
      listener: EventListenerOrEventListenerObject,
      options?: boolean | AddEventListenerOptions,
    ) {
      if (TRACKED_EVENTS.has(type)) {
        tracked.push({ target: window, type, listener, options });
      }
      return origWindowAdd(type, listener, options);
    } as typeof window.addEventListener;

    window.removeEventListener = function (
      type: string,
      listener: EventListenerOrEventListenerObject,
      options?: boolean | EventListenerOptions,
    ) {
      return origWindowRemove(type, listener, options);
    } as typeof window.removeEventListener;

    document.addEventListener = function (
      type: string,
      listener: EventListenerOrEventListenerObject,
      options?: boolean | AddEventListenerOptions,
    ) {
      if (TRACKED_EVENTS.has(type)) {
        tracked.push({ target: document, type, listener, options });
      }
      return origDocAdd(type, listener, options);
    } as typeof document.addEventListener;

    document.removeEventListener = function (
      type: string,
      listener: EventListenerOrEventListenerObject,
      options?: boolean | EventListenerOptions,
    ) {
      return origDocRemove(type, listener, options);
    } as typeof document.removeEventListener;

    const markFailed = () => {
      document.documentElement.classList.add("landing-choreo-failed");
    };

    // Defer one tick so the double-invoked effects of React dev StrictMode
    // cancel this run and only the final mount actually starts the script.
    const startTimer = window.setTimeout(() => {
      if (disposed) return;
      const threeTimeout = new Promise<void>((resolve) => {
        window.setTimeout(resolve, THREE_TIMEOUT_MS);
      });
      Promise.race([loadThree(), threeTimeout]).then(() => {
        if (disposed || ran) return;
        ran = true;
        try {
          runDesignChoreography();
        } catch (error) {
          console.error("[landing] choreography failed:", error);
          markFailed();
        }
      });
    }, 0);

    return () => {
      disposed = true;
      window.clearTimeout(startTimer);
      for (const entry of tracked) {
        entry.target.removeEventListener(
          entry.type,
          entry.listener,
          entry.options,
        );
      }
      tracked.length = 0;
      for (const id of rafIds) origCaf(id);
      rafIds.clear();
      window.requestAnimationFrame = origRaf;
      window.cancelAnimationFrame = origCaf;
      window.addEventListener = origWindowAdd;
      window.removeEventListener = origWindowRemove;
      document.addEventListener = origDocAdd;
      document.removeEventListener = origDocRemove;
      document.documentElement.classList.remove("landing-choreo-failed");
    };
  }, []);

  return null;
}
