import { useEffect, useState } from "react";

import { useIsAppActive } from "@/hooks/use-is-app-active";

function secondsSince(date: Date | null) {
  if (!date) {
    return null;
  }

  return Math.floor((Date.now() - date.getTime()) / 1000);
}

/**
 * Seconds since `date`, ticking every second while the app is on screen.
 * `null` when there is no date.
 */
export function useElapsedSeconds(date: Date | null) {
  const isAppActive = useIsAppActive();
  const [seconds, setSeconds] = useState(() => secondsSince(date));

  useEffect(() => {
    setSeconds(secondsSince(date));

    if (!date || !isAppActive) {
      return;
    }

    const intervalId = setInterval(() => {
      setSeconds(secondsSince(date));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [date, isAppActive]);

  return seconds;
}
