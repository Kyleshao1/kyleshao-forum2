import React, {useEffect, useState} from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Followers(){
  const { id, type } = useParams();
  const [list, setList] = useState([]);
  useEffect(()=>{ fetch() },[]);
  async function fetch(){
    const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/follow/list?id=${id}&type=${type}`);
    setList(res.data.data || []);
  }
  return (<div>
    <h2 className="text-xl mb-3">{type}</h2>
    {list.map((it,i)=>{
      const user = it.follower || it.followee;
      return (<div key={i} className="card"><Link to={'/profile/'+user.id} className="text-indigo-600">{user.username}</Link></div>)
    })}
  </div>);
}
