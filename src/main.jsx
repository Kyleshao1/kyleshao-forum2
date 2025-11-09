import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import PostView from './pages/PostView';
import Profile from './pages/Profile';
import Auth from './pages/Auth';
import Followers from './pages/Followers';
import Tickets from './pages/Tickets';
import './styles.css';

function App(){
  return (
    <BrowserRouter>
      <div className="max-w-4xl mx-auto p-6">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold"><Link to="/">Forum</Link></h1>
          <nav className="space-x-4">
            <Link to="/" className="text-sm">Home</Link>
            <Link to="/tickets" className="text-sm">Tickets</Link>
            <Link to="/auth" className="text-sm">Login/Register</Link>
          </nav>
        </header>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/post/:id" element={<PostView/>}/>
          <Route path="/profile/:id" element={<Profile/>}/>
          <Route path="/auth" element={<Auth/>}/>
          <Route path="/followers/:id/:type" element={<Followers/>}/>
          <Route path="/tickets" element={<Tickets/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App/>);
