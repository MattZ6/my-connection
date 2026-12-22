import type { ReactNode } from "react";

export namespace LocationContextTypes {
  export type Permission = "granted" | "denied" | "undetermined";
  export type Precision = "precise" | "reduced" | "none";

  export type Status = {
    permission: Permission;
    precision: Precision;
    canAskAgain: boolean;
    locationServicesEnabled: boolean;
  };

  export type Context = Status & {
    isReady: boolean;
    requestPermission: () => Promise<void>;
    /**
     * Reads the location state again right away and returns it. Use it before
     * acting on the state, since Android does not tell the app when location
     * is turned on from the quick settings while a sheet is open.
     */
    refreshStatus: () => Promise<Status | null>;
  };
}

export namespace LocationProviderTypes {
  export type Props = {
    children: ReactNode;
  };
}
