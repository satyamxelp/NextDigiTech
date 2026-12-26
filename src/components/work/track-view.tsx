"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Reports a page view event. Like every event, it is dropped unless the visitor has accepted cookies. */
export function TrackView({ event, item }: { event: "portfolio_view" | "case_study_view"; item: string }) {
  useEffect(() => track(event, { item }), [event, item]);
  return null;
}
