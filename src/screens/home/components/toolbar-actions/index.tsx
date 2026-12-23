import SettingsIcon from "@expo/material-symbols/settings.xml";
import {
  Badge,
  BadgedBox,
  Host,
  Icon,
  IconButton,
} from "@expo/ui/jetpack-compose";
import { Stack, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import { Platform, View } from "react-native";

import { useHaptics } from "@/hooks/use-haptics";
import { useLastVersionViewed } from "@/hooks/use-last-version-viewed";
import { useStyles } from "@/hooks/use-styles";
import { useTheme } from "@/hooks/use-theme";

import { getStyles } from "./styles";

export function ToolbarActions() {
  const styles = useStyles(getStyles);
  const { colors, resolvedTheme } = useTheme();
  const { t } = useTranslation("translation", { keyPrefix: "home.toolbar" });
  const { performTapFeedback } = useHaptics();
  const { hasNews } = useLastVersionViewed();
  const router = useRouter();

  const handleNavigate = () => {
    performTapFeedback();
    router.navigate("/settings");
  };

  const label = hasNews ? t("settings_with_news") : t("settings");

  return (
    <Stack.Toolbar placement="right" asChild={Platform.OS === "android"}>
      {Platform.OS === "android" && (
        <View style={styles.androidButtonContainer}>
          <Host matchContents colorScheme={resolvedTheme}>
            <IconButton
              onClick={handleNavigate}
              colors={{ contentColor: colors.content.base }}
            >
              <BadgedBox>
                <Icon
                  source={SettingsIcon}
                  size={24}
                  contentDescription={label}
                />

                {hasNews && (
                  <BadgedBox.Badge>
                    <Badge containerColor={colors.semantic.warning} />
                  </BadgedBox.Badge>
                )}
              </BadgedBox>
            </IconButton>
          </Host>
        </View>
      )}

      {Platform.OS === "ios" && (
        <Stack.Toolbar.Button onPress={handleNavigate}>
          <Stack.Toolbar.Icon sf="0.circle" />
        </Stack.Toolbar.Button>
      )}
    </Stack.Toolbar>
  );
}
