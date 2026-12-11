import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';

const SearchBox = ({ history, expanded = false, onSearchSubmit }) => {
  const [keyword, setKeyword] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      history.push(`/search/${keyword}`);
    } else {
      history.push('/');
    }
    onSearchSubmit?.();
  };

  return (
    <Form
      id="mobile-product-search"
      role="search"
      onSubmit={submitHandler}
      className={`flex-gap search-box-form${expanded ? ' mobile-search-open' : ''}`}
    >
      <Form.Control
        type="text"
        name="q"
        aria-label="Search products"
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search Products..."
        className="search-box-input"
      ></Form.Control>
      <Button type="submit" variant="outline-warning" className="p-2 search-box-btn">
        Search
      </Button>
    </Form>
  );
};

export default SearchBox;
