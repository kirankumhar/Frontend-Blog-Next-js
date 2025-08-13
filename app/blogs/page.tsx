'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Blog = {
  id: number;
  title: string;
  content: string;
  image?: string | null;
};

const API_BASE = 'http://localhost:8000';

export default function Blogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/blogs`)
      .then(res => res.json())
      .then((data: Blog[]) => setBlogs(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-semibold mb-6">Latest Blogs</h1>

      {loading && <p className="text-gray-500">Loading blogs…</p>}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map(blog => (
          <article key={blog.id} className="rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow">
            {blog.image ? (
              <img
                src={`${API_BASE}/storage/${blog.image}`}
                alt={blog.title}
                className="h-40 w-full object-cover rounded-t-xl"
              />
            ) : (
              <div className="h-40 w-full rounded-t-xl bg-gray-100 flex items-center justify-center text-gray-400">
                No Image
              </div>
            )}

            <div className="p-4">
              <Link href={`/blogs/${blog.id}`}>
                <h2 className="text-lg font-bold line-clamp-2 text-gray-600">{blog.title}</h2>
              </Link>
              <p className="mt-2 text-sm text-gray-600 line-clamp-3">
                {blog.content}
              </p>

              <button
                className="mt-4 inline-block rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50"
              >
                Read more →
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}