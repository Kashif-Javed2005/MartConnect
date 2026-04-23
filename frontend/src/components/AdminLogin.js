import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Import navigate hook
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { ShieldCheck } from 'lucide-react';

function AdminLogin() {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const navigate = useNavigate(); // <-- Fix 1: Initialize navigate

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:8080/api/auth/login', credentials);
            
            if (res.data.role === 'ADMIN') {
                localStorage.setItem('user', JSON.stringify(res.data));
                toast.success("Admin Access Granted! 🛠️", {
                    style: { background: '#1e1b4b', color: '#fff' }
                });
                setTimeout(() => window.location.href = "/admin", 1500);
            } else {
                toast.error("Access Denied! You are not an Administrator.");
            }
        } catch (err) {
            toast.error("Invalid Admin Credentials!");
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '90vh', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle, #1e1b4b 0%, #030712 100%)' }}>
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }}
                className="auth-card" 
                style={{ border: '1px solid #ef4444', boxShadow: '0 0 20px rgba(239, 68, 68, 0.2)' }}
            >
                <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <ShieldCheck size={50} color="#ef4444" style={{ marginBottom: '10px' }} />
                    <h2 style={{ color: 'white' }}>Restricted Area</h2>
                    <p style={{ color: '#9ca3af' }}>Administrator Authentication Required</p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <input 
                        className="auth-input" 
                        type="email" 
                        placeholder="Admin Email" 
                        onChange={(e) => setCredentials({...credentials, email: e.target.value})} 
                        required 
                    />
                    <input 
                        className="auth-input" 
                        type="password" 
                        placeholder="Secret Password" 
                        onChange={(e) => setCredentials({...credentials, password: e.target.value})} 
                        required 
                    />
                    <button type="submit" className="auth-btn" style={{ background: '#ef4444' }}>
                        Verify Identity
                    </button>
                </form>

                {/* Fix 2: Comments inside JSX must be inside braces like this */}
                <p style={{ marginTop: '20px', fontSize: '0.85rem', color: '#9ca3af' }}>
                    New Staff Member? <span 
                        style={{ color: '#ef4444', cursor: 'pointer', fontWeight: '600' }} 
                        onClick={() => navigate('/create-staff-member-secure')}
                    >
                        Register Here
                    </span>
                </p>
            </motion.div>
        </div>
    );
}

export default AdminLogin;