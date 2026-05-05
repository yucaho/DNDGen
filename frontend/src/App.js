import React from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import CharacterList from './pages/CharacterList';
import CharacterDetail from './pages/CharacterDetail';

const App = () => (
  <div style={{ maxWidth: 900, margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
    <h1>D&D Character Generator</h1>
    <nav style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
      <Link to="/">Home</Link>
      <Link to="/register">Register</Link>
      <Link to="/login">Login</Link>
      <Link to="/characters">Characters</Link>
    </nav>

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/characters" element={<CharacterList />} />
      <Route path="/characters/:id" element={<CharacterDetail />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </div>
);

export default App;
