import React from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw, Moon, Sun, MessageSquare, Eye, Building2, Star } from 'lucide-react';
import { useReviews } from '../../contexts/ReviewsContext';
import { useTheme } from '../../contexts/ThemeContext';
import Logo from '../common/Logo';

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
    { label: 'Overall score', value: `${averageRating}/10`, icon: Star },
    { label: 'Total reviews', value: state.reviews.length, icon: MessageSquare },
    { label: 'Properties', value: state.propertyPerformance.length, icon: Building2 },
    { label: 'Published', value: state.selectedReviews.length, icon: Eye },
  ];

  return (
    <header className="dashboard-header">
      <div className="dashboard-header__content">
        <div className="dashboard-header__title" data-reveal="fade">
          <Link to="/" className="dashboard-header__logo-link" aria-label="Pearl Living Uganda home">
            <Logo compact variant={isDark ? 'light' : 'dark'} />
          </Link>
          <div>
            <p className="dashboard-header__eyebrow">Pearl Living Uganda · guest intelligence</p>
            <h1>Know your guest. Improve every stay.</h1>
            <p className="dashboard-header__subtitle">
              Reviews, sentiment, and infrastructure signals across your Ugandan properties.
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
        {stats.map(({ label, value, icon: Icon }, index) => (
          <div
            className="stat-card"
            key={label}
            data-reveal
            style={{ '--reveal-delay': `${index * 70}ms` } as React.CSSProperties}
          >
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
