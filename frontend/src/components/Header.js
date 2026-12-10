import React, { useEffect, useRef, useState } from 'react';
import { Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LinkContainer } from 'react-router-bootstrap';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import SearchBox from './SearchBox';
import { logout } from '../actions/userActions';
import logo from '../assets/images/logo.png';

const Header = () => {
  const dispatch = useDispatch();
  const [expanded, setExpanded] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const logoutHandler = () => {
    dispatch(logout());
  };

  useEffect(() => {
    if (!expanded) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setExpanded(false);
        toggleRef.current?.focus();
      }
    };
    const closeOnOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setExpanded(false);
      }
    };

    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOnOutsideClick);
    };
  }, [expanded]);

  useEffect(() => {
    if (!toggleRef.current) return;
    toggleRef.current.setAttribute('aria-expanded', String(expanded));
    toggleRef.current.setAttribute(
      'aria-label',
      expanded ? 'Close navigation menu' : 'Open navigation menu'
    );
  }, [expanded]);

  useEffect(() => {
    const desktopViewport = window.matchMedia('(min-width: 1200px)');
    const closeForDesktop = (event) => {
      if (event.matches) setExpanded(false);
    };

    if (desktopViewport.addEventListener) {
      desktopViewport.addEventListener('change', closeForDesktop);
      return () => desktopViewport.removeEventListener('change', closeForDesktop);
    }

    desktopViewport.addListener(closeForDesktop);
    return () => desktopViewport.removeListener(closeForDesktop);
  }, []);

  return (
    <header ref={headerRef}>
      <Navbar
        className="nav-bar"
        expand="xl"
        expanded={expanded}
        onToggle={setExpanded}
        onSelect={() => setExpanded(false)}
        collapseOnSelect
      >
        <Container className="header-shell">
          <LinkContainer to="/">
            <Navbar.Brand>
              <img
                alt="Handmade Haven"
                src={logo}
                width="64"
                height="64"
                className="d-inline-block align-middle header-brand-logo"
              />
              <span className="header-brand-text">Handmade Haven</span>
            </Navbar.Brand>
          </LinkContainer>
          <Navbar.Toggle
            ref={toggleRef}
            className="nav-toggle"
            color="white"
            aria-controls="basic-navbar-nav"
            aria-label={expanded ? 'Close navigation menu' : 'Open navigation menu'}
          />
          <Navbar.Collapse className="header-collapse flex-gap" id="basic-navbar-nav">
            <Route render={({ history }) => <SearchBox history={history} />} />
            <Nav className="ml-auto header-nav-links">
              <LinkContainer to="/blog">
                <Nav.Link>
                  <i className="fas fa-blog"></i> Blog
                </Nav.Link>
              </LinkContainer>

              <LinkContainer to="/cart">
                <Nav.Link>
                  <i className="fas fa-shopping-cart"></i> Cart
                </Nav.Link>
              </LinkContainer>
              {userInfo ? (
                <NavDropdown title={userInfo.name} id="username">
                  <LinkContainer to="/profile">
                    <NavDropdown.Item>Profile</NavDropdown.Item>
                  </LinkContainer>
                  <NavDropdown.Item onClick={logoutHandler}>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <LinkContainer to="/login">
                  <Nav.Link>
                    <i className="fas fa-user"></i> Sign In
                  </Nav.Link>
                </LinkContainer>
              )}
              {userInfo && userInfo.isAdmin && (
                <NavDropdown title="Admin" id="adminmenu">
                  <LinkContainer to="/admin/userlist">
                    <NavDropdown.Item>Users</NavDropdown.Item>
                  </LinkContainer>
                  <LinkContainer to="/admin/productlist">
                    <NavDropdown.Item>Products</NavDropdown.Item>
                  </LinkContainer>
                  <LinkContainer to="/admin/orderlist">
                    <NavDropdown.Item>Orders</NavDropdown.Item>
                  </LinkContainer>
                </NavDropdown>
              )}
              {userInfo && userInfo.isAdminSeller && (
                <NavDropdown title="Seller" id="adminmenu">
                  <LinkContainer to="/admin/productlist">
                    <NavDropdown.Item>Products</NavDropdown.Item>
                  </LinkContainer>
                  <LinkContainer to="/admin/orderlist">
                    <NavDropdown.Item>Orders</NavDropdown.Item>
                  </LinkContainer>
                </NavDropdown>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
