import { buildProvenanceActivityTypeLabels, formatProvenanceLabel, getProvenanceLabels } from "./labels";

const activityTypes = [
  { code: "ai-creation", label: { nb: "KI-generering", nn: "KI-generering", en: "AI creation" } },
  { code: "collecting-from-user", label: { nb: "innhenting fra brukeren", en: "collecting from the user" } },
  { code: "no-label", label: {} },
];

describe("provenance labels", () => {
  it("maps activity type codes to capitalized labels in the requested locale", () => {
    expect(buildProvenanceActivityTypeLabels(activityTypes, "en")).toEqual({
      "ai-creation": "AI creation",
      "collecting-from-user": "Collecting from the user",
    });
  });

  it("falls back to bokmål when the locale is missing", () => {
    expect(buildProvenanceActivityTypeLabels(activityTypes, "nn")["collecting-from-user"]).toBe(
      "Innhenting fra brukeren",
    );
  });

  it("labels old and new provenance codes together", () => {
    const labels = {
      ...getProvenanceLabels({ nasjonal: "Nasjonal", vedtak: "Vedtak", bruker: "Bruker", tredjepart: "Tredjepart" }),
      ...buildProvenanceActivityTypeLabels(activityTypes, "nb"),
    };

    expect(formatProvenanceLabel("BRUKER", labels)).toBe("Bruker");
    expect(formatProvenanceLabel("ai-creation", labels)).toBe("KI-generering");
    expect(formatProvenanceLabel("unknown", labels)).toBe("unknown");
  });
});
