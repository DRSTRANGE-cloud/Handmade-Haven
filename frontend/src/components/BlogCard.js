import React from 'react';
import { Link } from 'react-router-dom';
import formatDate from '../utils/formatDate';
import ReactMarkdown from 'react-markdown';
import LoadingImage from './LoadingImage';

const BlogCard = ({ blog }) => {
  const { slug, title, image, description, category, date } = blog;

  const finalDescription =
    description.length > 250 ? description.substr(0, 250) + '...' : description;

  return (
    <>
      <Link to={`/blog/${slug}`} className="blog">
        <article className="info">
          <h4 className="blog-title">{title}</h4>
          <div className="blog-description">
            <ReactMarkdown>{finalDescription}</ReactMarkdown>
          </div>
          <div className="blog-footer">
            <small className="blog-category">{category}</small>
            <p className="blog-date">
              <i className="far fa-calendar"></i> {formatDate(date)}
            </p>
          </div>
        </article>

        <LoadingImage src={image.fields.file.url} alt={title} aspectRatio="4 / 3" wrapperClassName="blog-image" />
      </Link>

      <hr />
    </>
  );
};
export default BlogCard;
