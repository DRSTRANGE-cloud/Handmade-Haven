import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Carousel, Container } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Message from "./Message";
import { listTopProducts } from "../actions/productActions";
import { getImageUrl } from '../utils/imageHelper'
import LoadingImage from './LoadingImage';
import { BannerSkeleton } from './Skeletons';

const ProductCarousel = () => {
  const dispatch = useDispatch();

  const productTopRated = useSelector((state) => state.productTopRated);
  const { loading, error, products } = productTopRated;
  const hasProducts = Boolean(products && products.length > 0);

  useEffect(() => {
    if (!hasProducts) {
      dispatch(listTopProducts());
    }
  }, [dispatch, hasProducts]);

  return loading ? (
    <BannerSkeleton />
  ) : error ? (
    <Message variant="danger">{error}</Message>
  ) : (
    <Container>
      <Carousel pause="hover" className="home-slider-bg">
        {products.map((product, index) => (
          <Carousel.Item key={product._id}>
            <Link className="carousel_in" to={`/product/${product._id}`}>
              <h2 className="carousel-product-title">
                {product.name} (&#8377;{product.price})
              </h2>
              <LoadingImage
                src={getImageUrl(product.image)}
                alt={product.name}
                aspectRatio="1 / 1"
                wrapperClassName="carousel-product-image"
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : undefined}
              />
            </Link>
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  );
};

export default ProductCarousel;
