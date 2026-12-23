import {
  Host,
  LazyColumn,
  ModalBottomSheet,
  type ModalBottomSheetRef,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth } from "@expo/ui/jetpack-compose/modifiers";
import { useRef, useState } from "react";
import { StyleSheet } from "react-native";

import { SheetDragHandle } from "@/components/ui/sheet-drag-handle";
import { useTheme } from "@/hooks/use-theme";

import type { ConnectionDetails } from "../../utils/connection-details";
import type { DetailInfoTopic } from "../../utils/detail-info";
import { DetailInfoSheet } from "../detail-info-sheet";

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
  const [infoTopic, setInfoTopic] = useState<DetailInfoTopic | null>(null);

  if (!isOpen || !details) {
    return null;
  }

  const handleAllowAccess = async () => {
    await sheetRef.current?.hide();
    onClose();
    onAllowAccess();
  };

  return (
    <>
      <Host colorScheme={resolvedTheme} style={styles.host}>
        <ModalBottomSheet
          ref={sheetRef}
          onDismissRequest={onClose}
          containerColor={colors.surface.elevated}
          contentColor={colors.content.base}
        >
          <SheetDragHandle />
          <LazyColumn
            modifiers={[fillMaxWidth()]}
            contentPadding={{ start: 16, end: 16, top: 8, bottom: 16 }}
          >
            <ComposeDetailsContent
              details={details}
              onAllowAccess={handleAllowAccess}
              onOpenInfo={setInfoTopic}
            />
          </LazyColumn>
        </ModalBottomSheet>
      </Host>

      {/* Opens on top; closing it goes back to the details. */}
      <DetailInfoSheet topic={infoTopic} onClose={() => setInfoTopic(null)} />
    </>
  );
}

const styles = StyleSheet.create({
  host: {
    position: "absolute",
    width: 0,
    height: 0,
  },
});
