import * as ExpoHaptics from "expo-haptics";
import { Platform } from "react-native";

const { AndroidHaptics } = ExpoHaptics;

type AndroidHaptic = ExpoHaptics.AndroidHaptics;

/**
 * Android only knows each constant from a given API level and throws below
 * it, so every effect names the closest older one to fall back to.
 *
 * Fallbacks use `Virtual_Key` (a plain click) rather than `Clock_Tick`: on
 * older Android the tick is a "texture" effect that many motors (such as the
 * Moto One Hyper) do not play at all.
 */
const MIN_API_LEVEL: Partial<Record<AndroidHaptic, number>> = {
  [AndroidHaptics.Confirm]: 30,
  [AndroidHaptics.Reject]: 30,
  [AndroidHaptics.Toggle_On]: 34,
  [AndroidHaptics.Toggle_Off]: 34,
  [AndroidHaptics.Segment_Tick]: 34,
};

function perform(type: AndroidHaptic, fallback: AndroidHaptic) {
  if (Platform.OS !== "android") {
    return;
  }

  const apiLevel = Platform.Version;
  const effect = apiLevel >= (MIN_API_LEVEL[type] ?? 0) ? type : fallback;

  // The system haptics engine follows the user's touch feedback setting and
  // feels like the rest of Android, unlike a raw vibration pattern.
  ExpoHaptics.performAndroidHapticsAsync(effect).catch(() => {});
}

export const HapticsService = {
  /** A switch was turned on or off. */
  performToggleFeedback: (on: boolean) => {
    perform(
      on ? AndroidHaptics.Toggle_On : AndroidHaptics.Toggle_Off,
      AndroidHaptics.Virtual_Key,
    );
  },
  /** A different option was chosen in a list (theme, language, interval). */
  performSelectFeedback: () => {
    perform(AndroidHaptics.Segment_Tick, AndroidHaptics.Virtual_Key);
  },
  /** Something the user asked for worked (copied, refreshed, granted). */
  performSuccessFeedback: () => {
    perform(AndroidHaptics.Confirm, AndroidHaptics.Virtual_Key);
  },
  /** The connection dropped: a single soft tick, it is not the user's fault. */
  performConnectionLostFeedback: () => {
    perform(AndroidHaptics.Virtual_Key, AndroidHaptics.Virtual_Key);
  },
  /** The connection came back. */
  performConnectionBackFeedback: () => {
    perform(AndroidHaptics.Confirm, AndroidHaptics.Virtual_Key);
  },
  /** Something the user asked for did not work. */
  performFailureFeedback: () => {
    perform(AndroidHaptics.Reject, AndroidHaptics.Long_Press);
  },
};
