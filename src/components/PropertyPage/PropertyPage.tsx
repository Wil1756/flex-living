import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MessageSquare, Eye, MapPin, ShieldCheck } from 'lucide-react';
import { useReviews } from '../../contexts/ReviewsContext';
import { format } from 'date-fns';
import RatingDisplay from '../common/RatingDisplay';
import './PropertyPage.css';

const INFRA_LABELS: Record<string, string> = {
  power_backup: 'Power backup',
  water_supply: 'Water supply',
  wifi: 'Wi-Fi',
  security: 'Security',
  breakfast: 'Breakfast',
  road_access: 'Road access',
};

const PropertyPage: React.FC = () => {
  const { propertyId } = useParams<{ propertyId: string }>();
  const { state } = useReviews();

  const property = state.propertyPerformance.find((p) => p.propertyId === propertyId);

  const propertyReviews = state.selectedReviews
    .filter((review) => review.propertyId === propertyId)
    .sort((a, b) => b.submittedAt.getTime() - a.submittedAt.getTime());

  if (!property) {
    return (
      <div className="property-page">
        <div className="property-page__container">
          <div className="property-page__header">
            <Link to="/dashboard" className="btn btn--secondary">
              <ArrowLeft />
              Back to dashboard
            </Link>
          </div>
          <div className="empty-state">
            <h2>Property not found</h2>
            <p>The requested property could not be found.</p>
          </div>
        </div>
      </div>
    );
  }

  const [propertyName, city] = property.propertyName.split(' — ');
  const categoryEntries = Object.entries(property.categoryRatings);
  const infraEntries = categoryEntries.filter(([key]) => key in INFRA_LABELS);
  const otherEntries = categoryEntries.filter(([key]) => !(key in INFRA_LABELS));

  return (
    <div className="property-page">
      <div className="property-page__container">
        <div className="property-page__header">
          <Link to="/dashboard" className="btn btn--secondary">
            <ArrowLeft />
            Back to dashboard
          </Link>
        </div>

        <section className="property-hero">
          <div className="property-hero__info">
            <p className="property-hero__eyebrow">Guest review page · Uganda</p>
            <h1>{propertyName}</h1>
            {city ? (
              <p className="property-hero__city">
                <MapPin aria-hidden="true" />
                {city}, Uganda
              </p>
            ) : null}
            <div className="property-hero__rating">
              <RatingDisplay rating={property.averageRating} size="lg" showStars={true} />
              <span className="rating-count">
                Based on {property.totalReviews} guest{property.totalReviews === 1 ? '' : 's'}
              </span>
            </div>
          </div>

          <div className="property-hero__stats">
            <div className="stat">
              <div className="stat__value">{property.totalReviews}</div>
              <div className="stat__label">Total reviews</div>
            </div>
            <div className="stat">
              <div className="stat__value">{propertyReviews.length}</div>
              <div className="stat__label">Published</div>
            </div>
            <div className="stat">
              <div className="stat__value">{property.averageRating.toFixed(1)}</div>
              <div className="stat__label">Average rating</div>
            </div>
          </div>
        </section>

        {infraEntries.length > 0 && (
          <section className="property-categories">
            <div className="property-section-head">
              <div>
                <h2>Infrastructure readiness</h2>
                <p>What guests report about power, water, internet, and safety.</p>
              </div>
              <ShieldCheck className="property-section-icon" aria-hidden="true" />
            </div>
            <div className="property-categories__grid">
              {infraEntries.map(([category, rating]) => (
                <div key={category} className="infra-score">
                  <div className="infra-score__head">
                    <span className="category-name">{INFRA_LABELS[category]}</span>
                    <span className="category-score-value">{rating.toFixed(1)}</span>
                  </div>
                  <div className="infra-score__track">
                    <div
                      className="infra-score__fill"
                      style={{ width: `${Math.min(100, rating * 10)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {otherEntries.length > 0 && (
          <section className="property-categories">
            <h2>Rating breakdown</h2>
            <div className="property-categories__grid">
              {otherEntries.map(([category, rating]) => (
                <div key={category} className="category-score">
                  <span className="category-name">{category.replace(/_/g, ' ')}</span>
                  <span className="category-score-value">{rating.toFixed(1)}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="property-reviews">
          <div className="property-reviews__header">
            <h2>Guest reviews</h2>
            <p>Reviews selected by the property team for public display.</p>
          </div>

          {propertyReviews.length === 0 ? (
            <div className="empty-state">
              <MessageSquare className="empty-state__icon" aria-hidden="true" />
              <h3>No published reviews yet</h3>
              <p>Publish reviews from the dashboard to show them here.</p>
            </div>
          ) : (
            <div className="reviews-display">
              {propertyReviews.map((review) => (
                <article key={review.id} className="review-display-card">
                  <div className="review-display-card__header">
                    <div className="review-display-card__rating">
                      <RatingDisplay rating={review.overallRating} size="md" showStars={true} />
                    </div>

                    <div className="review-display-card__meta">
                      <span className="guest-name">{review.guestName}</span>
                      <div className="review-date">
                        <Calendar className="date-icon" aria-hidden="true" />
                        <span>{format(review.submittedAt, 'MMMM yyyy')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="review-display-card__content">
                    <p>{review.reviewText}</p>
                  </div>

                  {review.categories.length > 0 && (
                    <div className="review-display-card__categories">
                      {review.categories.map((category, index) => (
                        <div key={index} className="category-score">
                          <span className="category-name">
                            {INFRA_LABELS[category.category] || category.category.replace(/_/g, ' ')}
                          </span>
                          <span className="category-score-value">{category.rating}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        <div className="property-page__footer">
          <Link to="/dashboard" className="btn btn--primary">
            <Eye />
            Manage published reviews
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyPage;
