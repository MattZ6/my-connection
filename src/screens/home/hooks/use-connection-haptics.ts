import type { NetInfoState } from "@react-native-community/netinfo";
import { useEffect, useRef } from "react";
import { AppState } from "react-native";

import { useHaptics } from "@/hooks/use-haptics";

/** How long a change has to last before it is felt. */
const SETTLE_DELAY = 2000;

type Status = "online" | "offline";

/**
 * A soft tick when the connection drops and another when it comes back, so
 * someone walking around with the app open feels it without looking.
 *
 * - Only changes are felt: the first reading (on launch or after coming back
 *   to the app) just sets the starting point.
 * - Only while the app is on screen.
 * - A change has to last {@link SETTLE_DELAY} ms, so a quick blip or moving
 *   from Wi-Fi to mobile data does not buzz.
 */
export function useConnectionHaptics(netInfo: NetInfoState | null) {
  const { notifyConnectionChange } = useHaptics();
  const notifyRef = useRef(notifyConnectionChange);
  notifyRef.current = notifyConnectionChange;

  // The last status that was felt (or taken as the starting point).
  const settledRef = useRef<Status | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        return;
      }

      // Start over on the next reading, so coming back is never felt.
      settledRef.current = null;
      clearPending(timeoutRef);
    });

    return () => {
      subscription.remove();
      clearPending(timeoutRef);
    };
  }, []);

  useEffect(() => {
    const status = getStatus(netInfo);

    // Still checking for internet: keep waiting for a clear answer.
    if (!status || AppState.currentState !== "active") {
      return;
    }

    if (settledRef.current === null) {
      settledRef.current = status;
      return;
    }

    clearPending(timeoutRef);

    if (status === settledRef.current) {
      return;
    }

    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      settledRef.current = status;
      notifyRef.current(status === "online");
    }, SETTLE_DELAY);
  }, [netInfo]);
}

function getStatus(netInfo: NetInfoState | null): Status | null {
  if (!netInfo) {
    return null;
  }

  if (!netInfo.isConnected || netInfo.isInternetReachable === false) {
    return "offline";
  }

  return netInfo.isInternetReachable ? "online" : null;
}

function clearPending(
  timeoutRef: React.RefObject<ReturnType<typeof setTimeout> | null>,
) {
  if (timeoutRef.current) {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
  }
}
