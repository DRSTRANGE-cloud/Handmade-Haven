import React, { useState } from 'react';

const FALLBACK_IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><rect width="4" height="3" fill="#f1eee8"/><path d="M.7 2.4 1.6 1.5l.6.6 1-1 1.1 1.3v.4H.7z" fill="#c8c0b5"/><circle cx="1.4" cy=".9" r=".3" fill="#c8c0b5"/></svg>'
)}`;

const LoadingImage = ({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  aspectRatio = '4 / 3',
  loading = 'lazy',
  fetchPriority,
  ...imageProps
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <span
      className={`loading-image-frame ${wrapperClassName}`.trim()}
      style={{ aspectRatio }}
    >
      {!loaded && !failed && <span className="loading-image-placeholder" aria-hidden="true" />}
      <img
        {...imageProps}
        className={`loading-image ${className}`.trim()}
        src={failed ? FALLBACK_IMAGE : src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchpriority={fetchPriority}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!failed) setFailed(true);
          setLoaded(true);
        }}
      />
    </span>
  );
};

export default LoadingImage;
