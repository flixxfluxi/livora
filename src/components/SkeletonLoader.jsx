import React from 'react';
import './SkeletonLoader.css';

const SkeletonLoader = ({ type, count = 1 }) => {
  const skeletons = Array(count).fill(0);

  if (type === 'hero') {
    return <div className="skeleton-hero animate-pulse"></div>;
  }

  if (type === 'summary') {
    return (
      <div className="skeleton-summary-grid">
        {Array(4).fill(0).map((_, i) => (
          <div key={i} className="skeleton-summary-item animate-pulse"></div>
        ))}
      </div>
    );
  }

  if (type === 'property-card') {
    return (
      <>
        {skeletons.map((_, index) => (
          <div key={index} className="skeleton-card animate-pulse">
            <div className="skeleton-image"></div>
            <div className="skeleton-text skeleton-title"></div>
            <div className="skeleton-text skeleton-subtitle"></div>
            <div className="skeleton-text skeleton-details"></div>
          </div>
        ))}
      </>
    );
  }

  return (
    <div className="skeleton-container">
      {skeletons.map((_, index) => (
        <div key={index} className="skeleton-box animate-pulse"></div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
