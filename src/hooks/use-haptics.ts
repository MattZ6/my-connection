import { useCallback } from "react";
import { HapticsService } from "@/services/device/haptics";
import { usePreferences } from "./use-preferences";

/**
 * Haptics are kept for moments that carry meaning, so they stay noticeable:
 * - a switch changes state, or a different option is chosen;
 * - something the user asked for worked or failed.
 * Navigation, opening sheets or links, dismissing and anything that happens
 * on its own (such as the automatic readings) stay silent; the ripple already
 * confirms the touch.
 */
export function useHaptics() {
  const { hapticsEnabled } = usePreferences();

  const performToggleFeedback = useCallback(
    (on: boolean) => {
      if (!hapticsEnabled) {
        return;
      }

      HapticsService.performToggleFeedback(on);
    },
    [hapticsEnabled],
  );

  const performSelectFeedback = useCallback(() => {
    if (!hapticsEnabled) {
      return;
    }

    HapticsService.performSelectFeedback();
  }, [hapticsEnabled]);

  const notifySuccess = useCallback(() => {
    if (!hapticsEnabled) {
      return;
    }

    HapticsService.performSuccessFeedback();
  }, [hapticsEnabled]);

  const notifyFailure = useCallback(() => {
    if (!hapticsEnabled) {
      return;
    }

    HapticsService.performFailureFeedback();
  }, [hapticsEnabled]);

  return {
    performToggleFeedback,
    performSelectFeedback,
    notifySuccess,
    notifyFailure,
  };
}
