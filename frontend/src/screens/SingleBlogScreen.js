import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { createClient } from 'contentful';
import formatDate from '../utils/formatDate';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import Loader from '../components/Loader';
import LoadingImage from '../components/LoadingImage';
import Message from '../components/Message';

const CONTENTFUL_SPACE_ID = 'fypy5qogy93n';
const CONTENTFUL_ACCESS_TOKEN = 'BdRsoOCQ5JVl8mm8Q4jo8Etu8W6_-VU1E6YNOzxNDk0';
const client = createClient({
  space: CONTENTFUL_SPACE_ID,
  accessToken: CONTENTFUL_ACCESS_TOKEN,
});

const SingleBlogScreen = () => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const { slug } = useParams();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const entries = await client.getEntries({
          content_type: 'blog',
          'fields.slug': slug,
        });
        const blogEntry = entries.items[0];
        if (blogEntry) {
          setBlog(blogEntry.fields);
        }
      } catch (requestError) {
        console.error('Error fetching blog:', requestError);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <Message variant="danger">This article could not be loaded. Please try again later.</Message>;
  }

  if (!blog) {
    return <p>Blog not found.</p>;
  }

  return (
    <section>
      <div className="section-header">
        <h1>{blog.title}</h1>
      </div>

      <div className="section section-center single-blog">
        <article className="single-blog-img">
          {blog.image?.fields?.file?.url && (
            <LoadingImage src={blog.image.fields.file.url} alt={blog.title} aspectRatio="16 / 9" />
          )}
        </article>

        <article className="single-blog-header">
          <span className="blog-date">
            <i className="far fa-calendar"></i>{' '}
            {blog.date && formatDate(blog.date)}
          </span>
          <span className="blog-category">{blog.category}</span>
        </article>

        <article className="single-blog-content">
          {blog.content && <div className="long-form-content">{documentToReactComponents(blog.content)}</div>}
        </article>
      </div>
    </section>
  );
};

export default SingleBlogScreen;
