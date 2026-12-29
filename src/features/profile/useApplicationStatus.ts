"use client";

import { useCallback, useEffect, useState } from "react";
import {
  fetchMyApplication,
  respondToAcceptance,
  type BackendApplication,
  type BackendUser,
} from "@/lib/apply-api";

export function useApplicationStatus() {
  const [user, setUser] = useState<BackendUser | null>(null);
  const [application, setApplication] = useState<BackendApplication | null>(null);
  const [loading, setLoading] = useState(true);
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchMyApplication();
      setUser(res.user);
      setApplication(res.application);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load application.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const respond = useCallback(async (status: "CONFIRMED" | "DECLINED") => {
    setRsvpSubmitting(true);
    setError(null);
    try {
      const res = await respondToAcceptance(status);
      setUser(res.user);
      setApplication(res.application);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update RSVP.");
    } finally {
      setRsvpSubmitting(false);
    }
  }, []);

  return { user, application, loading, rsvpSubmitting, error, refresh, respond };
}