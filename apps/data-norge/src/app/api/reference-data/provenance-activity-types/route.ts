import { getProvenanceActivityTypes } from "@fdk-frontend/data-access/server";

export const GET = async function () {
  try {
    const provenanceActivityTypes = await getProvenanceActivityTypes();
    return Response.json(provenanceActivityTypes, {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.warn("Provenance activity types route error:", err);
    return Response.json(
      { provenanceActivityTypes: [] },
      { status: 502, headers: { "Content-Type": "application/json" } },
    );
  }
};
