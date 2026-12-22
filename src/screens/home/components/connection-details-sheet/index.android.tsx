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

import { SheetDragHandle } from "@/components/ui/sheet-drag-handle";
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
    await sheetRef.current?.hide();
    onClose();
    onAllowAccess();
  };

  return (
    <Host colorScheme={resolvedTheme} style={styles.host}>
      <ModalBottomSheet
        ref={sheetRef}
        onDismissRequest={onClose}
        containerColor={colors.surface.elevated}
        contentColor={colors.content.base}
        contentWindowInsets={{ bottom: insets.bottom }}
      >
        <SheetDragHandle />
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
