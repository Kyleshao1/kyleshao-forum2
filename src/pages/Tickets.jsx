import React, {useEffect, useState} from 'react';
import axios from 'axios';
import { supabase } from '../lib/supabase';

export default function Tickets(){
  const [tickets, setTickets] = useState([]);
  useEffect(()=>{ fetch() },[]);
  async function fetch(){
    const user = supabase.auth.user();
    const url = user ? `${import.meta.env.VITE_BACKEND_URL}/api/tickets?author=${user.id}` : `${import.meta.env.VITE_BACKEND_URL}/api/tickets`;
    const res = await axios.get(url);
    setTickets(res.data.data || []);
  }
  async function create(){
    const user = supabase.auth.user();
    if (!user) return alert('please login');
    const title = prompt('title');
    const body = prompt('body');
    await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/tickets`, { author: user.id, title, body });
    fetch();
  }
  return (<div>
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl">Tickets</h2>
      <button className="px-3 py-1 border rounded" onClick={create}>New Ticket</button>
    </div>
    {tickets.map(t=>(<div key={t.id} className="card"><div className="text-sm text-slate-500">{t.title}</div><div className="mt-2">{t.body}</div><div className="mt-2 text-xs text-slate-400">{t.status}</div></div>))}
  </div>);
}
