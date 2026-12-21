import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot'

const HomeScreen = lazy(() => import('./screens/HomeScreen'));
const ProductScreen = lazy(() => import('./screens/ProductScreen'));
const CartScreen = lazy(() => import('./screens/CartScreen'));
const LoginScreen = lazy(() => import('./screens/LoginScreen'));
const RegisterScreen = lazy(() => import('./screens/RegisterScreen'));
const ProfileScreen = lazy(() => import('./screens/ProfileScreen'));
const ShippingScreen = lazy(() => import('./screens/ShippingScreen'));
const PaymentScreen = lazy(() => import('./screens/PaymentScreen'));
const PlaceOrderScreen = lazy(() => import('./screens/PlaceOrderScreen'));
const OrderScreen = lazy(() => import('./screens/OrderScreen'));
const UserListScreen = lazy(() => import('./screens/UserListScreen'));
const UserEditScreen = lazy(() => import('./screens/UserEditScreen'));
const ProductListScreen = lazy(() => import('./screens/ProductListScreen'));
const ProductEditScreen = lazy(() => import('./screens/ProductEditScreen'));
const OrderListScreen = lazy(() => import('./screens/OrderListScreen'));
const BlogScreen = lazy(() => import('./screens/BlogScreen'));
const SingleBlogScreen = lazy(() => import('./screens/SingleBlogScreen'));
const App = () => {
  return (
    <Router>
      <Header />
      <main className="py-3">
        <Suspense fallback={<div className="route-skeleton" role="status" aria-label="Loading page"><span className="skeleton-block" /><span className="skeleton-block" /><span className="skeleton-block" /></div>}>
        <Switch>
        <Route path="/order/:id" component={OrderScreen} exact />
        <Route path="/shipping" component={ShippingScreen} exact />
        <Route path="/payment" component={PaymentScreen} exact />
        <Route path="/placeorder" component={PlaceOrderScreen} exact />
        <Route path="/login" component={LoginScreen} exact />
        <Route path="/register" component={RegisterScreen} exact />
        <Route path="/profile" component={ProfileScreen} exact />
        <Route path="/blog" exact component={BlogScreen} />
        <Route path="/blog/:slug" exact component={SingleBlogScreen} />
        <Route path="/product/:id" component={ProductScreen} exact />
        <Route path="/cart/:id?" component={CartScreen} exact />
        <Route path="/admin/userlist" component={UserListScreen} exact />
        <Route path="/admin/user/:id/edit" component={UserEditScreen} exact />
        <Route path="/admin/productlist" component={ProductListScreen} exact />
        <Route
          path="/admin/productlist/:pageNumber"
          component={ProductListScreen}
          exact
        />
        <Route path="/admin/product/:id/edit" component={ProductEditScreen} exact />
        <Route path="/admin/orderlist" component={OrderListScreen} exact />
        <Route path="/search/:keyword" component={HomeScreen} exact />
        <Route path="/page/:pageNumber" component={HomeScreen} exact />
        <Route
          path="/search/:keyword/page/:pageNumber"
          component={HomeScreen}
          exact
        />
        <Route path="/" component={HomeScreen} exact />
        <Redirect to="/" />
        </Switch>
        </Suspense>
      </main>
      <Chatbot />
      <Footer />
    </Router>
  );
};

export default App;
