import React, { useEffect } from 'react';
import { getImageUrl } from '../utils/imageHelper'
import LoadingImage from '../components/LoadingImage'
import { Link } from 'react-router-dom';
import {
  Button,
  Row,
  Col,
  ListGroup,
  Card,
  Container,
} from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import Message from '../components/Message';
import Loader from '../components/Loader';
import CheckoutSteps from '../components/CheckoutSteps';
import { createOrder } from '../actions/orderActions';
import { ORDER_CREATE_RESET } from '../constants/orderConstants';
import { USER_DETAILS_RESET } from '../constants/userConstants';

const PlaceOrderScreen = ({ history }) => {
  const dispatch = useDispatch()

  const cart = useSelector((state) => state.cart)

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      history.replace('/shipping')
    } else if (!cart.paymentMethod) {
      history.replace('/payment')
    }
  }, [history, cart.shippingAddress.address, cart.paymentMethod])
  //   Calculate prices
  const addDecimals = (num) => {
    return (Math.round(num * 100) / 100).toFixed(2)
  }

  const itemsPrice = addDecimals(
    cart.cartItems.reduce((acc, item) => acc + Number(item.price) * Number(item.qty), 0)
  )
  const shippingPrice = addDecimals(Number(itemsPrice) > 100 ? 0 : 100)
  const totalPrice = (Number(itemsPrice) + Number(shippingPrice)).toFixed(2)

  const orderCreate = useSelector((state) => state.orderCreate)
  const { order, loading, success, error } = orderCreate

  useEffect(() => {
    if (success) {
      history.replace(`/order/${order._id}`)
      dispatch({ type: USER_DETAILS_RESET })
      dispatch({ type: ORDER_CREATE_RESET })
    }
    // eslint-disable-next-line
  }, [history, success])

  const placeOrderHandler = () => {
    if (loading || cart.cartItems.length === 0) return
    dispatch(
      createOrder({
        orderItems: cart.cartItems,
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice,
        shippingPrice,
        totalPrice,
      })
    )
  }

  return (
    <Container>
      <CheckoutSteps step1 step2 step3 step4 />
      <Row className="place-order-layout">
        <Col xs={12} lg={8}>
          <ListGroup variant="flush">
            <ListGroup.Item>
              <h2>Shipping</h2>
              <p>
                <strong>Address:</strong>
                {cart.shippingAddress.address}, {cart.shippingAddress.city}{' '}
                {cart.shippingAddress.postalCode},{' '}
                {cart.shippingAddress.country}
              </p>
            </ListGroup.Item>

            <ListGroup.Item>
              <h2>Payment Method</h2>
              <strong>Method: </strong>
              {cart.paymentMethod}{' '}
              <Link to="/payment" className="ml-2">
                Change
              </Link>
            </ListGroup.Item>

            <ListGroup.Item>
              <h2>Order Items</h2>
              {cart.cartItems.length === 0 ? (
                <Message>Your cart is empty</Message>
              ) : (
                <ListGroup variant="flush">
                  {cart.cartItems.map((item, index) => (
                    <ListGroup.Item key={index}>
                      <Row className="place-order-item-row">
                        <Col xs={4} sm={3} md={2} lg={1}>
                         <LoadingImage src={getImageUrl(item.image)} alt={item.name} aspectRatio="1 / 1" wrapperClassName="place-order-item-image" />
                        </Col>
                        <Col xs={8} sm={9} md={6}>
                          <Link to={`/product/${item.product}`}>
                            {item.name}
                          </Link>
                        </Col>
                        <Col xs={12} md={4} className="place-order-item-price">
                          {item.qty} x &#8377;{item.price} = &#8377;
                          {item.qty * item.price}
                        </Col>
                      </Row>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </ListGroup.Item>
          </ListGroup>
        </Col>
        <Col xs={12} lg={4}>
          <Card className="cart-summary-card">
            <ListGroup variant="flush">
              <ListGroup.Item>
                <h2>Order Summary</h2>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Items</Col>
                  <Col>&#8377;{itemsPrice}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Shipping</Col>
                  <Col>&#8377;{shippingPrice}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                <Row>
                  <Col>Total</Col>
                  <Col>&#8377;{totalPrice}</Col>
                </Row>
              </ListGroup.Item>
              <ListGroup.Item>
                {error && <Message variant="danger">{error}</Message>}
              </ListGroup.Item>
              <ListGroup.Item>
                {loading && <Loader />}
                <Button
                  type="button"
                  className="btn-block responsive-full-btn"
                  disabled={loading || cart.cartItems.length === 0}
                  onClick={placeOrderHandler}
                >
                  {loading ? 'Placing Order...' : 'Place Order'}
                </Button>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default PlaceOrderScreen
