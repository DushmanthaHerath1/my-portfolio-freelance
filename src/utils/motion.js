/**
 * Central Framer Motion timings for the entire portfolio.
 * Increase durations (in seconds) to make transitions slower and calmer.
 */
export const MOTION = {
  ease: [0.2, 0, 0, 1],

  // Scroll-triggered section reveals (About, Skills, Education, Contact, etc.)
  revealDuration: 0.9,
  revealDistance: 24,

  // Card grid staggers (Skills, Education, Case Study Features & Related Projects)
  staggerGap: 0.15,
  staggerItemDuration: 0.85,
  staggerItemDistance: 22,

  // Hero mount entrance
  heroDuration: 0.95,
  heroDistance: 24,

  // About narrative delay after portrait
  aboutTextDelay: 0.2,

  // Project filter card transitions
  filterDuration: 0.7,
  filterStagger: 0.12,

  // Case Study screenshot tab crossfade
  screenshotCrossfade: 0.45,
};
