import {
  Host,
  LazyColumn,
  ModalBottomSheet,
  type ModalBottomSheetRef,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth } from "@expo/ui/jetpack-compose/modifiers";
import { useCallback, useEffect, useRef, useState } from "react";
import { StyleSheet } from "react-native";

import { SheetDragHandle } from "@/components/ui/sheet-drag-handle";
import { useHaptics } from "@/hooks/use-haptics";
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
  const { performTapFeedback } = useHaptics();
  // Only the kind is kept, so the info sheet follows the live reading (and
  // closes when the row goes away, such as on a network without it).
  const [infoKind, setInfoKind] = useState<DetailInfoTopic["kind"] | null>(
    null,
  );

  useEffect(() => {
    if (!isOpen) {
      setInfoKind(null);
    }
  }, [isOpen]);

  const handleCloseInfo = useCallback(() => setInfoKind(null), []);

  if (!isOpen || !details) {
    return null;
  }

  const infoTopic = infoKind
    ? (details.groups
        .flatMap((group) => group.rows)
        .find((row) => row.info?.kind === infoKind)?.info ?? null)
    : null;

  const handleOpenInfo = (topic: DetailInfoTopic) => {
    performTapFeedback();
    setInfoKind(topic.kind);
  };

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
              onOpenInfo={handleOpenInfo}
            />
          </LazyColumn>
        </ModalBottomSheet>
      </Host>

      {/* Opens on top; closing it goes back to the details. */}
      <DetailInfoSheet
        isOpen={infoKind !== null}
        topic={infoTopic}
        onClose={handleCloseInfo}
      />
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
