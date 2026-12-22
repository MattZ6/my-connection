import * as Sentry from "@sentry/react-native";
import * as ExpoLocation from "expo-location";
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AppState, type EventSubscription, Platform } from "react-native";

import type { LocationContextTypes, LocationProviderTypes } from "./types";

export const LocationContext = createContext(
  {} as LocationContextTypes.Context,
);

const DEBOUNCE = 500;

export function LocationProvider({ children }: LocationProviderTypes.Props) {
  const lastSyncRef = useRef(0);
  const currentAppStateRef = useRef(AppState.currentState);

  const [isReady, setIsReady] = useState(false);
  const [permission, setPermission] =
    useState<LocationContextTypes.Permission>("undetermined");
  const [precision, setPrecision] =
    useState<LocationContextTypes.Precision>("none");
  const [canAskAgain, setCanAskAgain] = useState<boolean>(true);
  const [locationServicesEnabled, setLocationServicesEnabled] =
    useState<boolean>(false);

  const readStatus = useCallback(async () => {
    try {
      const [permission, locationEnabled] = await Promise.all([
        ExpoLocation.getForegroundPermissionsAsync(),
        ExpoLocation.hasServicesEnabledAsync(),
      ]);

      const status: LocationContextTypes.Status = {
        permission: mapPermissionStatusToLocationPermission(permission.status),
        precision: resolvePrecision(permission),
        canAskAgain: permission.canAskAgain,
        locationServicesEnabled: locationEnabled,
      };

      setPermission(status.permission);
      setPrecision(status.precision);
      setCanAskAgain(status.canAskAgain);
      setLocationServicesEnabled(status.locationServicesEnabled);
      setIsReady(true);

      return status;
    } catch (error) {
      // Only reaches Sentry when crash reports are on (no-op otherwise).
      Sentry.captureException(error);
      return null;
    }
  }, []);

  const checkPermission = useCallback(async () => {
    const now = Date.now();

    if (now - lastSyncRef.current < DEBOUNCE) {
      return;
    }

    lastSyncRef.current = now;

    await readStatus();
  }, [readStatus]);

  const refreshStatus = useCallback(() => {
    lastSyncRef.current = Date.now();

    return readStatus();
  }, [readStatus]);

  const requestPermission = useCallback(async () => {
    const [permission, locationEnabled] = await Promise.all([
      ExpoLocation.requestForegroundPermissionsAsync(),
      ExpoLocation.hasServicesEnabledAsync(),
    ]);

    const status = mapPermissionStatusToLocationPermission(permission.status);
    const precision = resolvePrecision(permission);

    setPermission(status);
    setPrecision(precision);
    setCanAskAgain(permission.canAskAgain);
    setLocationServicesEnabled(locationEnabled);
    setIsReady(true);
  }, []);

  const contextValue = useMemo<LocationContextTypes.Context>(
    () => ({
      permission,
      precision,
      canAskAgain,
      locationServicesEnabled,
      requestPermission,
      refreshStatus,
      isReady,
    }),
    [
      permission,
      precision,
      canAskAgain,
      locationServicesEnabled,
      requestPermission,
      refreshStatus,
      isReady,
    ],
  );

  useEffect(() => {
    let focusSubscription: EventSubscription | null = null;

    if (Platform.OS === "android") {
      focusSubscription = AppState.addEventListener("focus", () => {
        checkPermission();
      });
    }

    const changeSubscription = AppState.addEventListener(
      "change",
      (nextAppState) => {
        const currentAppState = currentAppStateRef.current;

        if (
          currentAppState?.match(/inactive|background/) &&
          nextAppState === "active"
        ) {
          checkPermission();
        }

        currentAppStateRef.current = nextAppState;
      },
    );

    return () => {
      changeSubscription.remove();

      if (focusSubscription) {
        focusSubscription.remove();
      }
    };
  }, [checkPermission]);

  useEffect(() => {
    checkPermission();
  }, [checkPermission]);

  return (
    <LocationContext.Provider value={contextValue}>
      {children}
    </LocationContext.Provider>
  );
}

function mapPermissionStatusToLocationPermission(
  input: ExpoLocation.PermissionStatus,
): LocationContextTypes.Permission {
  switch (input) {
    case ExpoLocation.PermissionStatus.GRANTED:
      return "granted";

    case ExpoLocation.PermissionStatus.DENIED:
      return "denied";

    default:
      return "undetermined";
  }
}

function mapAndroidPrecisionToLocationPrecision(
  input: ExpoLocation.PermissionDetailsLocationAndroid["accuracy"],
): LocationContextTypes.Precision {
  switch (input) {
    case "fine":
      return "precise";

    case "coarse":
      return "reduced";

    default:
      return "none";
  }
}

function mapIOSPrecisionToLocationPrecision(
  input: ExpoLocation.PermissionDetailsLocationIOS["accuracy"],
): LocationContextTypes.Precision {
  switch (input) {
    case "full":
      return "precise";

    case "reduced":
      return "reduced";

    default:
      return "none";
  }
}

function resolvePrecision(permission: ExpoLocation.LocationPermissionResponse) {
  if (permission.android) {
    return mapAndroidPrecisionToLocationPrecision(permission.android.accuracy);
  }

  if (permission.ios) {
    return mapIOSPrecisionToLocationPrecision(permission.ios.accuracy);
  }

  return "none";
}
