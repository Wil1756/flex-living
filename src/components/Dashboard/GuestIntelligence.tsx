import React from 'react';
import { Sparkles, ThumbsUp, AlertTriangle, TrendingUp } from 'lucide-react';
import { useReviews } from '../../contexts/ReviewsContext';
import { getRegionForListing, getSentimentBreakdown } from '../../services/ai';

interface Driver {
  key: string;
  label: string;
  keywords: string[];
}

const DRIVERS: Driver[] = [
  { key: 'staff', label: 'Staff service', keywords: ['staff', 'team', 'host', 'welcome', 'friendly', 'helpful'] },
  { key: 'cleanliness', label: 'Cleanliness', keywords: ['clean', 'spotless', 'tidy'] },
  { key: 'power_backup', label: 'Power backup', keywords: ['generator', 'power', 'backup', 'outage'] },
  { key: 'water_supply', label: 'Water supply', keywords: ['water', 'shower', 'hot water'] },
  { key: 'wifi', label: 'Wi-Fi speed', keywords: ['wi-fi', 'wifi', 'internet'] },
  { key: 'security', label: 'Security', keywords: ['security', 'safe', 'gate'] },
  { key: 'breakfast', label: 'Breakfast', keywords: ['breakfast', 'fruit', 'tea'] },
  { key: 'road_access', label: 'Road access', keywords: ['road', 'access', 'parking', 'driver'] },
  { key: 'location', label: 'Location', keywords: ['location', 'central', 'walkable', 'views', 'near'] },
  { key: 'value', label: 'Value for money', keywords: ['value', 'price'] },
];

