"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { apiBase } from "../lib/api";

type Post = {
  id: string;
  title: string;
  content: string;
  authorName: string;
  createdAt: string;
};

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");

  const limit = 5;

  const fetchPosts = async () => {
    const params = new URLSearchParams({ page: String(page), limit: String(limit), ...(search ? { search } : {}) });
    const res = await fetch(`${apiBase}/api/posts?` + params.toString());
    const data = await res.json();
    setPosts(data.data || []);
    setTotal(data.total || 0);
  };

  useEffect(() => { fetchPosts(); }, [page]);
  useEffect(() => {
    const id = setTimeout(() => { setPage(1); fetchPosts(); }, 300);
    return () => clearTimeout(id);
  }, [search]);

  const pages = Math.ceil(total / limit);

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center gap-3">
          <input className="input" placeholder="Search by title..." value={search} onChange={(e)=>setSearch(e.target.value)} />
          <Link href="/dashboard" className="btn">Create Post</Link>
        </div>
      </div>
      <div className="space-y-4">
        {posts.map(p => (
          <article key={p.id} className="card">
            <Link href={`/posts/${p.id}`} className="text-2xl font-semibold hover:underline">{p.title}</Link>
            <p className="mt-2 text-gray-600 dark:text-gray-300 line-clamp-3">{p.content}</p>
            <div className="mt-3 text-sm text-gray-500">By {p.authorName} • {new Date(p.createdAt).toLocaleString()}</div>
          </article>
        ))}
        {posts.length === 0 && <div className="card">No posts found.</div>}
      </div>
      {pages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button className="btn-secondary" disabled={page<=1} onClick={()=>setPage(p=>p-1)}>Prev</button>
          <span>Page {page} / {pages}</span>
          <button className="btn-secondary" disabled={page>=pages} onClick={()=>setPage(p=>p+1)}>Next</button>
        </div>
      )}
    </div>
  );
}
