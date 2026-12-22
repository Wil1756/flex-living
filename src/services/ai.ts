import { NormalizedReview, PropertyPerformance } from '../types/review';

// Local AI layer for Pearl Living Uganda.
// It adds sentiment, theme detection, reply drafting, guest-data Q&A and risk
// alerts without needing an external API key. The logic is deterministic.

export type Sentiment = 'positive' | 'neutral' | 'negative';

export interface GuestAnswer {
  question: string;
  answer: string;
  matches: NormalizedReview[];
  intent: string;
}

export interface RiskAlert {
  propertyName: string;
  city: string;
  severity: 'high' | 'medium' | 'low';
  issue: string;
  evidence: string;
  advice: string;
}

const POSITIVE_WORDS = [
  'spotless', 'clean', 'reliable', 'fast', 'friendly', 'professional', 'excellent',
  'great', 'warm', 'welcoming', 'helpful', 'good', 'lovely', 'beautiful', 'peaceful',
  'seamless', 'strong', 'fresh', 'generous', 'responsive', 'perfect', 'gem', 'surprise',
  'recommend', 'comfortable', 'secure', 'safe', 'easy', 'delicious', 'tasty', 'amazing',
];

const NEGATIVE_WORDS = [
  'slow', 'low', 'weak', 'dusty', 'rough', 'steep', 'noise', 'noisy', 'dirty', 'problem',
  'issue', 'broken', 'cold', 'hot water cold', 'poor', 'disappointing', 'could use', 'could have',
  'dropped', 'unreliable', 'late', 'smell', 'small', 'overpriced', 'not',
];

const THEME_KEYWORDS: { key: string; label: string; keywords: string[] }[] = [
  { key: 'power_backup', label: 'Power backup', keywords: ['generator', 'power', 'backup', 'outage', 'inverter', 'electricity'] },
  { key: 'water_supply', label: 'Water supply', keywords: ['water', 'shower', 'hot water', 'pressure'] },
  { key: 'wifi', label: 'Wi-Fi', keywords: ['wi-fi', 'wifi', 'internet', 'hotspot'] },
  { key: 'security', label: 'Security', keywords: ['security', 'safe', 'gate', 'guard', 'secure'] },
  { key: 'breakfast', label: 'Breakfast', keywords: ['breakfast', 'fruit', 'tea', 'juice', 'morning meal'] },
  { key: 'road_access', label: 'Road access', keywords: ['road', 'access', 'parking', 'dusty', 'tarmac', 'steep'] },
  { key: 'staff', label: 'Staff service', keywords: ['staff', 'team', 'host', 'welcome', 'friendly', 'helpful'] },
  { key: 'cleanliness', label: 'Cleanliness', keywords: ['clean', 'spotless', 'tidy', 'dirty'] },
  { key: 'location', label: 'Location', keywords: ['location', 'central', 'walkable', 'views', 'view', 'near'] },
  { key: 'value', label: 'Value for money', keywords: ['value', 'price', 'worth'] },
];

export const THEMES = THEME_KEYWORDS;

const REGION_BY_CITY: Record<string, string> = {
  Kampala: 'Central',
  Entebbe: 'Central',
  Masaka: 'Central',
  Jinja: 'Eastern',
  Mbale: 'Eastern',
  Soroti: 'Eastern',
  Gulu: 'Northern',
  Lira: 'Northern',
  Arua: 'Northern',
  Moroto: 'Northern',
  Mbarara: 'Western',
  'Fort Portal': 'Western',
  Kasese: 'Western',
  Hoima: 'Western',
  Kabale: 'Western',
};

const REGIONS = ['Central', 'Eastern', 'Northern', 'Western'];

export function getRegionForCity(city: string): string {
  return REGION_BY_CITY[city] || 'Central';
}

export function getRegionForListing(listingName: string): string {
  const city = listingName.split(' — ')[1]?.trim() || '';
  return getRegionForCity(city);
}

export function getRegions(): string[] {
  return REGIONS;
}

/** Simple lexicon-based sentiment score in the range -1 to 1. */
export function analyzeSentiment(text: string): { label: Sentiment; score: number } {
  const lower = text.toLowerCase();
  let score = 0;

  for (const word of POSITIVE_WORDS) {
    if (lower.includes(word)) score += 1;
  }
  for (const word of NEGATIVE_WORDS) {
    if (word === 'not') continue;
    if (lower.includes(word)) score -= 1;
  }
  if (/\bnot\b/.test(lower) || /\bbut\b/.test(lower)) score -= 0.4;

  const normalized = Math.max(-1, Math.min(1, score / 4));
  const label: Sentiment = normalized > 0.15 ? 'positive' : normalized < -0.1 ? 'negative' : 'neutral';
  return { label, score: Math.round(normalized * 100) / 100 };
}

export function getThemes(text: string): string[] {
  const lower = text.toLowerCase();
  return THEME_KEYWORDS.filter((theme) =>
    theme.keywords.some((keyword) => lower.includes(keyword))
  ).map((theme) => theme.key);
}

