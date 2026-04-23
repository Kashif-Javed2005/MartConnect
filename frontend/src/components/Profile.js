import React from 'react';
import { motion } from 'framer-motion';
import { Package, ShoppingCart, Heart, Lock, LogOut, User as UserIcon, ShieldCheck, Settings, LayoutDashboard, PlusCircle, List } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Profile() {
    const user = JSON.parse(localStorage.getItem('user')) || { username: 'Guest', role: 'USER' };
    const navigate = useNavigate();

    // USER SPECIFIC ITEMS 
    const userMenuItems = [
        { id: 'orders', name: 'My Orders', icon: <Package size={22} />, path: '/orders', desc: 'Check your order status' },
        { id: 'cart', name: 'My Cart', icon: <ShoppingCart size={22} />, path: '/cart', desc: 'Items waiting for checkout' },
        { id: 'wishlist', name: 'Wishlist', icon: <Heart size={22} />, path: '/wishlist', desc: 'Your favorite products' },
    ];

    // ADMIN SPECIFIC ITEMS
    const adminMenuItems = [
        { id: 'dashboard', name: 'Admin Dashboard', icon: <LayoutDashboard size={22} />, path: '/admin', desc: 'View Sales & Analytics' },
        { id: 'add-product', name: 'Add Product', icon: <PlusCircle size={22} />, path: '/admin', desc: 'Add new items to shop' }, // Assuming your dashboard has add feature
        { id: 'manage-orders', name: 'Manage Orders', icon: <List size={22} />, path: '/admin', desc: 'Check all customer orders' },
    ];

    const settingItems = [
        { name: 'Change Password', icon: <Lock size={20} />, action: () => alert('Reset link sent to your email!') },
        { name: 'Privacy Policy', icon: <ShieldCheck size={20} />, action: () => {} },
    ];

    // Check if user is admin to decide which menu to show
    const isAdmin = user.role === 'ADMIN';
    const displayMenu = isAdmin ? adminMenuItems : userMenuItems;

    return (
        <div style={{ padding: '60px 10%', color: 'white', minHeight: '80vh' }}>
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ 
                    background: 'rgba(255,255,255,0.03)', 
                    borderRadius: '30px', 
                    padding: '40px', 
                    border: '1px solid rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(10px)'
                }}
            >
                {/* User Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '25px', marginBottom: '50px' }}>
                    <div style={{ 
                        width: '90px', height: '90px', borderRadius: '50%', 
                        background: isAdmin ? 'linear-gradient(45deg, #f59e0b, #ef4444)' : 'linear-gradient(45deg, #6366f1, #a855f7)', 
                        display: 'flex', justifyContent: 'center', alignItems: 'center', 
                        fontSize: '2.5rem', fontWeight: '900', boxShadow: '0 10px 20px rgba(0,0,0,0.3)'
                    }}>
                        {user.username[0].toUpperCase()}
                    </div>
                    <div>
                        <h1 style={{ fontSize: '2.2rem', margin: 0, fontWeight: '800' }}>
                            {user.username} <span style={{fontSize: '1rem', verticalAlign: 'middle', background: 'rgba(255,255,255,0.1)', padding: '4px 10px', borderRadius: '10px', color: isAdmin ? '#f59e0b' : '#818cf8'}}>{user.role}</span>
                        </h1>
                        <p style={{ color: '#9ca3af', margin: '5px 0', fontSize: '1.1rem' }}>{user.email || 'MartConnect Management'}</p>
                    </div>
                </div>

                {/* Dynamic Hub Section */}
                <h3 style={{ color: isAdmin ? '#f59e0b' : '#6366f1', marginBottom: '25px', fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {isAdmin ? <LayoutDashboard size={24} /> : <ShoppingCart size={24} />} 
                    {isAdmin ? 'Management Hub' : 'Shopping Hub'}
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '60px' }}>
                    {displayMenu.map((item) => (
                        <motion.div
                            key={item.id}
                            whileHover={{ y: -5, background: 'rgba(255,255,255,0.08)', borderColor: isAdmin ? '#f59e0b' : '#6366f1' }}
                            onClick={() => navigate(item.path)}
                            style={{ 
                                padding: '25px', background: 'rgba(255,255,255,0.04)', 
                                borderRadius: '22px', cursor: 'pointer', 
                                border: '1px solid rgba(255,255,255,0.1)', 
                                display: 'flex', alignItems: 'center', gap: '20px'
                            }}
                        >
                            <div style={{ color: isAdmin ? '#f59e0b' : '#818cf8', background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '15px' }}>
                                {item.icon}
                            </div>
                            <div>
                                <div style={{ fontSize: '1.2rem', fontWeight: '700' }}>{item.name}</div>
                                <div style={{ fontSize: '0.9rem', color: '#6b7280', marginTop: '4px' }}>{item.desc}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Settings Section */}
                <h3 style={{ color: '#6366f1', marginBottom: '25px', fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Settings size={24} /> Account Settings
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {settingItems.map((item, index) => (
                        <motion.div 
                            key={index}
                            whileHover={{ x: 10, background: 'rgba(255,255,255,0.05)' }}
                            onClick={item.action}
                            style={{ padding: '18px 25px', background: 'rgba(255,255,255,0.02)', borderRadius: '18px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(255,255,255,0.03)' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', color: '#d1d5db' }}>
                                <span style={{ color: '#9ca3af' }}>{item.icon}</span>
                                <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{item.name}</span>
                            </div>
                            <span style={{ color: '#4b5563' }}>→</span>
                        </motion.div>
                    ))}
                </div>

                <button onClick={() => { localStorage.clear(); window.location.href='/login'; }} style={{ marginTop: '50px', color: '#ef4444', background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '12px 25px', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '600' }}>
                    <LogOut size={20} /> Logout Account
                </button>
            </motion.div>
        </div>
    );
}

export default Profile;