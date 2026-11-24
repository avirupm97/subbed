"use client";

import { useEffect, useRef, useState } from "react";

/** Fades an element out (via `leaving`) before running `onDone`. */
export function useFadeOut(onDone: () => void, ms = 200) {
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const start = () => {
    setLeaving(true);
    timer.current = setTimeout(onDone, ms);
  };

  return [leaving, start] as const;
}
