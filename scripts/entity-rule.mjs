/**
 * entity-rule.mjs — the entity firewall's patterns, shared by check-entity.mjs (which checks
 * the built site) and build.mjs (which leaves out a headline or calendar event that would
 * trip the check, so text from outside can never stop a build).
 *
 * The rule is the same one aicoachellavalley.com builds with (homepage repo,
 * scripts/entity-rule.mjs, adopted 2026-10-17), run in STRICT mode. The patterns are copied,
 * not imported (separate repos); if one changes, change both and re-run each repo's controls.
 */
const STATUS = new RegExp([
  String.raw`fiscal(?:ly)?[\s-]+sponsor\w*`,
  String.raw`\b501\s*\(\s*c\s*\)`,
  String.raw`\bNGO\b`,
  String.raw`\b(?:a|an|the|our|its)\s+non-?profit\b`,
  String.raw`\bnon-?profit(?:'s|’s)`,
  String.raw`\bnon-?profit\s+(?:initiative|organi[sz]ation|project|entity|arm|face|side|status|corporation|structure|site|surface|program|programme|org)\b`,
].join('|'), 'i');
const ORG_SCOPE = /aicoachellavalley\.org|\bthe \.org\b/i;
const sentences = (t) => t.split(/\n+|(?<=[.!?])\s+(?=[A-Z0-9"“(])/).map((s) => s.trim()).filter(Boolean);

/** Sentences that give sponsorship/nonprofit status without naming aicoachellavalley.org. */
export const violations = (t) => sentences(t).filter((s) => STATUS.test(s) && !ORG_SCOPE.test(s));
/** True when text from outside (a headline, a calendar title) mentions no such status at all. */
export const isStatusFree = (t) => !STATUS.test(t);
