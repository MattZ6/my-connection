import * as ExpoApplication from "expo-application";
import { Platform } from "react-native";
import { useMMKVString } from "react-native-mmkv";

import {
  personalSettingsStorage,
  SettingsRepository,
  STORAGE_KEY,
} from "@/repositories/settings";

const currrentAppVersion = `v${ExpoApplication.nativeApplicationVersion}`;

export function useLastVersionViewed() {
  const [lastVersionViewed, setLastVersionViewed] = useMMKVString(
    STORAGE_KEY.LAST_CHANGELOG_VERSION_VIEWED,
    personalSettingsStorage,
  );

  return {
    currrentAppVersion,
    lastVersionViewed,
    setLastVersionViewed,
    /** The current version's changelog wasn't opened yet. */
    hasNews: currrentAppVersion !== lastVersionViewed,
  };
}

/**
 * On a fresh install nothing is new, so the current version counts as
 * already seen. People who updated without opening the changelog keep
 * seeing the news. Android only: iOS has no last update time.
 */
export async function markCurrentVersionViewedOnFreshInstall() {
  if (Platform.OS !== "android") {
    return;
  }

  if (SettingsRepository.getLastVersionViewed() !== null) {
    return;
  }

  try {
    const [installationTime, lastUpdateTime] = await Promise.all([
      ExpoApplication.getInstallationTimeAsync(),
      ExpoApplication.getLastUpdateTimeAsync(),
    ]);

    if (installationTime.getTime() === lastUpdateTime.getTime()) {
      SettingsRepository.saveLastVersionViewed(currrentAppVersion);
    }
  } catch {
    // Without the dates the news simply stay visible.
  }
}
