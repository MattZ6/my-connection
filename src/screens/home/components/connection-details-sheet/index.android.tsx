import {
  Host,
  LazyColumn,
  ModalBottomSheet,
  type ModalBottomSheetRef,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth } from "@expo/ui/jetpack-compose/modifiers";
import { useRef } from "react";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "@/hooks/use-theme";

import type { ConnectionDetails } from "../../utils/connection-details";

import { ComposeDetailsContent } from "./components/compose-details-content";

type Props = {
  isOpen: boolean;
  details: ConnectionDetails | null;
  onClose: () => void;
  /** Starts the "Show network name" flow from the hidden network note. */
  onAllowAccess: () => void;
};

export function ConnectionDetailsSheet({
  isOpen,
  details,
  onClose,
  onAllowAccess,
}: Props) {
  const sheetRef = useRef<ModalBottomSheetRef>(null);
  const { resolvedTheme, colors } = useTheme();
  const insets = useSafeAreaInsets();

  if (!isOpen || !details) {
    return null;
  }

  const handleAllowAccess = async () => {
    // Close this sheet first so the permission sheet does not stack on top.
    await sheetRef.current?.hide();
    onClose();
    onAllowAccess();
  };

  return (
    // The sheet opens in its own window, so the Host itself must not take any
    // space in the screen layout (otherwise it paints an empty block there).
    <Host colorScheme={resolvedTheme} style={styles.host}>
      <ModalBottomSheet
        ref={sheetRef}
        onDismissRequest={onClose}
        containerColor={colors.surface.elevated}
        contentColor={colors.content.base}
        // Fixed insets instead of the default `modalWindowInsets`. Material 3
        // shrinks the default top inset as the sheet nears the status bar. With
        // tall content that changes the sheet height while it expands, and the
        // sheet stopped taking taps and scrolls once expanded. Fixed values keep
        // the height stable; the bottom one keeps the content above the
        // navigation bar.
        contentWindowInsets={{ bottom: insets.bottom }}
      >
        <LazyColumn
          modifiers={[fillMaxWidth()]}
          contentPadding={{ start: 16, end: 16 }}
        >
          <ComposeDetailsContent
            details={details}
            onAllowAccess={handleAllowAccess}
          />
        </LazyColumn>
      </ModalBottomSheet>
    </Host>
  );
}

const styles = StyleSheet.create({
  host: {
    position: "absolute",
    width: 0,
    height: 0,
  },
});
