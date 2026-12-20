export const bundleId = "com.gpaster.desktop";

export function verifyIdentity(details, team) {
  const fields = details.split(/\r?\n/);
  if (!fields.includes("Identifier=" + bundleId)) throw Error("Unexpected G-paster bundle identifier.");
  if (team && (!/^[A-Z0-9]{10}$/.test(team) || !fields.includes("TeamIdentifier=" + team))) {
    throw Error("Unexpected signing team. Check the Developer ID used for previous releases.");
  }
}

export function previousRequirement(details) {
  const requirement = details.match(/^(?:# )?designated => (.+)$/m)?.[1];
  if (!requirement) throw Error("Cannot read the previous app's designated requirement.");
  return requirement;
}
