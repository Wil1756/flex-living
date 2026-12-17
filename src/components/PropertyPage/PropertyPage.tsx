import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MessageSquare, Eye } from 'lucide-react';
import { useReviews } from '../../contexts/ReviewsContext';
import { format } from 'date-fns';
import RatingDisplay from '../common/RatingDisplay';
import './PropertyPage.css';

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

  const categoryEntries = Object.entries(property.categoryRatings);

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
            <p className="property-hero__eyebrow">Public review page</p>
            <h1>{property.propertyName}</h1>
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

        {categoryEntries.length > 0 && (
          <section className="property-categories">
            <h2>Rating breakdown</h2>
            <div className="property-categories__grid">
              {categoryEntries.map(([category, rating]) => (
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
                            {category.category.replace(/_/g, ' ')}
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
