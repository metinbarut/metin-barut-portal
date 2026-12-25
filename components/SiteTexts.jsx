"use client";

import { createContext, useContext } from "react";

const SiteTextsContext = createContext(null);

/** Hands interface texts from a Server Component to Client Components below it. */
export function SiteTextsProvider({ texts, children }) {
  return <SiteTextsContext.Provider value={texts}>{children}</SiteTextsContext.Provider>;
}

export const useSiteTexts = () => useContext(SiteTextsContext);
