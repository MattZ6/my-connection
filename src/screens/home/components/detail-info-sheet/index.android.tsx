import ArrowDownwardIcon from "@expo/material-symbols/arrow_downward.xml";
import ArrowUpwardIcon from "@expo/material-symbols/arrow_upward.xml";
import LightbulbIcon from "@expo/material-symbols/lightbulb.xml";
import WarningIcon from "@expo/material-symbols/warning.xml";
import {
  Box,
  Column,
  Host,
  Icon,
  LazyColumn,
  ModalBottomSheet,
  type ModalBottomSheetRef,
  Row,
  Shape,
  Surface,
  Text,
} from "@expo/ui/jetpack-compose";
import {
  background,
  clip,
  fillMaxWidth,
  padding,
  paddingAll,
  Shapes,
  size,
  weight,
} from "@expo/ui/jetpack-compose/modifiers";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet } from "react-native";

import { SheetDragHandle } from "@/components/ui/sheet-drag-handle";
import { useTheme } from "@/hooks/use-theme";
import { getSegmentCorners, SEGMENT_GAP } from "@/theme/segments";

import { type DetailInfoItem, getDetailInfo } from "../../utils/detail-info";
import { getToneColor } from "../../utils/tone-color";

import type { DetailInfoSheetProps } from "./index";

const ITEM_ICONS = {
  download: ArrowDownwardIcon,
  upload: ArrowUpwardIcon,
} satisfies Record<NonNullable<DetailInfoItem["icon"]>, unknown>;

/**
 * Explains a value of the details sheet (signal in dBm, Wi-Fi standard or
 * security): what it means, the possible values from best to worst with the
 * current network's one marked, and what's ideal. Opens on top of the
 * details sheet, which stays open below it.
 */
