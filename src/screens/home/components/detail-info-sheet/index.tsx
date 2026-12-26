import type { DetailInfoTopic } from "../../utils/detail-info";

export type DetailInfoSheetProps = {
  isOpen: boolean;
  /** Null while open when the current network no longer has this value. */
  topic: DetailInfoTopic | null;
  onClose: () => void;
};

/**
 * The info sheets are drawn with Jetpack Compose (Android only). Elsewhere
 * the details rows just don't open them.
 */
export function DetailInfoSheet(_props: DetailInfoSheetProps) {
  return null;
}