export function getThemeLabel(key: string): string {
  return THEME_KEYWORDS.find((theme) => theme.key === key)?.label || key.replace(/_/g, ' ');
}

export function getSentimentBreakdown(reviews: NormalizedReview[]) {
  const totals = { positive: 0, neutral: 0, negative: 0 };
  for (const review of reviews) {
    totals[analyzeSentiment(review.reviewText).label] += 1;
  }
  return totals;
}

/** Draft a host reply for one guest review in the requested tone. */
export function generateReply(review: NormalizedReview, tone: 'warm' | 'professional' | 'short' = 'warm'): string {
  const firstName = review.guestName.split(' ')[0] || 'guest';
  const propertyName = review.listingName.split(' — ')[0];
  const sentiment = analyzeSentiment(review.reviewText).label;
  const weakCategories = review.categories
    .filter((category) => category.rating < 8)
    .map((category) => getThemeLabel(category.category).toLowerCase());
  const strongCategories = review.categories
    .filter((category) => category.rating >= 9)
    .map((category) => getThemeLabel(category.category).toLowerCase());

  if (tone === 'short') {
    if (sentiment === 'negative' || weakCategories.length > 0) {
      return `Thank you, ${firstName}. We are sorry about ${weakCategories[0] || 'the issue'} at ${propertyName}. Our team is fixing it and we hope to host you again.`;
    }
    return `Thank you, ${firstName}! We are glad you enjoyed ${propertyName}${strongCategories[0] ? ` and our ${strongCategories[0]}` : ''}. You are welcome back any time.`;
  }

  if (tone === 'professional') {
    const thanks = `Dear ${firstName}, thank you for taking the time to review your stay at ${propertyName}.`;
    if (sentiment === 'negative' || weakCategories.length > 0) {
      const issues = weakCategories.length > 0 ? weakCategories.slice(0, 2).join(' and ') : 'your stay';
      const praise = strongCategories.length > 0 ? ` We appreciate your kind words about ${strongCategories[0]}.` : '';
      return `${thanks}${praise} We are sorry that ${issues} did not meet your expectations. The property manager has been notified and corrective action is in progress. We would welcome the chance to host you again. Kind regards, Pearl Living Uganda team.`;
    }
    return `${thanks} We are pleased that you rated your stay ${review.overallRating.toFixed(1)}/10${strongCategories.length > 0 ? ` and that ${strongCategories.slice(0, 2).join(' and ')} met your expectations` : ''}. We look forward to welcoming you again. Kind regards, Pearl Living Uganda team.`;
  }

  // Warm tone.
  const thanks = `Hi ${firstName}, thank you so much for your lovely feedback about ${propertyName}!`;
  if (sentiment === 'negative' || weakCategories.length > 0) {
    const issues = weakCategories.length > 0 ? weakCategories.slice(0, 2).join(' and ') : 'the issue you mentioned';
    const praise = strongCategories.length > 0 ? ` It means a lot that you enjoyed ${strongCategories[0]}.` : '';
    return `${thanks}${praise} We are truly sorry about ${issues}. We have shared this with the team and are working on it right away. We would love to welcome you back and give you an even better stay.`;
  }
  return `${thanks} We are delighted that you enjoyed your stay${strongCategories.length > 0 ? ` and especially our ${strongCategories.slice(0, 2).join(' and ')}` : ''}. Your kind words will make the team's day. We look forward to hosting you again soon!`;
}

