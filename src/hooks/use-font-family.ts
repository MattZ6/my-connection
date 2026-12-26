import {
  GoogleSans_400Regular,
  GoogleSans_500Medium,
  GoogleSans_600SemiBold,
} from "@expo-google-fonts/google-sans";
import {
  RobotoMono_400Regular,
  RobotoMono_500Medium,
} from "@expo-google-fonts/roboto-mono";
import { useFonts } from "expo-font";

export function useFontFamily() {
  return useFonts({
    GoogleSans_400Regular,
    GoogleSans_500Medium,
    GoogleSans_600SemiBold,
    RobotoMono_400Regular,
    RobotoMono_500Medium,
  });
}
