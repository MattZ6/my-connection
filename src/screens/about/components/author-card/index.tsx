import { useTranslation } from "react-i18next";
import { Image, Text, View } from "react-native";

import { useStyles } from "@/hooks/use-styles";

import { environment } from "@/utils/environment";

import { getStyles } from "./styles";

const AUTHOR_NAME = "Matheus Zanin";
const PARAGRAPHS = ["story", "today", "closing"] as const;

export function AuthorCard() {
  const styles = useStyles(getStyles);
  const { t } = useTranslation();
  const appName = t(`app.${environment}.name`);

  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {t("about.sections.author.title")}
      </Text>

      <View style={styles.card}>
        <View style={styles.message}>
          <Text style={styles.greeting}>
            {t("about.sections.author.fields.message.greeting")}
          </Text>

          {PARAGRAPHS.map((paragraph) => (
            <Text key={paragraph} style={styles.paragraph}>
              {t(`about.sections.author.fields.message.${paragraph}`, {
                app_name: appName,
              })}
            </Text>
          ))}
        </View>

        <View style={styles.byline}>
          <View style={styles.avatar} accessibilityElementsHidden>
            <Image
              source={require("@/assets/images/author-avatar.jpg")}
              alt=""
              resizeMode="cover"
              style={styles.avatarImage}
            />
          </View>

          <View style={styles.bylineText}>
            <Text style={styles.name}>{AUTHOR_NAME}</Text>
            <Text style={styles.role}>
              {t("about.sections.author.fields.role", { app_name: appName })}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
