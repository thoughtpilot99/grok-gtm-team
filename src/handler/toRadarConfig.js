// A Playbook is everything the Signal Bot's X radar needs. This maps one onto the other.
import { normalizeConfig } from "../core/config.js";

export function toRadarConfig(playbook, overrides = {}) {
  return normalizeConfig({
    company: playbook.company,
    offer: playbook.offer,
    proof: playbook.proof.map((p) => p.claim),
    voice: playbook.voice,
    category: playbook.category_words,
    problems: playbook.pains,
    competitors: playbook.competitors,
    icp: {
      titles: playbook.icp.titles,
      exclude_terms: ["we're hiring", "job opening", "apply now"],
      locations: [],
    },
    exclude_handles: playbook.exclude_handles,
    ...overrides,
  });
}
