"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const CallPopup = dynamic(() => import("./CallPopup"), { ssr: false });

const DELAY_MS = 18_000;
export const POPUP_STORAGE_KEY = "ms-call-popup-dismissed";

function wasDismissed() {
  try {
    return window.sessionStorage.getItem(POPUP_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

/** Downloads the call popup only when it is due: 18 seconds in, and not already dismissed. */
export default function LazyCallPopup() {
  const [due, setDue] = useState(false);

  useEffect(() => {
    if (wasDismissed()) return;
    const timer = window.setTimeout(() => setDue(true), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return due ? <CallPopup /> : null;
}
