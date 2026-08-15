export function scoreSkillMatch(requiredSkills: string, preferredSkills: string) {
  const required = requiredSkills.toLowerCase().split(",").map((skill) => skill.trim());
  const preferred = new Set(preferredSkills.toLowerCase().split(",").map((skill) => skill.trim()));
  const matched = required.filter((skill) => preferred.has(skill));

  return Math.round((matched.length / Math.max(required.length, 1)) * 100);
}