const GuestIntelligence: React.FC = () => {
  const { state } = useReviews();
  const { reviews, propertyPerformance } = state;

  if (reviews.length === 0) {
    return null;
  }

  const overall = reviews.reduce((sum, review) => sum + review.overallRating, 0) / reviews.length;
  const regions = new Set(reviews.map((review) => getRegionForListing(review.listingName)));
  const sentiment = getSentimentBreakdown(reviews);
  const sentimentTotal = Math.max(reviews.length, 1);
  const positivePct = Math.round((sentiment.positive / sentimentTotal) * 100);
  const neutralPct = Math.round((sentiment.neutral / sentimentTotal) * 100);

  const driverStats = DRIVERS.map((driver) => {
    const matched = reviews.filter((review) => {
      const text = review.reviewText.toLowerCase();
      return driver.keywords.some((keyword) => text.includes(keyword));
    });
    const avg = matched.length
      ? matched.reduce((sum, review) => sum + review.overallRating, 0) / matched.length
      : 0;
    return { ...driver, count: matched.length, avg };
  }).filter((driver) => driver.count > 0);

  const praised = [...driverStats]
    .sort((a, b) => b.count - a.count || b.avg - a.avg)
    .slice(0, 5);

  const needsAttention = [...driverStats]
    .filter((driver) => driver.avg < 8.7)
    .sort((a, b) => a.avg - b.avg)
    .slice(0, 4);

  // Rating trend for the last 6 weeks, ending at the newest review.
  const latest = Math.max(...reviews.map((review) => review.submittedAt.getTime()));
  const weekMs = 7 * 24 * 60 * 60 * 1000;
  const weeks = Array.from({ length: 6 }, (_, index) => {
    const end = latest - (5 - index) * weekMs;
    const start = end - weekMs;
    const inWeek = reviews.filter((review) => {
      const time = review.submittedAt.getTime();
      return time > start && time <= end;
    });
    const avg = inWeek.length
      ? inWeek.reduce((sum, review) => sum + review.overallRating, 0) / inWeek.length
      : 0;
    return {
      label: index === 5 ? 'This wk' : `-${5 - index}w`,
      avg,
      count: inWeek.length,
    };
  });

  const maxPraised = Math.max(...praised.map((driver) => driver.count), 1);
  const maxNeeds = Math.max(...needsAttention.map((driver) => driver.count), 1);

  const summary = [
    `Guests rate the Uganda portfolio ${overall.toFixed(1)}/10 across ${reviews.length} reviews.`,
    praised.length > 0
      ? `${praised.slice(0, 3).map((driver) => driver.label.toLowerCase()).join(', ')} lead the praise.`
      : '',
    needsAttention.length > 0
      ? `${needsAttention.slice(0, 2).map((driver) => driver.label.toLowerCase()).join(' and ')} need attention.`
      : 'No major weak spots stand out.',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className="intel card" data-reveal>
      <div className="card__header intel__header">
        <div>
          <p className="intel__eyebrow">Guest intelligence</p>
          <h2>What guests say across Uganda</h2>
          <p>Sentiment, drivers, and infrastructure signals from every review.</p>
        </div>
        <span className="intel__badge">
          <TrendingUp aria-hidden="true" />
          Live
        </span>
      </div>

      <div className="card__content intel__grid">
        <div className="intel__score">
          <div
            className="score-ring"
            style={{
              background: `conic-gradient(var(--primary-color) 0 ${overall * 10}%, var(--border-color) ${overall * 10}% 100%)`,
            }}
          >
            <span className="score-ring__value">{overall.toFixed(1)}</span>
            <span className="score-ring__max">/10</span>
          </div>
          <div className="intel__score-label">Overall guest score</div>
          <div className="intel__score-meta">
            {reviews.length} reviews · {propertyPerformance.length} properties · {regions.size} regions
          </div>
        </div>

        <div className="intel__trend">
          <div className="intel__block-title">Rating trend · last 6 weeks</div>
          <div className="trend-bars">
            {weeks.map((week) => (
              <div className="trend-bar" key={week.label}>
                <span className="trend-bar__value">
                  {week.count ? week.avg.toFixed(1) : '–'}
                </span>
                <div className="trend-bar__track">
                  <div
                    className="trend-bar__fill"
                    style={{ height: `${week.count ? Math.max(week.avg * 10, 8) : 0}%` }}
                  />
                </div>
                <span className="trend-bar__label">{week.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="intel__drivers">
          <div className="intel__driver-col">
            <div className="intel__block-title">
              <ThumbsUp aria-hidden="true" />
              Most praised
            </div>
            {praised.map((driver) => (
              <div className="driver-row" key={driver.key}>
                <span className="driver-row__label">{driver.label}</span>
                <span className="driver-row__bar">
                  <span style={{ width: `${(driver.count / maxPraised) * 100}%` }} />
                </span>
                <span className="driver-row__count">{driver.count}</span>
              </div>
            ))}
          </div>

          <div className="intel__driver-col">
            <div className="intel__block-title intel__block-title--warn">
              <AlertTriangle aria-hidden="true" />
              Needs attention
            </div>
            {needsAttention.length > 0 ? (
              needsAttention.map((driver) => (
                <div className="driver-row driver-row--warn" key={driver.key}>
                  <span className="driver-row__label">{driver.label}</span>
                  <span className="driver-row__bar">
                    <span style={{ width: `${(driver.count / maxNeeds) * 100}%` }} />
                  </span>
                  <span className="driver-row__count">{driver.count}</span>
                </div>
              ))
            ) : (
              <p className="intel__empty">No weak drivers in the current reviews.</p>
            )}
          </div>
        </div>
      </div>

      <div className="sentiment-strip">
        <span className="sentiment-strip__label">Guest sentiment</span>
        <div className="sentiment-strip__bar" aria-hidden="true">
          <span className="seg seg--pos" style={{ width: `${positivePct}%` }} />
          <span className="seg seg--neu" style={{ width: `${neutralPct}%` }} />
          <span className="seg seg--neg" style={{ width: `${100 - positivePct - neutralPct}%` }} />
        </div>
        <span className="sentiment-strip__meta">
          {sentiment.positive} positive · {sentiment.neutral} neutral · {sentiment.negative} negative
        </span>
      </div>

      <div className="intel__summary">
        <Sparkles aria-hidden="true" />
        <p>
          <strong>AI summary.</strong> {summary}
        </p>
      </div>
    </section>
  );
};

export default GuestIntelligence;
