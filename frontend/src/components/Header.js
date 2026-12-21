import React, { useEffect, useRef, useState } from 'react';
import { Route, useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LinkContainer } from 'react-router-bootstrap';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import SearchBox from './SearchBox';
import { logout } from '../actions/userActions';
import logo from '../assets/images/logo.png';

const Header = () => {
  const dispatch = useDispatch();
  const history = useHistory();
  const [expanded, setExpanded] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const searchToggleRef = useRef(null);

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const logoutHandler = () => {
    setExpanded(false);
    setSearchOpen(false);
    dispatch(logout(history));
  };

  useEffect(() => {
    if (!expanded && !searchOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setExpanded(false);
        setSearchOpen(false);
        if (searchOpen && !expanded) searchToggleRef.current?.focus();
        else toggleRef.current?.focus();
      }
    };
    const closeOnOutsideClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setExpanded(false);
        setSearchOpen(false);
      }
    };

    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOnOutsideClick);
    };
  }, [expanded, searchOpen]);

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
      if (event.matches) {
        setExpanded(false);
        setSearchOpen(false);
      }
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
        onSelect={() => {
          setExpanded(false);
          setSearchOpen(false);
        }}
        collapseOnSelect
      >
        <Container className="header-shell">
          <LinkContainer to="/">
            <Navbar.Brand>
              <img
                alt="Handmade Haven"
                src={logo}
                width="52"
                height="52"
                className="d-inline-block align-middle header-brand-logo"
              />
              <span className="header-brand-text">Handmade Haven</span>
            </Navbar.Brand>
          </LinkContainer>
          <Route
            render={({ history }) => (
              <>
                <button
                  ref={searchToggleRef}
                  type="button"
                  className="header-search-toggle"
                  aria-label={searchOpen ? 'Close product search' : 'Open product search'}
                  aria-expanded={searchOpen}
                  aria-controls="mobile-product-search"
                  onClick={() => setSearchOpen((value) => !value)}
                >
                  <i className="fas fa-search" aria-hidden="true" />
                </button>
                <SearchBox
                  history={history}
                  expanded={searchOpen}
                  onSearchSubmit={() => setSearchOpen(false)}
                />
              </>
            )}
          />
          <Navbar.Toggle
            ref={toggleRef}
            className="nav-toggle"
            color="white"
            aria-controls="basic-navbar-nav"
            aria-label={expanded ? 'Close navigation menu' : 'Open navigation menu'}
          />
          <Navbar.Collapse className="header-collapse" id="basic-navbar-nav">
            <Nav className="ml-auto header-nav-links">
              <LinkContainer to="/blog">
                <Nav.Link>
                  <i className="fas fa-blog" aria-hidden="true"></i> <span>Blog</span>
                </Nav.Link>
              </LinkContainer>

              <LinkContainer to="/cart">
                <Nav.Link>
                  <i className="fas fa-shopping-cart" aria-hidden="true"></i> <span>Cart</span>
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
                    <i className="fas fa-user" aria-hidden="true"></i> <span>Sign In</span>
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
                <NavDropdown title="Seller" id="sellermenu">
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