export function DetailInfoSheet({
  isOpen,
  topic: liveTopic,
  onClose,
}: DetailInfoSheetProps) {
  const sheetRef = useRef<ModalBottomSheetRef>(null);
  const theme = useTheme();
  const { resolvedTheme, colors, fontFamily, radii, fontSizes } = theme;
  const { t } = useTranslation("translation", {
    keyPrefix: "home.details.info",
  });

  // Keeps showing the last value while the sheet slides away.
  const lastTopicRef = useRef(liveTopic);
  if (liveTopic) {
    lastTopicRef.current = liveTopic;
  }
  const topic = liveTopic ?? lastTopicRef.current;
  const isGone = isOpen && !liveTopic;

  // The network changed to one without this value (e.g. mobile data, or an
  // older Android): close the sheet instead of showing stale info.
  useEffect(() => {
    if (!isGone) {
      return;
    }

    let isCancelled = false;

    (async () => {
      await sheetRef.current?.hide();
      if (!isCancelled) {
        onClose();
      }
    })();

    return () => {
      isCancelled = true;
    };
  }, [isGone, onClose]);

  if (!isOpen || !topic) {
    return null;
  }

  const info = getDetailInfo(topic);
  const riskKey =
    info.isAtRisk && topic.kind === "security"
      ? topic.security === "wep"
        ? "wep"
        : "open"
      : null;

  const cardShape = Shape.RoundedCorner({
    cornerRadii: {
      topStart: radii[6],
      topEnd: radii[6],
      bottomStart: radii[6],
      bottomEnd: radii[6],
    },
  });

  const chipShape = Shape.RoundedCorner({
    cornerRadii: {
      topStart: radii[5],
      topEnd: radii[5],
      bottomStart: radii[5],
      bottomEnd: radii[5],
    },
  });

  // Tighter than the token's 24, so the longer texts read as paragraphs.
  const bodySmall = {
    fontFamily: fontFamily.regular,
    fontSize: fontSizes.bodySmall.fontSize,
    lineHeight: 20,
  };

  return (
    // The sheet opens in its own window, so the Host must not take layout space.
    <Host colorScheme={resolvedTheme} style={styles.host}>
      <ModalBottomSheet
        ref={sheetRef}
        onDismissRequest={onClose}
        // Short reads, so they open whole, with no half-open step.
        skipPartiallyExpanded
        containerColor={colors.surface.elevated}
        contentColor={colors.content.base}
      >
        <SheetDragHandle />
        <LazyColumn
          modifiers={[fillMaxWidth()]}
          contentPadding={{ start: 16, end: 16, top: 8, bottom: 16 }}
        >
          <Column verticalArrangement={{ spacedBy: 20 }}>
            <Column verticalArrangement={{ spacedBy: 12 }}>
              <Text
                color={colors.content.base.toString()}
                style={{
                  fontFamily: fontFamily.semiBold,
                  fontSize: fontSizes.title.fontSize,
                  lineHeight: fontSizes.title.lineHeight,
                }}
              >
                {t(`${info.kind}.title`)}
              </Text>
              {/* Longer intros come in paragraphs, split by a blank line. */}
              <Column verticalArrangement={{ spacedBy: 8 }}>
                {t(`${info.kind}.intro`)
                  .split("\n\n")
                  .map((paragraph) => (
                    <Text
                      key={paragraph}
                      color={colors.content.muted.toString()}
                      style={bodySmall}
                    >
                      {paragraph}
                    </Text>
                  ))}
              </Column>
            </Column>

            {riskKey && (
              <Surface
                color={colors.semantic.warningSurface}
                shape={cardShape}
                modifiers={[fillMaxWidth()]}
              >
                <Row
                  horizontalArrangement={{ spacedBy: 12 }}
                  modifiers={[paddingAll(16)]}
                >
                  <Icon
                    source={WarningIcon}
                    tint={colors.semantic.warning}
                    size={20}
                  />
                  <Text
                    color={colors.content.base.toString()}
                    style={bodySmall}
                    modifiers={[weight(1)]}
                  >
                    {t(`security.risk.${riskKey}`)}
                  </Text>
                </Row>
              </Surface>
            )}

            <Column verticalArrangement={{ spacedBy: SEGMENT_GAP }}>
              {info.items.map((item, index) => (
                <Surface
                  key={item.key}
                  color={colors.surface.base}
                  shape={Shape.RoundedCorner({
                    cornerRadii: getSegmentCorners(
                      index,
                      info.items.length,
                      radii[6],
                    ),
                  })}
                  modifiers={[fillMaxWidth()]}
                >
                  <Row
                    horizontalArrangement={{ spacedBy: 12 }}
                    modifiers={[fillMaxWidth(), padding(16, 14, 16, 14)]}
                  >
                    {/* Centered on the label's first line. */}
                    {item.icon ? (
                      <Box
                        contentAlignment="center"
                        modifiers={[size(18, fontSizes.body.lineHeight)]}
                      >
                        <Icon
                          source={ITEM_ICONS[item.icon]}
                          tint={colors.content.muted}
                          size={18}
                        />
                      </Box>
                    ) : (
                      <Box
                        contentAlignment="center"
                        modifiers={[size(8, fontSizes.body.lineHeight)]}
                      >
                        <Box
                          modifiers={[
                            size(8, 8),
                            clip(Shapes.Circle),
                            background(getToneColor(theme, item.tone)),
                          ]}
                        />
                      </Box>
                    )}

                    <Column
                      verticalArrangement={{ spacedBy: 4 }}
                      modifiers={[weight(1)]}
                    >
                      <Row
                        verticalAlignment="center"
                        horizontalArrangement={{ spacedBy: 8 }}
                      >
                        <Text
                          color={colors.content.base.toString()}
                          style={{
                            fontFamily: fontFamily.medium,
                            fontSize: fontSizes.body.fontSize,
                            lineHeight: fontSizes.body.lineHeight,
                          }}
                          modifiers={[weight(1)]}
                        >
                          {t(`${info.kind}.items.${item.key}.label`)}
                        </Text>

                        {item.isCurrent && (
                          <Surface
                            color={colors.content.base}
                            shape={chipShape}
                          >
                            <Text
                              color={colors.surface.base.toString()}
                              style={{
                                fontFamily: fontFamily.medium,
                                fontSize: fontSizes.label.fontSize,
                                lineHeight: fontSizes.label.lineHeight,
                              }}
                              modifiers={[padding(10, 3, 10, 3)]}
                            >
                              {t("current")}
                            </Text>
                          </Surface>
                        )}
                      </Row>

                      <Text
                        color={colors.content.muted.toString()}
                        style={bodySmall}
                      >
                        {t(`${info.kind}.items.${item.key}.description`)}
                      </Text>
                    </Column>
                  </Row>
                </Surface>
              ))}
            </Column>

            <Surface
              color={colors.surface.elevated}
              shape={cardShape}
              border={{ width: 1, color: colors.border.default }}
              modifiers={[fillMaxWidth()]}
            >
              <Row
                horizontalArrangement={{ spacedBy: 12 }}
                modifiers={[paddingAll(16)]}
              >
                <Icon
                  source={LightbulbIcon}
                  tint={colors.content.muted}
                  size={20}
                />
                <Column
                  verticalArrangement={{ spacedBy: 4 }}
                  modifiers={[weight(1)]}
                >
                  <Text
                    color={colors.content.base.toString()}
                    style={{ ...bodySmall, fontFamily: fontFamily.medium }}
                  >
                    {t("ideal")}
                  </Text>
                  <Text
                    color={colors.content.muted.toString()}
                    style={bodySmall}
                  >
                    {t(`${info.kind}.ideal`)}
                  </Text>
                </Column>
              </Row>
            </Surface>
          </Column>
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
