import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function ForgotPassword() {
    const [data, setData] = useState({ username: '', password: '', confirmPassword: '' });
    const navigate = useNavigate();

    const handleReset = async (e) => {
        e.preventDefault();
        if (data.password !== data.confirmPassword) {
            return toast.error("Passwords do not match!");
        }

        try {
            await axios.put('http://localhost:8080/api/users/reset-password', {
                username: data.username,
                password: data.password
            });
            toast.success("Password changed! Login now.");
            navigate('/login');
        } catch (err) {
            toast.error(err.response?.data || "Failed to reset password");
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleReset} className="auth-card">
                <h2>Reset <span style={{color: '#6366f1'}}>Password</span></h2>
                <input className="auth-input" placeholder="Username" onChange={(e) => setData({...data, username: e.target.value})} required />
                <input className="auth-input" type="password" placeholder="New Password" onChange={(e) => setData({...data, password: e.target.value})} required />
                <input className="auth-input" type="password" placeholder="Confirm Password" onChange={(e) => setData({...data, confirmPassword: e.target.value})} required />
                <button type="submit" className="auth-btn">Update Password</button>
            </form>
        </div>
    );
}

export default ForgotPassword;