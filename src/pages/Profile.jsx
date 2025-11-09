import React, {useEffect, useState} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { supabase } from '../lib/supabase';
import Badge from '../components/Badge';

export default function Profile(){
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [following, setFollowing] = useState(false);
  const nav = useNavigate();
  useEffect(()=>{ fetch() },[]);
  async function fetch(){
    const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/profile/${id}`);
    setProfile(res.data.data);
    // check following state if logged in
    const user = supabase.auth.user();
    if (user) {
      const q = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/follow/list?id=${user.id}&type=following`);
    }
  }
  async function toggleFollow(){
    const user = supabase.auth.user();
    if (!user) return alert('请先登录');
    const action = following ? 'unfollow' : 'follow';
    await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/follow`, { follower: user.id, followee: id, action });
    setFollowing(!following);
  }
  if (!profile) return <div>loading...</div>;
  return (<div>
    <div className="flex items-center space-x-4 mb-4">
      <div className="w-14 h-14 rounded-full bg-slate-200 flex items-center justify-center text-xl">{profile.username?.[0]?.toUpperCase()}</div>
      <div>
        <div className="flex items-center space-x-2"><h2 className="text-xl font-semibold">{profile.username}</h2> <Badge vitality={profile.vitality} is_admin={profile.is_admin}/></div>
        <div className="text-sm text-slate-500">{profile.signature}</div>
        <div className="mt-2 text-sm">活力值: {profile.vitality===null?'∞':profile.vitality}</div>
      </div>
    </div>
    <div className="mb-4"><strong>个人简介</strong><p className="mt-1">{profile.bio}</p></div>
    <div className="space-x-2">
      <button className="px-3 py-1 border rounded" onClick={toggleFollow}>{following? 'Unfollow':'Follow'}</button>
      <button className="px-3 py-1 border rounded" onClick={()=>nav('/followers/'+id+'/followers')}>Followers</button>
      <button className="px-3 py-1 border rounded" onClick={()=>nav('/followers/'+id+'/following')}>Following</button>
    </div>
  </div>);
}
