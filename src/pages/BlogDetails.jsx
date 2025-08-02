import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

const BlogDetails = () => {
  const { id } = useParams()
  const [blog, setBlog] = useState(null)

  useEffect(() => {
    axios.get(`https://assignment12-server-mocha.vercel.app/api/blogs/${id}`)
      .then(res => setBlog(res.data))
      .catch(err => console.error(err))
  }, [id])

  if (!blog) return <div className="p-4">Loading...</div>

  return (
    <div className="max-w-4xl mx-auto p-4">
      <img src={blog.image} alt={blog.title} className="w-full h-64 object-cover rounded-lg" />
      <h1 className="text-4xl font-bold mt-6">{blog.title}</h1>
      <p className="text-gray-500 text-sm mb-6">By {blog.author} | {new Date(blog.createdAt).toLocaleDateString()}</p>
      <div className="prose max-w-none">{blog.content}</div>
    </div>
  )
}

export default BlogDetails
