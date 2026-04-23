import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import '../App.css';

function Signup() {
    const [user, setUser] = useState({ name: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/auth/signup', user);
            alert("Account Created Successfully! 🚀");
            navigate('/login');
        } catch (error) {
            alert("Signup Failed! Email might already exist.");
        }
    };

    return (
        <div className="auth-container" style={{ display: 'flex', minHeight: '80vh', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div 
                initial={{ opacity: 0, x: 50 }} 
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="auth-card"
            >
                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '8px', background: 'linear-gradient(to right, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Create Account
                </h2>
                <p style={{ color: '#9ca3af', marginBottom: '30px', fontSize: '0.9rem' }}>
                    Join the MartConnect community today
                </p>
                
                <form onSubmit={handleSubmit}>
                    
<div style={{ textAlign: 'left', fontSize: '0.75rem', color: '#818cf8', fontWeight: '600', marginLeft: '5px' }}>FULL NAME</div>
<input 
    className="auth-input" 
    type="text" 
    name="username"  
    placeholder="Kashif Javed" 
    onChange={handleChange} 
    required 
/>
                    <div style={{ textAlign: 'left', fontSize: '0.75rem', color: '#818cf8', fontWeight: '600', marginLeft: '5px', marginTop: '10px' }}>EMAIL</div>
                    <input className="auth-input" type="email" name="email" placeholder="kashif@example.com" onChange={handleChange} required />
                    
                    <div style={{ textAlign: 'left', fontSize: '0.75rem', color: '#818cf8', fontWeight: '600', marginLeft: '5px', marginTop: '10px' }}>PASSWORD</div>
                    <input className="auth-input" type="password" name="password" placeholder="••••••••" onChange={handleChange} required />
                    
                    <motion.button 
                        whileHover={{ scale: 1.02, filter: "brightness(1.2)" }}
                        whileTap={{ scale: 0.98 }}
                        type="submit" 
                        className="auth-btn"
                        style={{ background: 'linear-gradient(135deg, #818cf8 0%, #c084fc 100%)' }}
                    >
                        Get Started
                    </motion.button>
                </form>

                <p style={{ marginTop: '25px', fontSize: '0.85rem', color: '#9ca3af' }}>
                    Already have an account? <span style={{ color: '#6366f1', cursor: 'pointer', fontWeight: '600' }} onClick={() => navigate('/login')}>Login here</span>
                </p>
            </motion.div>
        </div>
    );
}

export default Signup;