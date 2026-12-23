import { typography } from "../tokens/typography";

export const fontSizes = {
  label: typography["1"],
  bodySmall: typography["2"],
  body: typography["3"],
  subtitle: typography["4"],
  title: typography["5"],
};

export const mono = {
  regular: "RobotoMono_400Regular",
  medium: "RobotoMono_500Medium",
};

export const fontFamily = {
  regular: "GoogleSans_400Regular",
  medium: "GoogleSans_500Medium",
  semiBold: "GoogleSans_600SemiBold",
  mono,
};

export type FontSize = typeof fontSizes;
export type FontSizeOptions = keyof typeof fontSizes;
export type FontFamily = typeof fontFamily;
export type FontFamilyOptions = keyof typeof fontFamily;
