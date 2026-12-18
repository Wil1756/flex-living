import React, { useEffect, useRef } from 'react';
import { useReviews } from '../../contexts/ReviewsContext';
import DashboardHeader from '../../components/Dashboard/DashboardHeader';
import SpaceShowcase from '../../components/Dashboard/SpaceShowcase';
import GuestIntelligence from '../../components/Dashboard/GuestIntelligence';
import AiCopilot from '../../components/Dashboard/AiCopilot';
import PropertyPerformance from '../../components/Dashboard/PropertyPerformance';
import ReviewFilters from '../../components/Dashboard/ReviewFilters';
import ReviewsList from '../../components/Dashboard/ReviewsList';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { state } = useReviews();
  const { isLoading, error } = state;
  const dashboardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = dashboardRef.current;
    if (!root) return;

    const markAll = () => {
      root.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      markAll();
      const mutation = new MutationObserver(markAll);
      mutation.observe(root, { childList: true, subtree: true });
      return () => mutation.disconnect();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    const scan = () => {
      root.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
        if (!el.hasAttribute('data-reveal-observed')) {
          el.setAttribute('data-reveal-observed', 'true');
          observer.observe(el);
        }
      });
    };

    scan();
    const mutation = new MutationObserver(() => scan());
    mutation.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, [isLoading, error]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="dashboard" ref={dashboardRef}>
      <div className="dashboard__container">
        <DashboardHeader />
        <SpaceShowcase />

        <div className="dashboard__grid">
          {/* Guest intelligence and property performance */}
          <div className="dashboard__section dashboard__section--full dashboard__section--stack">
            <GuestIntelligence />
            <AiCopilot />
            <PropertyPerformance />
          </div>

          {/* Filters and Reviews */}
          <div className="dashboard__section dashboard__section--sidebar">
            <ReviewFilters />
          </div>

          <div className="dashboard__section dashboard__section--main">
            <ReviewsList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
