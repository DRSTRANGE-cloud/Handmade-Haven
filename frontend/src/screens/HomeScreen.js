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

const HomeScreen = ({ match }) => {
  const keyword = match.params.keyword;

  const pageNumber = match.params.pageNumber || 1;
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(max-width: 768px)').matches
  );

  const dispatch = useDispatch();

  const productList = useSelector((state) => state.productList);
  const { loading, error, products, page, pages } = productList;

  useEffect(() => {
    dispatch(listProducts(keyword, pageNumber));
  }, [dispatch, keyword, pageNumber]);

  useEffect(() => {
    window.scroll({
      top: 0,
      left: 0,
      behavior: 'auto',
    })
  }, [pageNumber])

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }
    const mediaQuery = window.matchMedia('(max-width: 768px)')
    const updateViewport = (event) => setIsMobile(event.matches)

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', updateViewport)
      return () => mediaQuery.removeEventListener('change', updateViewport)
    }

    mediaQuery.addListener(updateViewport)
    return () => mediaQuery.removeListener(updateViewport)
  }, [])

  return (
    <>
      <Meta />
      {!keyword && !isMobile && (
        <section className="products-slider section">
          <ProductCarousel />
        </section>
      )}
      {keyword && (
        <section className="products-slider section">
          <Container>
            <Link to="/" className="btn btn-light">
              Go Back
            </Link>
          </Container>
        </section>
      )}

      <div className="section popular-products">
        <Container>
          <h1>Popular Products</h1>
          {loading ? (
            <ProductGridSkeleton />
          ) : error ? (
            <Message variant="danger">{error}</Message>
          ) : (
            <>
              {products.length === 0 ? (
                <Message>No products found.</Message>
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
                keyword={keyword ? keyword : ''}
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
