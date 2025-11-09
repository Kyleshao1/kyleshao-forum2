import React, {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { supabase } from '../lib/supabase';

export default function PostView(){
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [replies, setReplies] = useState([]);
  useEffect(()=>{ fetch(); },[]);
  async function fetch(){
    const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/posts`);
    const p = (res.data.data||[]).find(x=>x.id===id);
    setPost(p);
    const { data } = await supabase.from('replies').select('*,profiles:author(id,username)').eq('post_id', id).order('created_at', {ascending:true});
    setReplies(data || []);
  }
  async function reply(){
    const user = supabase.auth.user();
    if (!user) return alert('login first');
    const content = prompt('reply content (markdown)');
    await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/replies`, { author: user.id, post_id: id, content });
    fetch();
  }
  async function react(kind, target_type, target_id){
    const user = supabase.auth.user();
    if (!user) return alert('login first');
    await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/react`, { author: user.id, target_type, target_id, kind });
    fetch();
  }
  if (!post) return <div>loading...</div>;
  return (<div>
    <h2 className="text-2xl font-semibold">{post.title}</h2>
    <div className="text-sm text-slate-500 mb-4">by {post.profiles.username} · {new Date(post.created_at).toLocaleString()}</div>
    <div className="prose max-w-none mb-4">
      <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>{post.content||''}</ReactMarkdown>
    </div>
    <div className="space-x-2 mb-4">
      <button className="px-3 py-1 border rounded" onClick={()=>react('like','post',post.id)}>Like</button>
      <button className="px-3 py-1 border rounded" onClick={()=>react('useful','post',post.id)}>Useful</button>
      <button className="px-3 py-1 border rounded" onClick={reply}>Reply</button>
    </div>
    <hr/>
    <h3 className="mt-4 mb-2 text-lg">Replies</h3>
    {replies.map(r=>(
      <div key={r.id} className="card">
        <div className="text-sm text-slate-500">{r.profiles?.username} · {new Date(r.created_at).toLocaleString()}</div>
        <div className="prose max-w-none mt-2"><ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>{r.content||''}</ReactMarkdown></div>
        <div className="mt-2">
          <button className="px-2 py-1 border rounded mr-2" onClick={()=>react('like','reply',r.id)}>Like</button>
          <button className="px-2 py-1 border rounded" onClick={()=>react('useful','reply',r.id)}>Useful</button>
        </div>
      </div>
    ))}
  </div>);
}
