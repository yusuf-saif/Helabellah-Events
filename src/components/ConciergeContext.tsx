"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { trackEvent } from "@/lib/analytics";

export type EstimatorEventType =
  | "Wedding"
  | "Corporate Event"
  | "Birthday / Private Party"
  | "Day-Of Coordination";

interface ConciergeContextValue {
  isOpen: boolean;
  preselectedEventType: EstimatorEventType;
  openConcierge: (eventType?: EstimatorEventType) => void;
  closeConcierge: () => void;
}

const ConciergeContext = createContext<ConciergeContextValue | null>(null);

export function ConciergeProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedEventType, setPreselectedEventType] =
    useState<EstimatorEventType>("Wedding");

  const openConcierge = useCallback((eventType?: EstimatorEventType) => {
    if (eventType) {
      setPreselectedEventType(eventType);
    }
    setIsOpen(true);
    trackEvent("estimator_started", {
      event_type: eventType ?? "Wedding",
    });
  }, []);

  const closeConcierge = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <ConciergeContext.Provider
      value={{ isOpen, preselectedEventType, openConcierge, closeConcierge }}
    >
      {children}
    </ConciergeContext.Provider>
  );
}

export function useConcierge() {
  const ctx = useContext(ConciergeContext);
  if (!ctx) {
    throw new Error("useConcierge must be used within ConciergeProvider");
  }
  return ctx;
}
