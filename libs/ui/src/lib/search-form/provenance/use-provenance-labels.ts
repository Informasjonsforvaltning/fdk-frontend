"use client";

import { useEffect, useMemo, useState } from "react";
import { getLocalization, type LocaleCodes } from "@fdk-frontend/localization";

import { buildProvenanceActivityTypeLabels, getProvenanceLabels, type ProvenanceActivityTypeEntry } from "./labels";

type ProvenanceActivityTypesApiResponse = {
  provenanceActivityTypes?: ProvenanceActivityTypeEntry[];
};

let cachedPromise: Promise<ProvenanceActivityTypesApiResponse> | undefined;

const fetchProvenanceActivityTypes = (): Promise<ProvenanceActivityTypesApiResponse> => {
  if (!cachedPromise) {
    cachedPromise = fetch("/api/reference-data/provenance-activity-types")
      .then((response) =>
        response.ok ? response.json() : Promise.reject(new Error("Failed to fetch provenance activity types")),
      )
      .catch(() => ({ provenanceActivityTypes: [] }));
  }
  return cachedPromise;
};

export const useProvenanceLabels = (locale: LocaleCodes): Record<string, string> => {
  const [activityTypeLabels, setActivityTypeLabels] = useState<Record<string, string>>({});
  const dict = getLocalization(locale).searchPage.searchForm.provenanceFilter;

  useEffect(() => {
    let cancelled = false;

    fetchProvenanceActivityTypes().then((response) => {
      if (cancelled) return;
      const activityTypes = Array.isArray(response.provenanceActivityTypes) ? response.provenanceActivityTypes : [];
      setActivityTypeLabels(buildProvenanceActivityTypeLabels(activityTypes, locale));
    });

    return () => {
      cancelled = true;
    };
  }, [locale]);

  return useMemo(() => ({ ...getProvenanceLabels(dict), ...activityTypeLabels }), [dict, activityTypeLabels]);
};
