/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React from 'react';

const NewsItem = ({ title, description, src, url, source, publishedAt }) => {
  // Format the date if it exists
  const formattedDate = publishedAt ? new Date(publishedAt).toLocaleString() : '';

  return (
    <div className="card mb-3" style={{ maxWidth: "100%" }}>
      <div className="row g-0">
        <div className="col-md-4">
          {src ? (
            <img 
              src={src} 
              className="img-fluid rounded-start" 
              alt={title}
              style={{ height: '200px', width: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div className="bg-secondary text-white d-flex align-items-center justify-content-center" 
                 style={{ height: '200px', width: '100%' }}>
              No Image Available
            </div>
          )}
        </div>
        <div className="col-md-8">
          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{description}</p>
            <p className="card-text">
              <small className="text-muted">
                Source: {source || 'Unknown'} 
                {formattedDate && ` | Published: ${formattedDate}`}
              </small>
            </p>
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              Read More
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsItem;