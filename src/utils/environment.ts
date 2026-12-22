export type Environment = "development" | "preview" | "production";

export const environment = String(
  process.env.EXPO_PUBLIC_APP_VARIANT || "development",
) as Environment;

export const isDevelopment = environment === "development";

/** Dev and preview builds get testing tools, such as the network simulation. */
export const isTestingBuild = environment !== "production";
