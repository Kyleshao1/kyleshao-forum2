import React from 'react';
import { supabase } from '../lib/supabase';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Auth(){
  const nav = useNavigate();
  async function signup(){
    const email = prompt('email');
    const pw = prompt('password');
    const username = prompt('desired username (unique)');
    if (!email || !pw || !username) return;
    const { data, error } = await supabase.auth.signUp({ email, password: pw });
    if (error) return alert(error.message);
    // create profile through backend
    await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/profile/init`, { id: data.user.id, username, display_name: username });
    alert('signed up. check email to confirm. you will be redirected to profile after login.');
  }
  async function login(){
    const email = prompt('email');
    const pw = prompt('password');
    const { data, error } = await supabase.auth.signInWithPassword({ email, password: pw });
    if (error) return alert(error.message);
    alert('logged in');
    // fetch session user and redirect to profile
    const user = supabase.auth.user();
    if (user) nav('/profile/'+user.id);
  }
  return (<div className="card">
    <h2 className="text-xl mb-2">Auth</h2>
    <div className="space-x-2">
      <button className="px-3 py-1 border rounded" onClick={login}>Login</button>
      <button className="px-3 py-1 border rounded" onClick={signup}>Sign up</button>
    </div>
  </div>);
}
