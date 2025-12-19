import React from "react";

export type HeaderState = {
  onSync?: () => void;
  isSyncing?: boolean;
  lastSynced?: Date | undefined;
};

export const HeaderContext = React.createContext<{
  setHeader: (s: HeaderState) => void;
}>({
  setHeader: () => {},
});

export default HeaderContext;
