import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../utils/imageHelper'
import LoadingImage from '../components/LoadingImage'
import { useDispatch, useSelector } from 'react-redux';
import {
  Row,
  Col,
  ListGroup,
  Form,
  Button,
  Card,
  Container,
} from 'react-bootstrap';
import Message from '../components/Message';
import { addToCart, removeFromCart } from '../actions/cartActions';

const CartScreen = ({ match, location, history }) => {
  const productId = match.params.id;
  const [cartError, setCartError] = useState('');

  const qtyParam = new URLSearchParams(location.search).get('qty');
  const qty = Math.max(1, Number.parseInt(qtyParam, 10) || 1);

  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  useEffect(() => {
    let active = true;
    if (productId) {
      setCartError('');
      Promise.resolve(dispatch(addToCart(productId, qty))).catch((err) => {
        if (active) {
          setCartError(
            err?.response?.data?.message ||
              err?.message ||
              'Could not update your cart. Please try again.'
          );
        }
      });
    }
    return () => {
      active = false;
    };
  }, [dispatch, productId, qty]);

  const qtyChangeHandler = (id, nextQty) => {
    setCartError('');
    Promise.resolve(dispatch(addToCart(id, Number(nextQty)))).catch((err) => {
      setCartError(
        err?.response?.data?.message ||
          err?.message ||
          'Could not update quantity. Please try again.'
      );
    });
  };

  const removeFromCartHandler = (id) => {
    setCartError('');
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    if (userInfo) {
      history.push('/shipping');
    } else {
      history.push('/login?redirect=/shipping');
    }
  };

  return (
    <Container>
      <Row className="cart-screen-layout">
        <Col xs={12} lg={8}>
          <h1>Shopping Cart</h1>
          {cartError && <Message variant="danger">{cartError}</Message>}
          {cartItems.length === 0 ? (
            <Message>
              Your cart is empty <Link to="/">Go Back</Link>
            </Message>
          ) : (
            <ListGroup variant="flush">
              {cartItems.map((item) => {
                const stockCount = Math.max(0, Number.parseInt(item.countInStock, 10) || 0);
                return (
                <ListGroup.Item key={item.product}>
                  <Row className="cart-item-row">
                    <Col xs={4} sm={3} md={2} className="cart-item-media">
                      <LoadingImage src={getImageUrl(item.image)} alt={item.name} aspectRatio="1 / 1" wrapperClassName="cart-item-image" />
                    </Col>
                    <Col xs={8} sm={9} md={3} className="cart-item-name">
                      <Link to={`/product/${item.product}`}>{item.name}</Link>
                    </Col>
                    <Col xs={6} md={2} className="cart-item-price">&#8377;{item.price}</Col>
                    <Col xs={6} md={2} className="cart-item-qty">
                      {stockCount > 0 ? (
                        <Form.Control
                          as="select"
                          value={Math.min(Math.max(1, Number(item.qty) || 1), stockCount)}
                          onChange={(e) =>
                            qtyChangeHandler(item.product, e.target.value)
                          }
                        >
                          {[...Array(stockCount).keys()].map((x) => (
                            <option key={x + 1} value={x + 1}>
                              {x + 1}
                            </option>
                          ))}
                        </Form.Control>
                      ) : (
                        <span className="text-muted">Out of stock</span>
                      )}
                    </Col>
                    <Col xs={12} md={2} className="cart-item-remove">
                      <Button
                        type="button"
                        variant="light"
                        className="responsive-full-btn cart-remove-btn"
                        onClick={() => removeFromCartHandler(item.product)}
                      >
                        <i className="fas fa-trash"></i>
                      </Button>
                    </Col>
                  </Row>
                </ListGroup.Item>
                );
              })}
            </ListGroup>
          )}
        </Col>
        <Col xs={12} lg={4}>
          <Card className="cart-summary-card">
            <ListGroup variant="flush">
              <ListGroup.Item>
                <h2>
                  Subtotal ({cartItems.reduce((acc, item) => acc + (Number(item.qty) || 0), 0)}
                  ) items
                </h2>
                &#8377;
                {cartItems
                  .reduce((acc, item) => acc + (Number(item.qty) || 0) * (Number(item.price) || 0), 0)
                  .toFixed(2)}
              </ListGroup.Item>
              <ListGroup.Item>
                <Button
                  type="button"
                  className="btn-block responsive-full-btn"
                  disabled={cartItems.length === 0}
                  onClick={checkoutHandler}
                >
                  Proceed To Checkout
                </Button>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CartScreen;
