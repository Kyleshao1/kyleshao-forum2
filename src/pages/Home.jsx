import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Home(){
  const [posts, setPosts] = useState([]);
  useEffect(()=>{ fetchPosts() },[]);
  async function fetchPosts(){
    const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/posts`);
    setPosts(res.data.data || []);
  }
  async function createDemo(){
    const user = supabase.auth.user();
    if (!user) return alert('请先登录');
    const title = prompt('Title');
    const content = prompt('Content (markdown ok)');
    if (!title) return;
    await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/posts`, { author: user.id, title, content });
    fetchPosts();
  }

  return (<div>
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-semibold">Latest posts</h2>
      <div>
        <button className="px-3 py-1 border rounded" onClick={createDemo}>New Post</button>
      </div>
    </div>
    {posts.map(p=>(
      <div key={p.id} className="card">
        <Link to={`/post/${p.id}`} className="text-lg font-medium">{p.title}</Link>
        <div className="text-sm text-slate-500">by <Link to={`/profile/${p.profiles.id}`} className="text-indigo-600">{p.profiles.username}</Link> · {new Date(p.created_at).toLocaleString()}</div>
        <p className="mt-2 text-sm text-slate-700 line-clamp-3">{p.content}</p>
      </div>
    ))}
  </div>);
}
