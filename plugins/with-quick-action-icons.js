// Writes the Android quick action (app shortcut) icons as drawables, from the
// same Material Symbols vectors the app uses. Each icon is an adaptive icon on
// API 26+ (glyph centered on a solid background, so launchers can mask it) and
// the plain vector below that.
const fs = require("node:fs");
const path = require("node:path");
const { withDangerousMod } = require("expo/config-plugins");

const ICON_SIZE = 108;
const GLYPH_SIZE = 44;

function readPathData(symbol) {
  const file = require.resolve(`@expo/material-symbols/${symbol}.xml`);
  const xml = fs.readFileSync(file, "utf8");
  const match = xml.match(/android:pathData="([^"]+)"/);

  if (!match) {
    throw new Error(`No path data in the "${symbol}" Material Symbol`);
  }

  return match[1];
}

function foreground(name, pathData) {
  const scale = GLYPH_SIZE / 960;
  const offset = (ICON_SIZE - GLYPH_SIZE) / 2;

  return `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="${ICON_SIZE}dp"
    android:height="${ICON_SIZE}dp"
    android:viewportWidth="${ICON_SIZE}"
    android:viewportHeight="${ICON_SIZE}">
  <group
      android:translateX="${offset}"
      android:translateY="${offset}"
      android:scaleX="${scale}"
      android:scaleY="${scale}">
    <path
        android:fillColor="@color/${name}_glyph"
        android:pathData="${pathData}"/>
  </group>
</vector>
`;
}

function plain(name, pathData) {
  return `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="960"
    android:viewportHeight="960">
  <path
      android:fillColor="@color/${name}_glyph"
      android:pathData="${pathData}"/>
</vector>
`;
}

function adaptive(name) {
  return `<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
  <background android:drawable="@color/${name}_background"/>
  <foreground android:drawable="@drawable/${name}_foreground"/>
</adaptive-icon>
`;
}

function colors(name, { background, glyph }) {
  return `<?xml version="1.0" encoding="utf-8"?>
<resources>
  <color name="${name}_background">${background}</color>
  <color name="${name}_glyph">${glyph}</color>
</resources>
`;
}

/**
 * @param {import("expo/config").ExpoConfig} config
 * @typedef {{ background: string, glyph: string }} IconColors
 * @param {{ icons: Record<string, string>, colors: { light: IconColors, dark: IconColors } }} props
 *   `icons` maps the drawable name (used as the action `icon`) to a Material Symbol name.
 */
module.exports = function withQuickActionIcons(config, props) {
  return withDangerousMod(config, [
    "android",
    (modConfig) => {
      const res = path.join(
        modConfig.modRequest.platformProjectRoot,
        "app/src/main/res",
      );
      const write = (dir, file, contents) => {
        fs.mkdirSync(path.join(res, dir), { recursive: true });
        fs.writeFileSync(path.join(res, dir, file), contents);
      };

      for (const [name, symbol] of Object.entries(props.icons)) {
        const pathData = readPathData(symbol);

        write("drawable", `${name}.xml`, plain(name, pathData));
        write("drawable", `${name}_foreground.xml`, foreground(name, pathData));
        write("drawable-anydpi-v26", `${name}.xml`, adaptive(name));
        // Colors live in resources so the launcher follows the dark theme.
        write("values", `${name}_colors.xml`, colors(name, props.colors.light));
        write(
          "values-night",
          `${name}_colors.xml`,
          colors(name, props.colors.dark),
        );
      }

      return modConfig;
    },
  ]);
};
