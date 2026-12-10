import React from 'react';

const SkeletonBlock = ({ className = '', style }) => (
  <span className={`skeleton-block ${className}`.trim()} style={style} aria-hidden="true" />
);

export const ProductCardSkeleton = () => (
  <div className="product-skeleton" aria-hidden="true">
    <SkeletonBlock className="product-skeleton-image" />
    <SkeletonBlock className="product-skeleton-title" />
    <SkeletonBlock className="product-skeleton-copy" />
    <SkeletonBlock className="product-skeleton-copy short" />
    <SkeletonBlock className="product-skeleton-button" />
  </div>
);

export const ProductGridSkeleton = ({ count = 8 }) => (
  <div className="responsive-product-grid" role="status" aria-label="Loading products">
    {Array.from({ length: count }, (_, index) => (
      <div className="product_cards_container" key={index}>
        <ProductCardSkeleton />
      </div>
    ))}
  </div>
);

export const ProductDetailSkeleton = () => (
  <div className="product-detail-skeleton" role="status" aria-label="Loading product details">
    <SkeletonBlock className="detail-skeleton-image" />
    <div className="detail-skeleton-copy">
      <SkeletonBlock className="product-skeleton-title" />
      <SkeletonBlock className="product-skeleton-copy" />
      <SkeletonBlock className="product-skeleton-copy short" />
      <SkeletonBlock className="product-skeleton-button" />
    </div>
  </div>
);

export const OrderDetailSkeleton = () => (
  <div className="order-detail-skeleton" role="status" aria-label="Loading order details">
    <SkeletonBlock className="order-skeleton-heading" />
    <SkeletonBlock className="order-skeleton-panel" />
    <SkeletonBlock className="order-skeleton-panel" />
  </div>
);

export const OrderListSkeleton = () => (
  <div className="order-list-skeleton" role="status" aria-label="Loading orders">
    {Array.from({ length: 5 }, (_, index) => (
      <SkeletonBlock className="order-skeleton-row" key={index} />
    ))}
  </div>
);

export const BlogGridSkeleton = () => (
  <div className="blog-grid-skeleton" role="status" aria-label="Loading articles">
    {Array.from({ length: 3 }, (_, index) => (
      <div className="blog-skeleton-row" key={index}>
        <div><SkeletonBlock className="product-skeleton-title" /><SkeletonBlock className="product-skeleton-copy" /></div>
        <SkeletonBlock className="blog-skeleton-image" />
      </div>
    ))}
  </div>
);

export const CategorySectionSkeleton = () => (
  <div className="category-section-skeleton" role="status" aria-label="Loading categories">
    {Array.from({ length: 4 }, (_, index) => (
      <SkeletonBlock className="category-skeleton-tile" key={index} />
    ))}
  </div>
);

export const BannerSkeleton = () => (
  <div className="banner-skeleton" role="status" aria-label="Loading featured product">
    <SkeletonBlock className="banner-skeleton-image" />
    <SkeletonBlock className="banner-skeleton-title" />
  </div>
);
