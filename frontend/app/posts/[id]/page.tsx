"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiBase } from "../../../lib/api";

export default function PostPage() {
  const params = useParams();
  const id = params?.id as string;
  const [post, setPost] = useState<any>(null);

  useEffect(()=>{
    if (!id) return;
    (async () => {
      const res = await fetch(`${apiBase}/api/posts/${id}`);
      if (res.ok) setPost(await res.json());
    })();
  }, [id]);

  if (!post) return <div className="card">Loading…</div>;

  return (
    <article className="card">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <div className="mt-2 text-sm text-gray-500">By {post.authorName} • {new Date(post.createdAt).toLocaleString()}</div>
      <p className="mt-4 whitespace-pre-wrap">{post.content}</p>
    </article>
  );
}
