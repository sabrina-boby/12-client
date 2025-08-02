import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://assignment12-server-mocha.vercel.app/api/blogs")
      .then((res) => {
        if (Array.isArray(res.data)) {
          setBlogs(res.data);
        } else {
          console.error("Expected array but got:", res.data);
          setBlogs([]); // fallback
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch blogs:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="p-4">Loading blogs...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Latest Blogs</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {Array.isArray(blogs) && blogs.length > 0 ? (
          blogs.map((blog) => (
            <div key={blog._id} className="border rounded-xl p-4 shadow-md bg-white">
              <img
                src={blog.image}
                alt={blog.title}
                className="h-48 w-full object-cover rounded"
              />
              <h2 className="text-xl font-semibold mt-3">{blog.title}</h2>
              <p className="text-gray-500 text-sm mb-2">By {blog.author}</p>
              <Link
                to={`/blogs/${blog._id}`}
                className="text-blue-600 font-medium hover:underline"
              >
                Read More
              </Link>
            </div>
          ))
        ) : (
          <p>No blogs available.</p>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
