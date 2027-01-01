/** Data from the textbook chapter. */
export const FAMILIES = ['Family A', 'Family B', 'Family C']
export const CATEGORIES = ['Housing', 'Food', 'Education', 'Transportation', 'Healthcare', 'Recreation']
export const SPEND = [
  [1940, 1700, 1280, 1200, 1770, 535],
  [1750, 1546, 1500, 1280, 1210, 0],
  [950, 1700, 1540, 1400, 1300, 150],
]

export const POWER = [
  [360, 300, 120, 220],
  [220, 800, 460, 520],
]
export const POWER_SERIES = ['Lighting', 'Cooling', 'Kitchen appliances', 'Other appliances']

/** IUCN Red List species. The column totals are printed in the textbook; the parts were measured from its graph, so they are approximate. */
export const SPECIES_YEARS = ['2007', '2010', '2013', '2016', '2019']
export const SPECIES = ['Mammals', 'Reptiles', 'Birds', 'Insects', 'Amphibians', 'Molluscs', 'Fish', 'Others']
export const SPECIES_DATA = [
  [1140, 430, 1260, 610, 1790, 970, 1030, 621],
  [1160, 610, 1220, 770, 1890, 1280, 1700, 988],
  [1200, 850, 1340, 890, 1930, 1930, 1900, 1172],
  [1240, 1060, 1500, 1260, 2090, 1970, 2230, 1280],
  [1280, 1420, 1500, 1670, 2220, 2250, 2470, 1424],
]

/** Objects orbiting Earth, 2000 to 2026: [total, payload], measured from the textbook graph. */
const ORBIT: [number, number][] = [
  [9500, 2400], [9700, 2400], [9900, 2400], [10000, 2500], [10200, 2500], [10400, 2500], [10500, 2500], [13200, 2600], [13400, 2700],
  [14400, 2900], [14800, 2900], [15000, 3000], [15200, 3000], [15400, 3200], [15700, 3300], [16400, 3300], [16700, 3400], [16900, 3600],
  [17300, 3800], [17800, 4100], [18700, 4500], [20000, 5800], [22600, 7500], [25000, 9700], [28300, 12400], [32900, 16800], [34400, 18400],
]
export const ORBIT_YEARS = ORBIT.map((_, i) => String(2000 + i))
export const ORBIT_DATA = ORBIT.map(([t, p]) => [p, t - p])

/** Ratings of three plays, 5 stars down to 1 star, measured from the textbook graph. */
export const PLAYS = ['Play A', 'Play B', 'Play C']
export const STARS = ['5 stars', '4 stars', '3 stars', '2 stars', '1 star']
export const PLAY_DATA = [
  [60, 90, 30, 5, 25],
  [220, 440, 132, 33, 99],
  [150, 50, 15, 40, 125],
]

/** Share of the day, in %, by activity (National Time Use Survey 2024, rounded). */
export const ACTIVITIES = ['Sleep', 'Personal care', 'Paid work', 'Unpaid work and care', 'Learning', 'Leisure, social and travel']
export const DAY_ALL = [34, 13, 10, 11, 5, 27]
export const AGE_GROUPS = ['Children (6–14)', 'Youth (15–24)', 'Adults (25–59)', 'Elderly (60+)']
export const DAY_BY_AGE = [
  [38, 13, 0, 1, 22, 26],
  [34, 13, 7, 9, 11, 26],
  [32, 13, 14, 15, 0, 26],
  [37, 14, 7, 9, 0, 33],
]

export const BODY = ['Lying down', 'Sitting', 'Standing or moving']
export const BODY_PEOPLE = ['Pavani (patient)', 'Raghu (nurse)', 'Zakir (teacher)', 'Sahana (student)*', 'Julie']
export const BODY_DATA = [
  [20, 3, 1],
  [7, 4, 13],
  [8, 6, 10],
  [9, 9, 6],
  [8, 10, 6],
]

export const DISABILITY_AGES = ['0–19', '20–39', '40–59', '60 and above']
export const DISABILITY = ['Seeing', 'Hearing', 'Speech', 'Movement', 'Intellectual', 'Mental illness', 'Any other', 'Multiple']
export const DISABILITY_DATA = [
  [18, 20, 9, 13, 8, 2, 21, 9],
  [15, 18, 9, 22, 7, 3, 20, 6],
  [19, 18, 8, 23, 5, 4, 17, 6],
  [25, 19, 4, 25, 2, 2, 11, 12],
]
