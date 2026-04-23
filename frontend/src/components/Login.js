import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom'; 
import { motion } from 'framer-motion';
import toast from 'react-hot-toast'; 
import '../App.css'; 

function Login() {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:8080/api/auth/login', credentials);
            
            localStorage.setItem('user', JSON.stringify(res.data)); 

            toast.success('Welcome back, ' + (res.data.username || 'User') + '!', {
                duration: 4000,
                position: 'top-center',
                style: {
                    padding: '16px',
                    color: '#fff',
                    background: 'rgba(17, 24, 39, 0.8)', 
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    border: '1px solid rgba(99, 102, 241, 0.5)', 
                    fontSize: '1rem',
                    fontWeight: '600',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2)',
                },
                icon: (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1.2, rotate: 360 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    >
                        <div style={{
                            background: '#6366f1',
                            borderRadius: '50%',
                            padding: '5px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                    </motion.div>
                ),
            });

            setTimeout(() => {
                window.location.href = "/";
            }, 1000);

        } catch (err) {
            toast.error("Invalid Credentials! Please try again.");
        }
    };

    return (
        <div className="auth-container" style={{ display: 'flex', minHeight: '80vh', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div 
                initial={{ opacity: 0, y: 30, scale: 0.95 }} 
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="auth-card"
            >
                <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '8px', background: 'linear-gradient(to right, #fff, #9ca3af)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Welcome Back
                </h2>
                <p style={{ color: '#9ca3af', marginBottom: '30px', fontSize: '0.9rem' }}>
                    Enter your credentials to access your account
                </p>
                
                <form onSubmit={handleSubmit}>
                    <div style={{ textAlign: 'left', fontSize: '0.8rem', color: '#6366f1', fontWeight: '600', marginLeft: '5px' }}>EMAIL</div>
                    <input className="auth-input" type="email" name="email" placeholder="name@company.com" onChange={handleChange} required />
                    
                    <div style={{ textAlign: 'left', fontSize: '0.8rem', color: '#6366f1', fontWeight: '600', marginLeft: '5px', marginTop: '10px' }}>PASSWORD</div>
                    <input className="auth-input" type="password" name="password" placeholder="••••••••" onChange={handleChange} required />
                    
                    {/*  FORGOT PASSWORD LINK ATTACHED HERE  */}
                    <div style={{ textAlign: 'right', marginTop: '-10px', marginBottom: '20px' }}>
                        <Link to="/forgot-password" style={{ color: '#6366f1', fontSize: '0.85rem', textDecoration: 'none', fontWeight: '500' }}>
                            Forgot Password?
                        </Link>
                    </div>

                    <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit" 
                        className="auth-btn"
                    >
                        Sign In to MartConnect
                    </motion.button>
                </form>

                <p style={{ marginTop: '25px', fontSize: '0.85rem', color: '#9ca3af' }}>
                    Don't have an account? <span style={{ color: '#a855f7', cursor: 'pointer', fontWeight: '600' }} onClick={() => navigate('/signup')}>Create one</span>
                </p>

                <p 
                    style={{ marginTop: '20px', fontSize: '0.7rem', color: '#374151', cursor: 'pointer', transition: '0.3s' }} 
                    onMouseEnter={(e) => e.target.style.color = '#6366f1'}
                    onMouseLeave={(e) => e.target.style.color = '#374151'}
                    onClick={() => navigate('/admin-portal')}
                >
                    Staff Login
                </p>
            </motion.div>
        </div>
    );
}

export default Login;