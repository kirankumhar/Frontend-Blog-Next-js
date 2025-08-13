'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

type Blog = {
  id: number;
  title: string;
  content: string;
  image?: string | null;
};

const API_BASE = 'http://localhost:8000';

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetch(`${API_BASE}/api/blogs/${id}`)
      .then(res => res.json())
      .then((data: Blog) => setBlog(data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-6 text-gray-500">Loading blog…</p>;
  if (!blog) return <p className="p-6 text-red-500">Blog not found.</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Link href="/blogs" className="text-sm text-blue-600 hover:underline">
        ← Back to blogs
      </Link>

      {blog.image && (
        <img
          src={`${API_BASE}/storage/${blog.image}`}
          alt={blog.title}
          className="mt-4 rounded-lg shadow-sm w-full object-cover"
        />
      )}

      <h1 className="text-3xl font-bold mt-6">{blog.title}</h1>

      <div
        className="mt-4 text-gray-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: blog.content }}
        ></div>
    </div>
  );
}
