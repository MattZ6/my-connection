import {
  type NetInfoState,
  NetInfoStateType,
} from "@react-native-community/netinfo";
import { SymbolView } from "expo-symbols";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
} from "react-native-reanimated";

import { useAndroidRipple } from "@/hooks/use-android-ripple";
import { useStyles } from "@/hooks/use-styles";

import { ConnectionTypeIcon } from "./components/connection-type-icon";

import { getStyles } from "./styles";

type Props = {
  netInfo: NetInfoState | null;
  onShowNetworkName: () => void;
};

const LABEL_TRANSITION = LinearTransition.duration(220);
const SUBTITLE_ENTERING = FadeIn.duration(220).delay(80);
const SUBTITLE_EXITING = FadeOut.duration(150);

type Subtitle =
  | { kind: "text"; value: string }
  | { kind: "status"; value: "connected" | "not_connected" }
  | { kind: "show_network_name" }
  | null;

export function ConnectionTypeHeader({ netInfo, onShowNetworkName }: Props) {
  const styles = useStyles(getStyles);
  const ripple = useAndroidRipple();
  const { t } = useTranslation("translation", {
    keyPrefix: "home.header",
  });

  const subtitle = getSubtitle(netInfo);

  // When Wi-Fi is on but not connected, Android reports type "none".
  const isWifiWithoutNetwork =
    netInfo?.type === NetInfoStateType.none && netInfo.isWifiEnabled;

  const typeKey = isWifiWithoutNetwork
    ? NetInfoStateType.wifi
    : (netInfo?.type ?? NetInfoStateType.unknown);

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <ConnectionTypeIcon netInfo={netInfo} />
      </View>

      <View style={styles.content}>
        {/* Slides to the vertical center when the subtitle goes away. */}
        <Animated.Text
          layout={LABEL_TRANSITION}
          style={styles.label}
          numberOfLines={1}
        >
          {t(`type.${typeKey}`)}
        </Animated.Text>

        {(subtitle?.kind === "text" || subtitle?.kind === "status") && (
          <Animated.Text
            key={subtitle.value}
            entering={SUBTITLE_ENTERING}
            exiting={SUBTITLE_EXITING}
            style={styles.subtitle}
            numberOfLines={1}
          >
            {subtitle.kind === "status"
              ? t(`subtitle.${subtitle.value}`)
              : subtitle.value}
          </Animated.Text>
        )}

        {subtitle?.kind === "show_network_name" && (
          <Animated.View
            entering={SUBTITLE_ENTERING}
            exiting={SUBTITLE_EXITING}
            style={styles.chipContainer}
          >
            <Pressable
              style={styles.chip}
              android_ripple={ripple}
              onPress={onShowNetworkName}
              accessibilityRole="button"
            >
              <SymbolView
                name={{ android: "visibility" }}
                size={16}
                tintColor={styles.chipLabel.color}
              />
              <Text style={styles.chipLabel}>
                {t("subtitle.show_network_name")}
              </Text>
            </Pressable>
          </Animated.View>
        )}
      </View>
    </View>
  );
}

function getSubtitle(netInfo: NetInfoState | null): Subtitle {
  switch (netInfo?.type) {
    case NetInfoStateType.wifi:
      if (!netInfo.isConnected) {
        return { kind: "status", value: "not_connected" };
      }

      if (netInfo.details.ssid) {
        return { kind: "text", value: netInfo.details.ssid };
      }

      return { kind: "show_network_name" };

    case NetInfoStateType.cellular:
      if (netInfo.details.carrier) {
        return { kind: "text", value: netInfo.details.carrier };
      }

      return null;

    case NetInfoStateType.none:
      if (netInfo.isWifiEnabled) {
        return { kind: "status", value: "not_connected" };
      }

      return null;

    case NetInfoStateType.bluetooth:
    case NetInfoStateType.ethernet:
    case NetInfoStateType.vpn:
    case NetInfoStateType.wimax:
      return {
        kind: "status",
        value: netInfo.isConnected ? "connected" : "not_connected",
      };

    default:
      return null;
  }
}
