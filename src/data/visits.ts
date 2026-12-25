// Chest Route visits per day (UTC), 7 November to 5 December 2026: the whole token hunt.
// Source: the site's own daily archive of Cloudflare Web Analytics, which estimates
// browsing sessions from a sample, without cookies. Sessions, not unique people.
export const visitsPerDay = [
  7, 307, 555, 1916, 1305, 1125, 1103, 1340, 2373, 1970, 1435, 945, 811, 615, 794, 682, 473, 499, 309,
  308, 360, 479, 540, 531, 311, 1254, 1306, 2366, 6057,
];

export const visitsTotal = visitsPerDay.reduce((a, b) => a + b, 0);

/** On the home page one dot stands for this many visits. */
export const visitsPerDot = 10;
