import * as Sentry from "@sentry/react-native";
import * as ExpoApplication from "expo-application";
import * as ExpoDevice from "expo-device";
import * as QuickActions from "expo-quick-actions";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Linking } from "react-native";

const FEEDBACK_EMAIL = "matheus@zanin.dev";

type QuickActionId = "details" | "network_updates" | "whats_new" | "feedback";

type Options = {
  /** Opens the connection details sheet on the Home screen. */
  onOpenDetails: () => void;
};

/**
 * Home screen shortcuts (long press on the launcher icon). The titles follow
 * the app language, so the items are set again whenever it changes. Home is
 * always at the bottom of the stack, so it handles the actions for the app.
 */
export function useQuickActions({ onOpenDetails }: Options) {
  const router = useRouter();
  const { t } = useTranslation("translation", {
    keyPrefix: "quick_actions",
  });

  useEffect(() => {
    // `title` is the short label and `subtitle` the long one: the launcher
    // shows the long label when it fits (see patches/expo-quick-actions).
    QuickActions.setItems([
      {
        id: "details",
        title: t("details.short"),
        subtitle: t("details.long"),
        icon: "quick_action_details",
      },
      {
        id: "network_updates",
        title: t("network_updates.short"),
        subtitle: t("network_updates.long"),
        icon: "quick_action_network_updates",
      },
      {
        id: "whats_new",
        title: t("whats_new.short"),
        subtitle: t("whats_new.long"),
        icon: "quick_action_whats_new",
      },
      {
        id: "feedback",
        title: t("feedback.short"),
        subtitle: t("feedback.long"),
        icon: "quick_action_feedback",
      },
    ]).catch((error) => {
      // Only reaches Sentry when crash reports are on (no-op otherwise).
      Sentry.captureException(error);
    });
    // `t` changes with the language, so the titles follow it.
  }, [t]);

  const handleAction = (action: QuickActions.Action) => {
    switch (action.id as QuickActionId) {
      case "details":
        if (router.canDismiss()) {
          router.dismissAll();
        }
        onOpenDetails();
        return;

      case "network_updates":
        router.navigate("/settings/preferences");
        return;

      case "whats_new":
        router.navigate("/settings/changelog");
        return;

      case "feedback":
        Linking.openURL(getFeedbackUrl(t("feedback.subject"))).catch(() => {
          // No email app: nothing else to open.
        });
        return;
    }
  };

  // The listener is added once; it always calls the latest handler.
  const handleActionRef = useRef(handleAction);
  handleActionRef.current = handleAction;

  useEffect(() => {
    // The action that launched the app is handled only once.
    if (QuickActions.initial && !hasHandledInitialAction) {
      hasHandledInitialAction = true;
      handleActionRef.current(QuickActions.initial);
    }

    const subscription = QuickActions.addListener((action) =>
      handleActionRef.current(action),
    );

    return () => subscription.remove();
  }, []);
}

let hasHandledInitialAction = false;

/** A `mailto:` link with the app and device info, which the user can edit. */
function getFeedbackUrl(subject: string) {
  const device = [ExpoDevice.manufacturer, ExpoDevice.modelName]
    .filter(Boolean)
    .join(" ");
  const info = [
    `App ${ExpoApplication.nativeApplicationVersion ?? "?"}`,
    `Android ${ExpoDevice.osVersion ?? "?"}`,
    device,
  ]
    .filter(Boolean)
    .join(" · ");

  const params = new URLSearchParams({
    subject,
    body: `\n\n---\n${info}`,
  });

  return `mailto:${FEEDBACK_EMAIL}?${params.toString().replace(/\+/g, "%20")}`;
}
