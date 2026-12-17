import React from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw, Moon, Sun, MessageSquare, Eye, Building2, Star } from 'lucide-react';
import { useReviews } from '../../contexts/ReviewsContext';
import { useTheme } from '../../contexts/ThemeContext';

const DashboardHeader: React.FC = () => {
  const { fetchReviews, state } = useReviews();
  const { isDark, toggleTheme } = useTheme();

  const handleRefresh = async () => {
    await fetchReviews();
  };

  const averageRating =
    state.reviews.length > 0
      ? (state.reviews.reduce((sum, r) => sum + r.overallRating, 0) / state.reviews.length).toFixed(1)
      : '0.0';

  const stats = [
    { label: 'Total reviews', value: state.reviews.length, icon: MessageSquare },
    { label: 'Published', value: state.selectedReviews.length, icon: Eye },
    { label: 'Properties', value: state.propertyPerformance.length, icon: Building2 },
    { label: 'Average rating', value: averageRating, icon: Star },
  ];

  return (
    <header className="dashboard-header">
      <div className="dashboard-header__content">
        <div className="dashboard-header__title">
          <Link to="/dashboard" className="dashboard-header__logo-link" aria-label="Flex Living dashboard">
            <img src="/theflexliving_logo.png" alt="Flex Living" className="dashboard-header__logo" />
          </Link>
          <div>
            <p className="dashboard-header__eyebrow">Reviews dashboard</p>
            <h1>Guest reviews</h1>
            <p className="dashboard-header__subtitle">
              Read, filter, and publish reviews across every property.
            </p>
          </div>
        </div>

        <div className="dashboard-header__actions">
          <button
            className="btn btn--secondary"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? <Sun /> : <Moon />}
            {isDark ? 'Light' : 'Dark'}
          </button>

          <button
            className="btn btn--secondary"
            onClick={handleRefresh}
            disabled={state.isLoading}
            title="Refresh reviews"
          >
            <RefreshCw className={state.isLoading ? 'refresh-icon--spinning' : ''} />
            Refresh
          </button>
        </div>
      </div>

      <div className="dashboard-header__stats">
        {stats.map(({ label, value, icon: Icon }) => (
          <div className="stat-card" key={label}>
            <div className="stat-card__top">
              <span className="stat-card__label">{label}</span>
              <Icon className="stat-card__icon" aria-hidden="true" />
            </div>
            <div className="stat-card__value">{value}</div>
          </div>
        ))}
      </div>
    </header>
  );
};

export default DashboardHeader;
