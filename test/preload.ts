import { mock } from "bun:test";

/**
 * Bun runs the tests outside React Native, so the packages that load native
 * code are swapped for the plain parts the tested code uses.
 */

// Only the enums, from the package itself: its entry point imports
// react-native.
mock.module("@react-native-community/netinfo", () =>
  require("@react-native-community/netinfo/lib/commonjs/internal/types"),
);

// No native modules here, as on an old dev client without them.
mock.module("expo", () => ({
  requireOptionalNativeModule: () => null,
}));
