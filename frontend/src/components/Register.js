import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [form, setForm] = useState({ username: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // This hits your backend port 5000
            await axios.post('http://localhost:5000/api/auth/register', form);
            alert('Registration successful! Now you can login.');
            navigate('/'); // Redirect to login page
        } catch (err) {
            alert('Registration failed. Try a different email.');
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Register Account</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder="Username" 
                    onChange={(e) => setForm({...form, username: e.target.value})} 
                    required 
                /><br/><br/>
                <input 
                    type="email" 
                    placeholder="Email" 
                    onChange={(e) => setForm({...form, email: e.target.value})} 
                    required 
                /><br/><br/>
                <input 
                    type="password" 
                    placeholder="Password" 
                    onChange={(e) => setForm({...form, password: e.target.value})} 
                    required 
                /><br/><br/>
                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Register;