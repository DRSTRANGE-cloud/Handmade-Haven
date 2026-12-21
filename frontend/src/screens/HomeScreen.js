import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Container } from 'react-bootstrap';
import Product from '../components/Product';
import Message from '../components/Message';
import { ProductGridSkeleton } from '../components/Skeletons';
import Paginate from '../components/Paginate';
import ProductCarousel from '../components/ProductCarousel';
import Meta from '../components/Meta';
import { listProducts } from '../actions/productActions';
import Services from '../components/Services';
import About from '../components/About';
import Contact from '../components/Contact';

const safeDecodeKeyword = (value) => {
  if (!value) return '';
  try {
    return decodeURIComponent(value).trim();
  } catch {
    return String(value).trim();
  }
};

const HomeScreen = ({ match }) => {
  const keyword = safeDecodeKeyword(match.params.keyword);

  const pageNumber = match.params.pageNumber || 1;
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(max-width: 768px)').matches
  );

  const dispatch = useDispatch();

  const productList = useSelector((state) => state.productList);
  const { loading, error, products = [], page, pages } = productList;

  useEffect(() => {
    dispatch(listProducts(keyword, pageNumber));
  }, [dispatch, keyword, pageNumber]);

  useEffect(() => {
    window.scroll({
      top: 0,
      left: 0,
      behavior: 'auto',
    });
  }, [keyword, pageNumber]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const updateViewport = (event) => setIsMobile(event.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', updateViewport);
      return () => mediaQuery.removeEventListener('change', updateViewport);
    }

    mediaQuery.addListener(updateViewport);
    return () => mediaQuery.removeListener(updateViewport);
  }, []);

  return (
    <>
      <Meta />
      {!keyword && !isMobile && (
        <section className="products-slider section">
          <ProductCarousel />
        </section>
      )}
      {keyword && (
        <section className="search-toolbar">
          <Container>
            <div className="search-toolbar-inner">
              <Link to="/" className="btn btn-light">
                &larr; Go Back
              </Link>
              {!loading && !error && (
                <span className="search-result-count">
                  {products.length} {products.length === 1 ? 'product' : 'products'} shown
                </span>
              )}
            </div>
          </Container>
        </section>
      )}

      <div className={`section popular-products${keyword ? ' search-results-section' : ''}`}>
        <Container>
          <h1>{keyword ? `Search Results for "${keyword}"` : 'Popular Products'}</h1>
          {loading ? (
            <ProductGridSkeleton />
          ) : error ? (
            <Message variant="danger">{error}</Message>
          ) : (
            <>
              {products.length === 0 ? (
                <Message>
                  {keyword ? (
                    <>
                      No products found for <strong>&ldquo;{keyword}&rdquo;</strong>.{' '}
                      <Link to="/" className="alert-link">
                        View all products
                      </Link>
                    </>
                  ) : (
                    'No products found.'
                  )}
                </Message>
              ) : (
                <div className="responsive-product-grid">
                  {products.map((product) => (
                    <div className="product_cards_container" key={product._id}>
                      <Product product={product} />
                    </div>
                  ))}
                </div>
              )}
              <Paginate
                pages={pages}
                page={page}
                keyword={keyword}
              />
            </>
          )}
        </Container>
      </div>

      <Services />
      <About />
      <Contact />
    </>
  );
};

export default HomeScreen;
