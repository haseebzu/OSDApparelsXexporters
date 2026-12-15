"use client";

import { trackEvent } from "@/lib/analytics";

export function TrackedLink({ eventName, onClick, ...props }) {
  function handleClick(event) {
    trackEvent(eventName);
    onClick?.(event);
  }

  return <a {...props} onClick={handleClick} />;
}
