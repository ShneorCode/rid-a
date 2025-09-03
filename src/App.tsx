import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { getCurrentUser, logoutUser } from './api/authService';
import { User } from './types';
import Home from './components/Home';
import Auth from './components/Auth';
import Play from './components/Play';
import Leaderboard from './components/Leaderboard';
import AdminRiddles from './components/AdminRiddles';
import './styles.css';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    setCurrentUser(getCurrentUser());
  }, []);

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
  };

  const handleAuthSuccess = (user: User) => {
    setCurrentUser(user);
  };

  return (
    <Router>
      <header>
        <h1>Riddle Game</h1>
        <nav>
          <Link to="/">main</Link>
          <Link to="/play">play</Link>
          <Link to="/leaderboard">Leaderboard</Link>
          {currentUser?.role === 'admin' && (
            <Link to="/admin">ניהול חידות</Link>
          )}
          {!currentUser ? (
            <Link to="/auth">כניסה / הרשמה</Link>
          ) : (
            <>
              <span>שלום, {currentUser.username} ({currentUser.role})</span>
              <button onClick={handleLogout}>יציאה</button>
            </>
          )}
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth onAuthSuccess={handleAuthSuccess} />} />
          <Route path="/play" element={<Play />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          {currentUser?.role === 'admin' && (
            <Route path="/admin" element={<AdminRiddles />} />
          )}
        </Routes>
      </main>
    </Router>
  );
};

export default App;