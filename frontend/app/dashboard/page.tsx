"use client";
import { useEffect, useState } from "react";
import { apiBase, authHeaders, getToken, clearToken } from "../../lib/api";

type Post = { id: string; title: string; content: string; createdAt: string; updatedAt: string; };

export default function Dashboard() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);

  const fetchMyPosts = async () => {
    const res = await fetch(`${apiBase}/api/posts?limit=100`);
    const data = await res.json();
    // In-memory backend lacks user filter; show all for demo
    setPosts(data.data || []);
  };

  useEffect(()=>{ fetchMyPosts(); }, []);

  const createPost = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await fetch(`${apiBase}/api/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ title, content })
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error || (data.errors && data.errors[0]?.msg) || "Failed to create");
    setTitle(""); setContent("");
    fetchMyPosts();
  };

  const deletePost = async (id: string) => {
    const res = await fetch(`${apiBase}/api/posts/${id}`, {
      method: "DELETE",
      headers: authHeaders()
    });
    if (res.ok) fetchMyPosts();
  };

  return (
    <div className="space-y-6">
      <div className="card flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <button className="btn-secondary" onClick={()=>{ clearToken(); location.href="/"; }}>Logout</button>
      </div>

      <form onSubmit={createPost} className="card space-y-4">
        <div>
          <label className="label">Title</label>
          <input className="input" value={title} onChange={e=>setTitle(e.target.value)} required />
        </div>
        <div>
          <label className="label">Content</label>
          <textarea className="input min-h-[160px]" value={content} onChange={e=>setContent(e.target.value)} required />
        </div>
        {error && <p className="text-red-600">{error}</p>}
        <button className="btn" type="submit">Publish</button>
      </form>

      <div className="space-y-4">
        {posts.map(p => (
          <div key={p.id} className="card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="text-sm text-gray-500">Created {new Date(p.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex gap-2">
                <button className="btn-secondary" onClick={()=>deletePost(p.id)}>Delete</button>
              </div>
            </div>
            <p className="mt-2">{p.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
