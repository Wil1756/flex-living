import React, { useMemo, useState } from 'react';
import { Sparkles, ArrowRight, AlertTriangle, MessageSquareQuote } from 'lucide-react';
import { useReviews } from '../../contexts/ReviewsContext';
import { ASK_SUGGESTIONS, askGuestData, getRiskAlerts, GuestAnswer } from '../../services/ai';

const AiCopilot: React.FC = () => {
  const { state } = useReviews();
  const { reviews, propertyPerformance } = state;
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState<GuestAnswer | null>(null);

  const alerts = useMemo(
    () => getRiskAlerts(reviews, propertyPerformance),
    [reviews, propertyPerformance]
  );

  if (reviews.length === 0) return null;

  const ask = (value?: string) => {
    const text = (value ?? question).trim();
    if (!text) return;
    setQuestion(text);
    setResult(askGuestData(text, reviews));
  };

  return (
    <section className="ai-copilot card" data-reveal>
      <div className="card__header ai-copilot__header">
        <div>
          <p className="intel__eyebrow">AI guest copilot</p>
          <h2>Ask your guest data. Catch risks early.</h2>
          <p>Natural-language answers from every review, plus alerts that need a manager.</p>
        </div>
        <span className="intel__badge">
          <Sparkles aria-hidden="true" />
          AI
        </span>
      </div>

      <div className="card__content ai-copilot__grid">
        <div className="ai-copilot__ask">
          <div className="ai-copilot__block-title">
            <MessageSquareQuote aria-hidden="true" />
            Ask about your guests
          </div>
          <form
            className="ai-copilot__form"
            onSubmit={(event) => {
              event.preventDefault();
              ask();
            }}
          >
            <input
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="e.g. What do guests say about Wi-Fi in Mbale?"
              aria-label="Ask a question about guest reviews"
            />
            <button type="submit" className="btn btn--primary" disabled={!question.trim()}>
              Ask
              <ArrowRight aria-hidden="true" />
            </button>
          </form>

          <div className="ai-copilot__chips">
            {ASK_SUGGESTIONS.map((suggestion) => (
              <button
                type="button"
                key={suggestion}
                className="ai-chip"
                onClick={() => ask(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>

          {result && (
            <div className="ai-answer" aria-live="polite">
              <div className="ai-answer__intent">{result.intent}</div>
              <p className="ai-answer__text">{result.answer}</p>
              {result.matches.length > 0 && (
                <div className="ai-answer__quotes">
                  {result.matches.map((review) => (
                    <blockquote key={review.id}>
                      <p>{review.reviewText}</p>
                      <footer>
                        {review.guestName} · {review.listingName} · {review.overallRating.toFixed(1)}/10
                      </footer>
                    </blockquote>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="ai-copilot__alerts">
          <div className="ai-copilot__block-title ai-copilot__block-title--warn">
            <AlertTriangle aria-hidden="true" />
            Risk alerts
            <span className="ai-copilot__count">{alerts.length}</span>
          </div>
          {alerts.length === 0 ? (
            <p className="intel__empty">No infrastructure or sentiment risks in the current reviews.</p>
          ) : (
            <div className="alert-list">
              {alerts.map((alert, index) => (
                <div
                  className={`alert-card alert-card--${alert.severity}`}
                  key={`${alert.propertyName}-${index}`}
                  data-reveal
                  style={{ '--reveal-delay': `${Math.min(index, 6) * 55}ms` } as React.CSSProperties}
                >
                  <div className="alert-card__top">
                    <span className={`alert-card__severity alert-card__severity--${alert.severity}`}>
                      {alert.severity}
                    </span>
                    <span className="alert-card__property">
                      {alert.propertyName} · {alert.city}
                    </span>
                  </div>
                  <div className="alert-card__issue">{alert.issue}</div>
                  <p className="alert-card__evidence">{alert.evidence}</p>
                  <p className="alert-card__advice">
                    <strong>Action:</strong> {alert.advice}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AiCopilot;
