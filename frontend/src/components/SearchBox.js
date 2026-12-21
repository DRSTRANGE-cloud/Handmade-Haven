import React, { useEffect, useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';

const decodeRouteKeyword = (pathname) => {
  const match = pathname.match(/^\/search\/([^/]+)/);
  if (!match) return '';
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
};

const SearchBox = ({ history, expanded = false, onSearchSubmit }) => {
  const location = useLocation();
  const [keyword, setKeyword] = useState(() => decodeRouteKeyword(location.pathname));

  useEffect(() => {
    setKeyword(decodeRouteKeyword(location.pathname));
  }, [location.pathname]);

  const submitHandler = (e) => {
    e.preventDefault();
    const trimmed = keyword.trim();
    if (trimmed) {
      history.push(`/search/${encodeURIComponent(trimmed)}`);
    } else {
      setKeyword('');
      history.push('/');
    }
    onSearchSubmit?.();
  };

  return (
    <Form
      id="mobile-product-search"
      role="search"
      onSubmit={submitHandler}
      className={`search-box-form${expanded ? ' mobile-search-open' : ''}`}
    >
      <Form.Control
        type="text"
        name="q"
        value={keyword}
        aria-label="Search products"
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search Products..."
        className="search-box-input"
      />
      <Button type="submit" variant="outline-warning" className="search-box-btn">
        Search
      </Button>
    </Form>
  );
};

export default SearchBox;
