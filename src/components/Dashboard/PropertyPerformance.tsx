import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown, Minus, Calendar, MessageSquare, ArrowUpRight } from 'lucide-react';
import { useReviews } from '../../contexts/ReviewsContext';
import { formatDistanceToNow } from 'date-fns';
import RatingDisplay from '../common/RatingDisplay';

const PropertyPerformance: React.FC = () => {
  const { state } = useReviews();
  const { propertyPerformance } = state;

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
    <div className="card">
      <div className="card__header">
        <h2>Property performance</h2>
        <p>Monitor rating, volume, and publish rate for each property.</p>
      </div>

      <div className="card__content">
        {propertyPerformance.length === 0 ? (
          <div className="empty-state">
            <MessageSquare className="empty-state__icon" aria-hidden="true" />
            <p>No property performance data available</p>
          </div>
        ) : (
          <div className="property-performance">
            <div className="property-performance__grid">
              {propertyPerformance.map((property) => {
                const publishRate =
                  property.totalReviews > 0
                    ? Math.round((property.selectedReviews / property.totalReviews) * 100)
                    : 0;

                return (
                  <article key={property.propertyId} className="property-card">
                    <div className="property-card__header">
                      <div className="property-card__title">
                        <h3>{property.propertyName}</h3>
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

                    <div className="property-card__categories">
                      {Object.entries(property.categoryRatings)
                        .slice(0, 3)
                        .map(([category, rating]) => (
                          <div key={category} className="category-rating">
                            <span className="category-rating__label">
                              {category.replace(/_/g, ' ')}
                            </span>
                            <span className="category-rating__value">{rating.toFixed(1)}</span>
                          </div>
                        ))}
                    </div>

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