/** Answer a natural-language question about guest reviews. */
export function askGuestData(question: string, reviews: NormalizedReview[]): GuestAnswer {
  const lower = question.toLowerCase();
  const allCities = Array.from(new Set(reviews.map((review) => review.listingName.split(' — ')[1]?.trim()).filter(Boolean))) as string[];
  const allRegions = Array.from(new Set(reviews.map((review) => getRegionForListing(review.listingName))));

  const cityMatch = allCities.find((city) => lower.includes(city.toLowerCase()));
  const regionMatch = allRegions.find((region) => lower.includes(region.toLowerCase()));
  const themeMatch = THEME_KEYWORDS.find((theme) => theme.keywords.some((word) => lower.includes(word)) || lower.includes(theme.key.replace(/_/g, ' ')));
  const wantsComplaints = /\b(problems?|complaints?|complain\w*|issues?|weak|bad|negative|attention|worst|risk|worry)\b/.test(lower);
  const wantsPraise = /\b(best|praise|love|loved|positive|top|great|favourite|favorite|good)\b/.test(lower);

  let pool = reviews;
  let scope = 'all properties';

  if (cityMatch) {
    pool = pool.filter((review) => review.listingName.includes(cityMatch));
    scope = cityMatch;
  } else if (regionMatch) {
    pool = pool.filter((review) => getRegionForListing(review.listingName) === regionMatch);
    scope = `${regionMatch} region`;
  }

  if (themeMatch) {
    pool = pool.filter((review) =>
      getThemes(review.reviewText).includes(themeMatch.key) ||
      review.categories.some((category) => category.category === themeMatch.key && category.rating < 8)
    );
  }

  if (wantsComplaints) {
    pool = pool.filter((review) => {
      const sentiment = analyzeSentiment(review.reviewText).label;
      const lowCategory = review.categories.some((category) => category.rating < 8);
      return sentiment === 'negative' || lowCategory;
    });
  } else if (wantsPraise) {
    pool = pool.filter((review) => analyzeSentiment(review.reviewText).label === 'positive' && review.overallRating >= 9);
  }

  const themeLabel = themeMatch ? themeMatch.label.toLowerCase() : 'guest experience';
  const intent = `${cityMatch || regionMatch || 'All Uganda'} · ${themeLabel}${wantsComplaints ? ' · complaints' : wantsPraise ? ' · praise' : ''}`;

  if (pool.length === 0) {
    return {
      question,
      intent,
      matches: [],
      answer: `I could not find reviews about ${themeLabel} in ${scope}. Try asking about Wi-Fi, power backup, water, security, breakfast, staff, or road access in a specific district such as Gulu, Mbale, or Mbarara.`,
    };
  }

  const sorted = [...pool].sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime());
  const average = pool.reduce((sum, review) => sum + review.overallRating, 0) / pool.length;
  const top = sorted[0];
  const quote = top.reviewText.length > 190 ? `${top.reviewText.slice(0, 187)}...` : top.reviewText;

  let lead: string;
  if (wantsComplaints) {
    lead = `Guests mentioned ${themeLabel} issues in ${pool.length} review${pool.length === 1 ? '' : 's'} in ${scope} (average score ${average.toFixed(1)}/10).`;
  } else if (wantsPraise) {
    lead = `Guests praised ${themeLabel} in ${pool.length} review${pool.length === 1 ? '' : 's'} in ${scope} (average score ${average.toFixed(1)}/10).`;
  } else {
    lead = `${themeLabel[0].toUpperCase()}${themeLabel.slice(1)} appears in ${pool.length} review${pool.length === 1 ? '' : 's'} in ${scope}, with an average score of ${average.toFixed(1)}/10.`;
  }

  return {
    question,
    intent,
    matches: sorted.slice(0, 3),
    answer: `${lead} Most recent: "${quote}" — ${top.guestName}, ${top.listingName.split(' — ')[0]}.`,
  };
}

/** Detect properties that need manager attention from scores and review text. */
export function getRiskAlerts(reviews: NormalizedReview[], properties: PropertyPerformance[]): RiskAlert[] {
  const alerts: RiskAlert[] = [];

  for (const property of properties) {
    const [propertyName, city = 'Uganda'] = property.propertyName.split(' — ');
    const propertyReviews = reviews.filter((review) => review.propertyId === property.propertyId);

    for (const [category, rating] of Object.entries(property.categoryRatings)) {
      if (rating < 8.5 && !['location', 'value'].includes(category)) {
        const mention = propertyReviews.find((review) =>
          getThemes(review.reviewText).includes(category) && analyzeSentiment(review.reviewText).label !== 'positive'
        );
        alerts.push({
          propertyName,
          city,
          severity: rating < 7.5 ? 'high' : 'medium',
          issue: `${getThemeLabel(category)} score is ${rating.toFixed(1)}/10`,
          evidence: mention ? `${mention.guestName}: "${mention.reviewText.slice(0, 110)}..."` : `Average from ${propertyReviews.length} reviews.`,
          advice:
            category === 'wifi' ? 'Add a backup router or mesh node and test evening speeds.'
            : category === 'power_backup' ? 'Service the generator and confirm the inverter switchover.'
            : category === 'water_supply' ? 'Add a booster pump or backup tank for peak hours.'
            : category === 'breakfast' ? 'Add two local options and confirm service starts on time.'
            : category === 'road_access' ? 'Send arrival directions and offer pickup at the junction.'
            : 'Brief the team and follow up with the guest.',
        });
      }
    }

    const negative = propertyReviews.filter((review) => analyzeSentiment(review.reviewText).label === 'negative');
    if (negative.length > 0) {
      const first = negative[0];
      alerts.push({
        propertyName,
        city,
        severity: negative.length >= 2 ? 'high' : 'medium',
        issue: `${negative.length} review${negative.length === 1 ? '' : 's'} read negative`,
        evidence: `${first.guestName}: "${first.reviewText.slice(0, 110)}..."`,
        advice: 'Reply with the AI reply writer and log a service ticket this week.',
      });
    }
  }

  const order = { high: 0, medium: 1, low: 2 };
  return alerts.sort((a, b) => order[a.severity] - order[b.severity]).slice(0, 6);
}

export const ASK_SUGGESTIONS = [
  'What do guests say about Wi-Fi in Mbale?',
  'Which properties have power backup problems?',
  'What do guests love about breakfast?',
  'Tell me about complaints in the Western region.',
];
