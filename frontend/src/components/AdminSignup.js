import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { ShieldAlert, UserPlus, Mail, Lock } from 'lucide-react';

function AdminSignup() {
    const [adminData, setAdminData] = useState({ 
        username: '', 
        email: '', 
        password: '', 
        role: 'ADMIN' //user created through this form will be an admin
    });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // we are sending role as 'ADMIN' from the frontend, so backend will create an admin user
            await axios.post('http://localhost:8080/api/auth/signup', adminData);
            toast.success("Staff Account Created! Please Login. 🛡️");
            navigate('/admin-portal'); // Redirect to admin login page after successful registration
        } catch (err) {
            toast.error("Registration failed. Use a different email.");
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '90vh', alignItems: 'center', justifyContent: 'center', background: '#030712' }}>
            <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="auth-card" 
                style={{ border: '1px solid #ef4444', padding: '40px', maxWidth: '450px', width: '100%' }}
            >
                <div style={{ textAlign: 'center', marginBottom: '25px' }}>
                    <ShieldAlert size={50} color="#ef4444" style={{ marginBottom: '10px' }} />
                    <h2 style={{ color: 'white', fontSize: '1.8rem' }}>Admin Signup</h2>
                    <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>Create a new administrator account</p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
                    <div style={{ position: 'relative' }}>
                        <UserPlus size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#ef4444' }} />
                        <input 
                            className="auth-input" 
                            style={{ paddingLeft: '40px' }}
                            placeholder="Full Name" 
                            onChange={(e) => setAdminData({...adminData, username: e.target.value})} 
                            required 
                        />
                    </div>

                    <div style={{ position: 'relative' }}>
                        <Mail size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#ef4444' }} />
                        <input 
                            className="auth-input" 
                            style={{ paddingLeft: '40px' }}
                            type="email" 
                            placeholder="Email Address" 
                            onChange={(e) => setAdminData({...adminData, email: e.target.value})} 
                            required 
                        />
                    </div>

                    <div style={{ position: 'relative' }}>
                        <Lock size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#ef4444' }} />
                        <input 
                            className="auth-input" 
                            style={{ paddingLeft: '40px' }}
                            type="password" 
                            placeholder="Password" 
                            onChange={(e) => setAdminData({...adminData, password: e.target.value})} 
                            required 
                        />
                    </div>

                    <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit" 
                        className="auth-btn" 
                        style={{ background: '#ef4444', marginTop: '10px', fontWeight: 'bold' }}
                    >
                        Create Staff Account
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
}

export default AdminSignup;