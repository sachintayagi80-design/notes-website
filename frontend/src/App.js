import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/pages/Dashboard';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <Router>
      <Routes>
        {/* If logged in, redirect away from login/register to dashboard */}
        <Route 
          path="/" 
          element={!token ? <Login setToken={setToken} /> : <Navigate to="/dashboard" />} 
        />
        
        <Route 
          path="/register" 
          element={!token ? <Register /> : <Navigate to="/dashboard" />} 
        />

        {/* Protected Dashboard Route */}
       <Route 
  path="/dashboard" 
  element={token ? <Dashboard token={token} logout={logout} /> : <Navigate to="/" />} 
/>
      </Routes>
    </Router>
  );
}

export default App;