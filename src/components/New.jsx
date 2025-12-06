
import React, { useState } from 'react';

function New({ title, mode, desc, img, newsUrl, pub, author, source }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Format date to relative time (e.g., "2 hours ago")
  const formatRelativeTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now - date;
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    } else if (diffInDays < 7) {
      return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  // Truncate text with ellipsis
  const truncateText = (text, maxLength) => {
    if (!text) return '';
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  };

  return (
    <div
      className={`card h-100 news-card ${mode ? 'bg-light' : 'bg-dark text-light'} border-0`}
      style={{
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: 'translateY(0)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        overflow: 'hidden'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.boxShadow = mode 
          ? '0 12px 28px rgba(0, 128, 0, 0.15)' 
          : '0 12px 28px rgba(0, 128, 0, 0.25)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
      }}
    >
      {/* Image Container with Overlay */}
      <div className="position-relative" style={{ height: '200px', overflow: 'hidden' }}>
        {/* Loading Skeleton */}
        {!imageLoaded && !imageError && (
          <div 
            className="position-absolute w-100 h-100 d-flex align-items-center justify-content-center"
            style={{ background: mode ? '#f8f9fa' : '#2d3748' }}
          >
            <div className="spinner-border text-success spinner-border-sm" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}
        
        {/* News Image */}
        <img
          src={imageError ? '/Poster.png' : (img || '/Poster.png')}
          className="card-img-top"
          alt={title || 'News image'}
          style={{ 
            height: '200px', 
            objectFit: 'cover',
            transition: 'opacity 0.3s ease',
            opacity: imageLoaded ? 1 : 0
          }}
          onLoad={() => setImageLoaded(true)}
          onError={() => {
            setImageError(true);
            setImageLoaded(true);
          }}
        />

        {/* Author/Source Badge */}
        <div className="position-absolute top-0 start-0 p-2">
          <span
            className={`badge ${mode ? 'bg-success' : 'bg-light text-dark'} text-truncate fw-semibold shadow-sm`}
            style={{ maxWidth: '150px' }}
            title={author || source || 'Unknown Source'}
          >
            {author || source || 'Unknown Source'}
          </span>
        </div>

        {/* Published Time Badge */}
        <div className="position-absolute bottom-0 end-0 p-2">
          <span
            className={`badge ${mode ? 'bg-dark' : 'bg-light text-dark'} fw-normal shadow-sm`}
          >
            {formatRelativeTime(pub)}
          </span>
        </div>

        {/* Gradient Overlay */}
        <div 
          className="position-absolute bottom-0 w-100"
          style={{
            height: '50%',
            background: `linear-gradient(to top, ${mode ? 'rgba(248,249,250,0.9)' : 'rgba(33,37,41,0.9)'} 0%, transparent 100%)`
          }}
        />
      </div>

      {/* Card Content */}
      <div className="card-body d-flex flex-column p-3">
        {/* Title */}
        <h5 
          className="card-title fw-bold mb-2"
          style={{
            lineHeight: '1.3',
            minHeight: '2.6em',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {truncateText(title, 80)}
        </h5>

        {/* Description */}
        {desc && (
          <p 
            className="card-text flex-grow-1 mb-3"
            style={{
              color: mode ? '#6c757d' : '#adb5bd',
              fontSize: '0.9rem',
              lineHeight: '1.4',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {truncateText(desc, 120)}
          </p>
        )}

        {/* Read More Button */}
        <div className="mt-auto pt-2">
          <a
            href={newsUrl}
            className={`btn btn-sm w-100 d-flex align-items-center justify-content-center ${
              mode ? 'btn-outline-success' : 'btn-success'
            } fw-semibold`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              transition: 'all 0.2s ease',
              padding: '0.5rem 1rem'
            }}
            onMouseEnter={(e) => {
              if (mode) {
                e.target.style.background = '#198754';
                e.target.style.color = 'white';
              } else {
                e.target.style.background = '#157347';
              }
            }}
            onMouseLeave={(e) => {
              if (mode) {
                e.target.style.background = 'transparent';
                e.target.style.color = '#198754';
              } else {
                e.target.style.background = '#198754';
              }
            }}
          >
            Read Full Story
            <i className="bi bi-arrow-up-right ms-2" style={{ fontSize: '0.8rem' }}></i>
          </a>
        </div>
      </div>

      {/* Card Footer for additional info */}
      <div className={`card-footer border-0 pt-0 ${mode ? 'bg-light' : 'bg-dark'}`}>
        <small className={`text-muted d-flex align-items-center justify-content-between`}>
          <span>
            <i className="bi bi-clock me-1"></i>
            {new Date(pub).toLocaleDateString()}
          </span>
          {source && (
            <span className="text-truncate" style={{ maxWidth: '100px' }} title={source}>
              <i className="bi bi-newspaper me-1"></i>
              {truncateText(source, 20)}
            </span>
          )}
        </small>
      </div>
    </div>
  );
}

export default New;