import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ setToken }) => {
  const [form, setForm] = useState({ username: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
    } catch (err) { alert("Login failed. Check credentials."); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input placeholder="Username" onChange={e => setForm({...form, username: e.target.value})} required /><br/>
      <input type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})} required /><br/>
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;