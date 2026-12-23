import { type AndroidSymbol, type SFSymbol, SymbolView } from "expo-symbols";
import { type ReactNode, useCallback } from "react";
import {
  type ColorValue,
  type GestureResponderEvent,
  Pressable,
  Text,
  View,
} from "react-native";

import { useHaptics } from "@/hooks/use-haptics";
import { useStyles } from "@/hooks/use-styles";

import { androidRippleConfig } from "@/theme/android-ripple";

import { getStyles } from "./styles";

type Trailing = "chevron" | "external" | "none";

type Props = {
  label: string;
  /** Leading icon; rows without one (e.g. language names) skip it. */
  icon?: {
    android: AndroidSymbol;
    ios?: SFSymbol;
  };
  /**
   * Draws a custom leading icon, such as a brand logo, in place of `icon`.
   * Gets the same size and color as the symbol icons.
   */
  renderIcon?: (props: { size: number; color: ColorValue }) => ReactNode;
  description?: string;
  value?: string;
  /** Shows the value in the mono font, for versions and other codes. */
  monoValue?: boolean;
  badge?: ReactNode;
  control?: ReactNode;
  trailing?: Trailing;
  accessibilityHint?: string;
  onPress?: ((event: GestureResponderEvent) => void) | null | undefined;
  /** Skips the default tap feedback, for rows that give their own. */
  silent?: boolean;
  /** Renders a plain row that only shows information (no press). */
  readOnly?: boolean;
  /** Dims the row and ignores presses. */
  disabled?: boolean;
  /** Marks the row as the chosen option for screen readers. */
  selected?: boolean;
};

export function SettingsRow({
  label,
  icon,
  renderIcon,
  description,
  value,
  monoValue,
  badge,
  control,
  trailing = "chevron",
  accessibilityHint,
  onPress,
  silent,
  readOnly,
  disabled,
  selected,
}: Props) {
  const styles = useStyles(getStyles);
  const { performTapFeedback } = useHaptics();

  const handlePress = useCallback(
    (event: GestureResponderEvent) => {
      if (!silent) {
        performTapFeedback();
      }

      onPress?.(event);
    },
    [onPress, performTapFeedback, silent],
  );

  const content = (
    <>
      {renderIcon ? (
        <View
          style={[styles.leadingIcon, description ? styles.leadingTop : null]}
        >
          {renderIcon({ size: 22, color: styles.icon.tintColor })}
        </View>
      ) : (
        icon && (
          <SymbolView
            name={icon}
            size={22}
            tintColor={styles.icon.tintColor}
            style={[styles.leadingIcon, description ? styles.leadingTop : null]}
          />
        )
      )}

      <View style={styles.content}>
        <Text style={styles.label} numberOfLines={1}>
          {label}
        </Text>

        {!!description && <Text style={styles.description}>{description}</Text>}
      </View>

      <View style={styles.trailing}>
        {!!value && (
          <Text
            style={[styles.value, monoValue && styles.monoValue]}
            numberOfLines={1}
          >
            {value}
          </Text>
        )}

        {badge}

        {control}

        {trailing !== "none" && (
          <SymbolView
            name={{
              android:
                trailing === "external" ? "arrow_outward" : "chevron_right",
              ios: trailing === "external" ? "arrow.up.right" : "chevron.right",
            }}
            size={20}
            tintColor={styles.icon.tintColor}
          />
        )}
      </View>
    </>
  );

  if (readOnly) {
    return <View style={styles.container}>{content}</View>;
  }

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      android_disableSound
      android_ripple={androidRippleConfig}
      accessibilityRole={trailing === "external" ? "link" : "button"}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!disabled, selected }}
      style={[styles.container, disabled && styles.disabled]}
    >
      {content}
    </Pressable>
  );
}
