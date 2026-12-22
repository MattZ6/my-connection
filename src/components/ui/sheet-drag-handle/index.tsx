import {
  Box,
  ModalBottomSheet,
  Shape,
  Surface,
} from "@expo/ui/jetpack-compose";
import {
  fillMaxWidth,
  padding,
  size,
} from "@expo/ui/jetpack-compose/modifiers";

import { useTheme } from "@/hooks/use-theme";

/**
 * The drag handle of our Compose sheets, in the app's theme colors (light,
 * dark and Dynamic Colors). The default one takes the system's Material
 * colors instead. Same size and spacing as the Material 3 handle (32×4,
 * 22dp above and below).
 */
export function SheetDragHandle() {
  const { colors } = useTheme();

  return (
    <ModalBottomSheet.DragHandle>
      <Box
        contentAlignment="center"
        modifiers={[fillMaxWidth(), padding(0, 22, 0, 22)]}
      >
        <Surface
          color={colors.border.default}
          shape={Shape.RoundedCorner({
            cornerRadii: {
              topStart: 2,
              topEnd: 2,
              bottomStart: 2,
              bottomEnd: 2,
            },
          })}
          modifiers={[size(32, 4)]}
        >
          <Box modifiers={[size(32, 4)]} />
        </Surface>
      </Box>
    </ModalBottomSheet.DragHandle>
  );
}
