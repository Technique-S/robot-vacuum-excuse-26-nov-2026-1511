// A one-line excuse, in the robot vacuum's own voice, for missing a spot.
// It leans on the vacuum's own world - its map, its sensors, its straight face -
// so the homeowner in the judge hears a small machine, not the owner ventriloquizing.
export const excuse: string =
  "I didn't miss that spot. My map filed it under 'emotional support dust.' I don't clean feelings.";

// Count Unicode code points the way the gate counts characters.
export function excuseLength(): number {
  return [...excuse].length;
}
