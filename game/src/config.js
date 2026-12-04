// Game-wide constants: one short session, ten fusions, about three minutes.
export const ROUNDS_PER_GAME = 10;
export const STREAK_STEP = 0.2; // each consecutive success adds +20% to the round's points
export const STREAK_CAP = 2.0; // ...up to double points
export const FAIL_COST = 10; // each failed try in a round shaves 10 off that round's points

/** The title a final score earns, from apprentice to master of the lab. */
export function gradeTitle(total) {
  if (total >= 1400) return 'Master Lexicologist';
  if (total >= 1100) return 'Senior Word Alchemist';
  if (total >= 800) return 'Journeyman Blender';
  if (total >= 500) return 'Lab Apprentice';
  return 'Curious Intern';
}
