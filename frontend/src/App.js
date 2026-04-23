import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { ShoppingBag, LogOut, Settings, Home } from 'lucide-react';
import toast from 'react-hot-toast';

// Components Imports
import Login from './components/Login';
import Signup from './components/Signup';
import ProductList from './components/ProductList';
import Cart from './components/Cart'; 
import AdminDashboard from './components/AdminDashboard'; 
import AdminLogin from './components/AdminLogin'; 
import AdminSignup from './components/AdminSignup'; 
import OrderHistory from './components/OrderHistory'; 
import ForgotPassword from './components/ForgotPassword';
import About from './components/About'; 
import Contact from './components/Contact'; 
import Wishlist from './components/Wishlist';
import Profile from './components/Profile'; 
import Footer from './components/Footer'; 
import ProductDetail from './components/ProductDetail';
import Checkout from './components/Checkout';

function Navbar({ user, setUser }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        toast.success("Logged out successfully! 👋");
        navigate('/login');
    };

    return (
        <nav style={{ 
            padding: '1.2rem 10%', 
            background: 'rgba(3, 7, 18, 0.4)', 
            backdropFilter: 'blur(15px)', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            position: 'sticky', 
            top: 0, 
            zIndex: 1000 
        }}>
            {/*LOGO */}
            <div className="nav-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                MartConnect<span style={{ color: 'white' }}>.</span>
            </div>

            {/*  NAVIGATION ACTIONS  */}
            <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                {/* Home Button */}
                <Link to="/" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#94a3b8', textDecoration: 'none', fontWeight: '600' }}>
                    <Home size={18} /> Home
                </Link>

                {!user ? (
                    /* LOGGED OUT VIEW */
                    <>
                        <Link to="/login" className="nav-link" style={{ color: '#94a3b8', textDecoration: 'none', fontWeight: '600' }}>Login</Link>
                        <button className="premium-btn" onClick={() => navigate('/signup')} style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
                            Sign Up
                        </button>
                    </>
                ) : (
                    /* LOGGED IN VIEW  */
                    <>
                        {user.role === 'ADMIN' && (
                            <Link to="/admin" className="nav-link" style={{ color: '#94a3b8', textDecoration: 'none', fontWeight: '600' }}>Admin 🛠️</Link>
                        )}

                        <div className="cart-icon-wrapper" onClick={() => navigate('/cart')} style={{ cursor: 'pointer', position: 'relative' }}>
                            <ShoppingBag size={20} color="white" />
                        </div>

                        {/* User Name & Settings Button */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.05)', padding: '5px 15px', borderRadius: '50px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <span style={{ fontWeight: '600', fontSize: '0.9rem', color: '#818cf8' }}>
                                Hi, {user.username || user.name}
                            </span>
                            <button 
                                onClick={() => navigate('/profile')} 
                                style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                                title="User Profile"
                            >
                                <Settings size={18} className="hover-glow" />
                            </button>
                        </div>

                        {/* Logout Button */}
                        <button className="logout-btn" onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <LogOut size={16} /> Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}

function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        
        const timer = setTimeout(() => setLoading(false), 2500);

        const loggedInUser = localStorage.getItem('user');
        if (loggedInUser) {
            setUser(JSON.parse(loggedInUser));
        }

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="App">
            <AnimatePresence mode="wait">
                {loading ? (
                    <motion.div
                        key="loader"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            height: '100vh', display: 'flex', justifyContent: 'center',
                            alignItems: 'center', background: '#0a0a0a', color: '#6366f1',
                            position: 'fixed', width: '100%', zIndex: 9999
                        }}
                    >
                        <motion.h1
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            style={{ fontSize: '3.5rem', fontWeight: '900', letterSpacing: '5px' }}
                        >
                            MART<span style={{ color: 'white' }}>CONNECT</span>
                        </motion.h1>
                    </motion.div>
                ) : (
                    <motion.div 
                        key="main-site" 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Router>
                            <Toaster position="top-center" reverseOrder={false} /> 

                            {}
                            <Navbar user={user} setUser={setUser} />

                            {}
                            <div style={{ minHeight: '80vh' }}>
                                <Routes>
                                    <Route path="/" element={<ProductList />} />
                                    <Route path="/login" element={<Login setUser={setUser} />} />
                                    <Route path="/signup" element={<Signup />} />
                                    <Route path="/cart" element={<Cart />} />
                                    <Route path="/orders" element={<OrderHistory />} />
                                    <Route path="/profile" element={<Profile />} />
                                    <Route path="/wishlist" element={<Wishlist />} />
                                    <Route path="/forgot-password" element={<ForgotPassword />} />
                                    <Route path="/about" element={<About />} />
                                    <Route path="/contact" element={<Contact />} />
                                    <Route path="/admin-portal" element={<AdminLogin />} />
                                    <Route path="/create-staff-member-secure" element={<AdminSignup />} />
                                    <Route path="/product/:id" element={<ProductDetail />} />
                                    <Route path="/checkout" element={<Checkout />} />
                                    
                                    <Route 
                                        path="/admin" 
                                        element={
                                            user && user.role === 'ADMIN' ? (
                                                <AdminDashboard />
                                            ) : (
                                                <div style={{color: 'white', textAlign: 'center', marginTop: '100px', background: 'rgba(255,255,255,0.05)', padding: '40px', borderRadius: '20px', margin: '0 10%'}}>
                                                    <h2>Access Denied! 🚫</h2>
                                                    <p style={{color: '#9ca3af'}}>Only Administrators can access this page.</p>
                                                    <Link to="/" style={{color: '#6366f1'}}>Back to Home</Link>
                                                </div>
                                            )
                                        } 
                                    />
                                </Routes>
                            </div>

                            <Footer />
                        </Router>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default App;