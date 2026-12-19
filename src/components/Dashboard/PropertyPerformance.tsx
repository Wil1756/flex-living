import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown, Minus, Calendar, MessageSquare, ArrowUpRight, MapPin } from 'lucide-react';
import { useReviews } from '../../contexts/ReviewsContext';
import { formatDistanceToNow } from 'date-fns';
import RatingDisplay from '../common/RatingDisplay';
import { getRegionForCity, getRegions } from '../../services/ai';

const INFRA_LABELS: Record<string, string> = {
  power_backup: 'Power backup',
  water_supply: 'Water supply',
  wifi: 'Wi-Fi',
  security: 'Security',
  breakfast: 'Breakfast',
  road_access: 'Road access',
};

const PropertyPerformance: React.FC = () => {
  const { state } = useReviews();
  const { propertyPerformance } = state;
  const [regionFilter, setRegionFilter] = useState('All');

  const visibleProperties = propertyPerformance.filter((property) => {
    if (regionFilter === 'All') return true;
    const city = property.propertyName.split(' — ')[1]?.trim() || '';
    return getRegionForCity(city) === regionFilter;
  });

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="trend-icon" aria-hidden="true" />;
      case 'down':
        return <TrendingDown className="trend-icon" aria-hidden="true" />;
      default:
        return <Minus className="trend-icon" aria-hidden="true" />;
    }
  };

  const getTrendLabel = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return 'Trending up';
      case 'down':
        return 'Trending down';
      default:
        return 'Stable';
    }
  };

  return (
    <div className="card" data-reveal>
      <div className="card__header">
        <h2>Property performance</h2>
        <p>Top-rated properties district by district, with rating, review volume, and infrastructure scores.</p>
      </div>

      <div className="card__content">
        <div className="region-filter">
          {['All', ...getRegions()].map((region) => (
            <button
              type="button"
              key={region}
              className={`region-chip ${regionFilter === region ? 'region-chip--active' : ''}`}
              onClick={() => setRegionFilter(region)}
              aria-pressed={regionFilter === region}
            >
              {region === 'All' ? 'All Uganda' : region}
              <span className="region-chip__count">
                {region === 'All'
                  ? propertyPerformance.length
                  : propertyPerformance.filter((property) => {
                      const city = property.propertyName.split(' — ')[1]?.trim() || '';
                      return getRegionForCity(city) === region;
                    }).length}
              </span>
            </button>
          ))}
        </div>
        {propertyPerformance.length === 0 ? (
          <div className="empty-state">
            <MessageSquare className="empty-state__icon" aria-hidden="true" />
            <p>No property performance data available</p>
          </div>
        ) : (
          <div className="property-performance">
            <div className="property-performance__grid">
              {visibleProperties.map((property, index) => {
                const publishRate =
                  property.totalReviews > 0
                    ? Math.round((property.selectedReviews / property.totalReviews) * 100)
                    : 0;

                const [propertyName, city] = property.propertyName.split(' — ');
                const region = city ? getRegionForCity(city) : '';
                const categoryEntries = Object.entries(property.categoryRatings);
                const infraEntries = categoryEntries.filter(([key]) => key in INFRA_LABELS);
                const otherEntries = categoryEntries.filter(([key]) => !(key in INFRA_LABELS));

                return (
                  <article
                    key={property.propertyId}
                    className="property-card"
                    data-reveal
                    style={{ '--reveal-delay': `${Math.min(index, 8) * 50}ms` } as React.CSSProperties}
                  >
                    <div className="property-card__header">
                      <div className="property-card__title">
                        <div>
                          <h3>{propertyName}</h3>
                          {city ? (
                            <span className="property-card__city">
                              <MapPin aria-hidden="true" />
                              {city} · {region} Region, Uganda
                            </span>
                          ) : null}
                          {property.averageRating >= 8.7 && (
                            <span className="top-rated-badge">Top rated</span>
                          )}
                        </div>
                        <div
                          className={`trend-indicator trend-indicator--${property.recentTrend}`}
                          title={getTrendLabel(property.recentTrend)}
                          aria-label={getTrendLabel(property.recentTrend)}
                        >
                          {getTrendIcon(property.recentTrend)}
                        </div>
                      </div>

                      <RatingDisplay rating={property.averageRating} size="sm" showStars={false} />
                    </div>

                    <div className="property-card__metrics">
                      <div className="metric">
                        <div className="metric__value">{property.totalReviews}</div>
                        <div className="metric__label">Reviews</div>
                      </div>

                      <div className="metric">
                        <div className="metric__value">{property.selectedReviews}</div>
                        <div className="metric__label">Published</div>
                      </div>

                      <div className="metric">
                        <div className="metric__value">{publishRate}%</div>
                        <div className="metric__label">Publish rate</div>
                      </div>
                    </div>

                    {infraEntries.length > 0 && (
                      <div className="property-card__infra">
                        <div className="property-card__infra-title">Infrastructure readiness</div>
                        <div className="property-card__categories">
                          {infraEntries.map(([category, rating]) => (
                            <div key={category} className="category-rating">
                              <span className="category-rating__label">
                                {INFRA_LABELS[category]}
                              </span>
                              <span className="category-rating__value">{rating.toFixed(1)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {otherEntries.length > 0 && (
                      <div className="property-card__categories">
                        {otherEntries.slice(0, 3).map(([category, rating]) => (
                          <div key={category} className="category-rating">
                            <span className="category-rating__label">
                              {category.replace(/_/g, ' ')}
                            </span>
                            <span className="category-rating__value">{rating.toFixed(1)}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="property-card__footer">
                      <div className="property-card__last-review">
                        <Calendar className="last-review-icon" aria-hidden="true" />
                        <span>
                          {formatDistanceToNow(property.lastReviewDate, { addSuffix: true })}
                        </span>
                      </div>

                      <Link
                        to={`/property/${property.propertyId}`}
                        className="btn btn--secondary btn--sm"
                      >
                        Public page
                        <ArrowUpRight />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyPerformance;
