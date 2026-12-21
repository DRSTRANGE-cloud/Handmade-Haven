import React, { useEffect } from 'react';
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

  const qtyParam = new URLSearchParams(location.search).get('qty');
  const qty = Math.max(1, Number.parseInt(qtyParam, 10) || 1);

  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  useEffect(() => {
    if (productId) {
      dispatch(addToCart(productId, qty));
    }
  }, [dispatch, productId, qty]);

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    history.push('/login?redirect=shipping');
  };

  return (
    <Container>
      <Row className="cart-screen-layout">
        <Col xs={12} lg={8}>
          <h1>Shopping Cart</h1>
          {cartItems.length === 0 ? (
            <Message>
              Your cart is empty <Link to="/">Go Back</Link>
            </Message>
          ) : (
            <ListGroup variant="flush">
              {cartItems.map((item) => (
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
                      <Form.Control
                        as="select"
                        value={item.qty}
                        onChange={(e) =>
                          dispatch(
                            addToCart(item.product, Number(e.target.value))
                          )
                        }
                      >
                        {[...Array(item.countInStock).keys()].map((x) => (
                          <option key={x + 1} value={x + 1}>
                            {x + 1}
                          </option>
                        ))}
                      </Form.Control>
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
              ))}
            </ListGroup>
          )}
        </Col>
        <Col xs={12} lg={4}>
          <Card className="cart-summary-card">
            <ListGroup variant="flush">
              <ListGroup.Item>
                <h2>
                  Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)}
                  ) items
                </h2>
                &#8377;
                {cartItems
                  .reduce((acc, item) => acc + item.qty * item.price, 0)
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
