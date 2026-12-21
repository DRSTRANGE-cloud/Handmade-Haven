import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getImageUrl } from '../utils/imageHelper'
import {
  Row,
  Col,
  ListGroup,
  Card,
  Button,
  Form,
  Container,
} from 'react-bootstrap'
import Rating from '../components/Rating'
import Message from '../components/Message'
import Loader from '../components/Loader'
import Meta from '../components/Meta'
import {
  listProductDetails,
  createProductReview,
} from '../actions/productActions'
import { PRODUCT_CREATE_REVIEW_RESET } from '../constants/productConstants'
import LoadingImage from '../components/LoadingImage'
import { ProductDetailSkeleton, ProductGridSkeleton } from '../components/Skeletons'
import Product from '../components/Product'

const ProductScreen = ({ history, match }) => {
  const [qty, setQty] = useState(1)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')

  const dispatch = useDispatch()

  const productDetails = useSelector((state) => state.productDetails)
  const { loading, error, product } = productDetails
  const [relatedProducts, setRelatedProducts] = useState([])
  const [relatedLoading, setRelatedLoading] = useState(false)
  const [relatedError, setRelatedError] = useState(false)

  const userLogin = useSelector((state) => state.userLogin)
  const { userInfo } = userLogin

  useEffect(() => {
    let active = true
    if (!product?._id || product._id !== match.params.id) return undefined

    setRelatedLoading(true)
    setRelatedError(false)
    axios.get(`/api/products/${product._id}/related`)
      .then(({ data }) => {
        if (active) setRelatedProducts(Array.isArray(data) ? data : [])
      })
      .catch(() => {
        if (active) setRelatedError(true)
      })
      .finally(() => {
        if (active) setRelatedLoading(false)
      })

    return () => { active = false }
  }, [product?._id, match.params.id])

  const productReviewCreate = useSelector((state) => state.productReviewCreate)
  const {
    success: successProductReview,
    loading: loadingProductReview,
    error: errorProductReview,
  } = productReviewCreate

  useEffect(() => {
    window.scroll({
      top: 0,
      left: 0,
    })
  }, [match.params.id])

  useEffect(() => {
    if (successProductReview) {
      setRating(0)
      setComment('')
    }
    if (!product._id || product._id !== match.params.id) {
      dispatch(listProductDetails(match.params.id))
      dispatch({ type: PRODUCT_CREATE_REVIEW_RESET })
    }
  }, [dispatch, match.params.id, product._id, successProductReview])

  const addToCartHandler = () => {
    history.push(`/cart/${match.params.id}?qty=${qty}`)
  }

  const submitHandler = (e) => {
    e.preventDefault()
    dispatch(
      createProductReview(match.params.id, {
        rating,
        comment,
      })
    )
  }

  return (
    <Container>
      <Link className="btn btn-light my-3" to="/">
        Go Back
      </Link>
      {loading ? (
        <ProductDetailSkeleton />
      ) : error ? (
        <Message variant="danger">{error}</Message>
      ) : (
        <>
          <Meta title={product.name} />
          <Row className="product-screen-layout">
            <Col className="center product-media-col" xs={12} lg={6}>
              <LoadingImage
                className="product-screen-image"
                wrapperClassName="product-screen-image-frame"
                src={getImageUrl(product.image)}
                alt={product.name}
                aspectRatio="1 / 1"
                loading="eager"
                fetchPriority="high"
              />
            </Col>
            <Col xs={12} md={7} lg={3} className="product-details-col">
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <h3>{product.name}</h3>
                </ListGroup.Item>
                <ListGroup.Item>
                  <Rating
                    value={product.rating}
                    text={`${product.numReviews} reviews`}
                  />
                </ListGroup.Item>
                <ListGroup.Item>Price: &#8377;{product.price}</ListGroup.Item>
                <ListGroup.Item>
                  <span>Description: </span>
                  <p className="text-justified">{product.description}</p>
                </ListGroup.Item>
                <ListGroup.Item>
                  <span className="bold">Brand:</span> {product.brand}
                </ListGroup.Item>
              </ListGroup>
            </Col>
            <Col xs={12} md={5} lg={3} className="product-buy-col">
              <Card className="product-purchase-card">
                <ListGroup variant="flush">
                  <ListGroup.Item>
                    <Row>
                      <Col className="left-center">Price:</Col>
                      <Col className="left-center">
                        <strong>&#8377;{product.price}</strong>
                      </Col>
                    </Row>
                  </ListGroup.Item>

                  <ListGroup.Item>
                    <Row>
                      <Col className="left-center">Availability:</Col>
                      <Col className="left-center">
                        {product.countInStock >= 5 ? (
                          'In Stock'
                        ) : product.countInStock > 0 ? (
                          <span className="warning pad-5 ">{`Only ${product.countInStock} left!`}</span>
                        ) : (
                          <span className="dull pad-5 ">Out Of Stock</span>
                        )}
                      </Col>
                    </Row>
                  </ListGroup.Item>

                  {product.countInStock > 0 && (
                    <ListGroup.Item>
                      <Row>
                        <Col className="left-center">Qty</Col>
                        <Col className="left-center">
                          <Form.Control
                            as="select"
                            value={qty}
                            onChange={(e) => setQty(e.target.value)}
                          >
                            {[...Array(product.countInStock).keys()].map(
                              (x) => (
                                <option key={x + 1} value={x + 1}>
                                  {x + 1}
                                </option>
                              )
                            )}
                          </Form.Control>
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  )}

                  <ListGroup.Item>
                      <Button
                        onClick={addToCartHandler}
                        className="btn-block responsive-full-btn"
                        type="button"
                        disabled={product.countInStock === 0}
                      >
                      Add To Cart
                    </Button>
                  </ListGroup.Item>
                </ListGroup>
              </Card>
            </Col>
          </Row>
          <Row>
            <Col xs={12} lg={8}>
              <h2>Reviews</h2>
              {(product.reviews || []).length === 0 && <Message>No Reviews</Message>}
              <ListGroup variant="flush">
                {(product.reviews || []).map((review) => (
                  <ListGroup.Item key={review._id}>
                    <strong>{review.name}</strong>
                    <Rating value={review.rating} />
                    <p>{review.createdAt.substring(0, 10)}</p>
                    <p className="text-justified">{review.comment}</p>
                  </ListGroup.Item>
                ))}
                <ListGroup.Item>
                  <h2>Write a Customer Review</h2>
                  {successProductReview && (
                    <Message variant="success">
                      Review submitted successfully
                    </Message>
                  )}
                  {loadingProductReview && <Loader />}
                  {errorProductReview && (
                    <Message variant="danger">{errorProductReview}</Message>
                  )}
                  {userInfo ? (
                    <Form onSubmit={submitHandler}>
                      <Form.Group controlId="rating">
                        <Form.Label>Rating</Form.Label>
                        <Form.Control
                          as="select"
                          value={rating}
                          onChange={(e) => setRating(e.target.value)}
                        >
                          <option value="">Select...</option>
                          <option value="1">1 - Poor</option>
                          <option value="2">2 - Fair</option>
                          <option value="3">3 - Good</option>
                          <option value="4">4 - Very Good</option>
                          <option value="5">5 - Excellent</option>
                        </Form.Control>
                      </Form.Group>
                      <Form.Group controlId="comment">
                        <Form.Label>Comment</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={3}
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                        ></Form.Control>
                      </Form.Group>
                      <Button
                        disabled={loadingProductReview}
                        type="submit"
                        variant="primary"
                      >
                        Submit
                      </Button>
                    </Form>
                  ) : (
                    <Message>
                      Please <Link to="/login">sign in</Link> to write a review{' '}
                    </Message>
                  )}
                </ListGroup.Item>
              </ListGroup>
            </Col>
          </Row>
          <section className="similar-products-section" aria-labelledby="similar-products-heading">
            <h2 id="similar-products-heading">Similar Products</h2>
            {relatedLoading ? (
              <ProductGridSkeleton count={4} />
            ) : relatedError ? null : relatedProducts.length > 0 ? (
              <div className="responsive-product-grid">
                {relatedProducts.map((relatedProduct) => (
                  <div className="product_cards_container" key={relatedProduct._id}>
                    <Product product={relatedProduct} />
                  </div>
                ))}
              </div>
            ) : null}
          </section>
        </>
      )}
    </Container>
  )
}

export default ProductScreen
