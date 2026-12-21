import React, { useEffect, useRef, useState } from 'react';

const FALLBACK_IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><rect width="4" height="3" fill="#f6f1eb"/><path d="M.7 2.4 1.6 1.5l.6.6 1-1 1.1 1.3v.4H.7z" fill="#cbbcae"/><circle cx="1.4" cy=".9" r=".3" fill="#cbbcae"/></svg>'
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
  const imgRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const resolvedSrc = !src || failed ? FALLBACK_IMAGE : src;

  return (
    <span
      className={`loading-image-frame ${wrapperClassName}`.trim()}
      style={{ aspectRatio }}
    >
      {!loaded && !failed && src && (
        <span className="loading-image-placeholder" aria-hidden="true" />
      )}
      <img
        {...imageProps}
        ref={imgRef}
        className={`loading-image${loaded || failed || !src ? ' is-loaded' : ''} ${className}`.trim()}
        src={resolvedSrc}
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
