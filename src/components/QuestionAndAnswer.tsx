import React, { useState } from 'react';
import { Topic } from '../types';

interface Props {
  topic: Topic;
  onBack: () => void;
}

const QuestionAndAnswer: React.FC<Props> = ({ topic, onBack }) => {
  const [openId, setOpenId] = useState<number | null>(null);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  const toggle = (id: number) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
      setRevealed((prev) => new Set(prev).add(id));
    }
  };

  const progress = Math.round((revealed.size / topic.questions.length) * 100);

  return (
    <div className="qa-root">
      {/* Header */}
      <div className="qa-header">
        <div className="qa-nav">
          <button className="back-btn" onClick={onBack}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"/>
              <polyline points="12 19 5 12 12 5"/>
            </svg>
            Back to Topics
          </button>
        </div>

        <div className="qa-hero">
          <div className="qa-topic-icon">{topic.icon}</div>
          <div>
            <h1 className="qa-title">{topic.title}</h1>
            <p className="qa-subtitle">{topic.description}</p>
          </div>
        </div>

        <div className="qa-progress-bar-wrap">
          <div className="qa-progress-info">
            <span>{revealed.size} of {topic.questions.length} reviewed</span>
            <span>{progress}%</span>
          </div>
          <div className="qa-progress-track">
            <div className="qa-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {/* Questions */}
      <div className="qa-content">
        {topic.questions.map((q, idx) => {
          const isOpen = openId === q.id;
          const isReviewed = revealed.has(q.id);

          return (
            <div
              key={q.id}
              className={`qa-card ${isOpen ? 'qa-card--open' : ''} ${isReviewed && !isOpen ? 'qa-card--reviewed' : ''}`}
            >
              <button
                className="qa-question-btn"
                onClick={() => toggle(q.id)}
                aria-expanded={isOpen}
              >
                <div className="qa-q-left">
                  <span className="qa-number">Q{idx + 1}</span>
                  <span className="qa-question-text">{q.question}</span>
                </div>
                <div className="qa-q-right">
                  {isReviewed && (
                    <span className="reviewed-badge">✓</span>
                  )}
                  <svg
                    className={`chevron ${isOpen ? 'chevron--up' : ''}`}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </div>
              </button>

              {isOpen && (
                <div className="qa-answer">
                  <div className="qa-answer-label">Answer</div>
                  <pre className="qa-answer-text">{q.answer}</pre>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionAndAnswer;
