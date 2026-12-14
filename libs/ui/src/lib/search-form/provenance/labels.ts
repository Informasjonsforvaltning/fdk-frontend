import { type LocaleCodes } from "@fdk-frontend/localization";

export type ProvenanceFilterDictionary = {
  nasjonal: string;
  vedtak: string;
  bruker: string;
  tredjepart: string;
};

export const getProvenanceLabels = (dict: ProvenanceFilterDictionary): Record<string, string> => ({
  NASJONAL: dict.nasjonal,
  VEDTAK: dict.vedtak,
  BRUKER: dict.bruker,
  TREDJEPART: dict.tredjepart,
});

export const formatProvenanceLabel = (key: string, labels: Record<string, string>): string => labels[key] ?? key;

export const formatProvenanceCheckboxLabel = (key: string, count: number, labels: Record<string, string>): string =>
  `${formatProvenanceLabel(key, labels)} (${count})`;

export type ProvenanceActivityTypeEntry = {
  code: string;
  label: Partial<Record<LocaleCodes, string>>;
};

const capitalize = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

export const buildProvenanceActivityTypeLabels = (
  activityTypes: ProvenanceActivityTypeEntry[],
  locale: LocaleCodes,
): Record<string, string> =>
  Object.fromEntries(
    activityTypes.flatMap(({ code, label }) => {
      const text = label[locale] ?? label.nb ?? label.en;
      return text ? [[code, capitalize(text)]] : [];
    }),
  );
