import { useEffect, useState } from "react";
import { AppState } from "react-native";

/** Whether the app is on screen, so work can stop while it is away. */
export function useIsAppActive() {
  const [isActive, setIsActive] = useState(
    () => AppState.currentState === "active",
  );

  useEffect(() => {
    // Catches a change between the first render and this subscription.
    setIsActive(AppState.currentState === "active");

    const subscription = AppState.addEventListener("change", (state) => {
      setIsActive(state === "active");
    });

    return () => subscription.remove();
  }, []);

  return isActive;
}
