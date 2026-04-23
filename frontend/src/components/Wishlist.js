import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ShoppingBag, HeartCrack } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

function Wishlist() {
    const [wishlist, setWishlist] = useState([]);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!user) {
            toast.error("Please login to view wishlist");
            navigate('/login');
            return;
        }
        // Fetch User's Wishlist
        axios.get(`http://localhost:8080/api/wishlist/${user.id}`)
            .then(res => setWishlist(res.data || []))
            .catch(err => console.error("Error fetching wishlist:", err));
    }, [user, navigate]);

    
    const handleRemove = async (wishlistItemId, productId) => {
        // To check if we are getting the correct IDs in the console before making the API call
        console.log("Deleting Wishlist Item ID:", wishlistItemId);
        console.log("For Product ID:", productId);

        try {
            
            
             await axios.delete(`http://localhost:8080/api/wishlist/${user.id}/${productId}`);

            
            setWishlist(prevWishlist => prevWishlist.filter(item => item.id !== wishlistItemId));
            toast.success("Removed from Wishlist! 💔");

        } catch (err) {
            console.error("Backend Error Details:", err.response || err);
            toast.error(`Backend Error: ${err.response?.status || "Check Console"}`);
        }
    };

    const addToCart = async (productId) => {
        try {
            await axios.post('http://localhost:8080/api/cart/add', { 
                userId: user.id, productId: productId, quantity: 1 
            });
            toast.success("Added to Cart! 🛒");
        } catch (err) {
            toast.error("Failed to add to cart");
        }
    };

    return (
        <div style={{ padding: '60px 10%', minHeight: '80vh' }}>
            <motion.div 
                initial={{ opacity: 0, y: -20 }} 
                animate={{ opacity: 1, y: 0 }} 
                style={{ marginBottom: '40px' }}
            >
                <h1 style={{ fontSize: '3rem', fontWeight: '900', color: 'white' }}>
                    Your <span style={{ background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Wishlist.</span>
                </h1>
                <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>Products you've kept your eyes on.</p>
            </motion.div>

            {wishlist.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '100px 0', color: '#94a3b8' }}>
                    <HeartCrack size={60} style={{ opacity: 0.5, margin: '0 auto 20px' }} />
                    <h3 style={{ fontSize: '1.5rem', color: 'white' }}>Your wishlist is empty</h3>
                    <p>Looks like you haven't found your favorite gadget yet.</p>
                    <button className="premium-btn" onClick={() => navigate('/')} style={{ margin: '30px auto 0' }}>
                        Start Shopping
                    </button>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
                    {/* AnimatePresence for smooth delete animation */}
                    <AnimatePresence>
                        {wishlist.map((item) => (
                            <motion.div 
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }} // 🔥 Delete Animation
                                transition={{ duration: 0.4 }}
                                className="glass-card"
                                style={{ padding: '20px', position: 'relative' }}
                            >
                                {/* Delete Button */}
                                <button 
                                    onClick={() => handleRemove(item.id, item.product.id)} // ✅ Dono IDs pass ki hain
                                    style={{ 
                                        position: 'absolute', top: '15px', right: '15px', 
                                        background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', 
                                        color: '#ef4444', padding: '8px', borderRadius: '50%', 
                                        cursor: 'pointer', zIndex: 10, transition: '0.3s' 
                                    }}
                                    onMouseOver={(e) => { e.currentTarget.style.background = '#ef4444'; e.currentTarget.style.color = 'white'; }}
                                    onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; e.currentTarget.style.color = '#ef4444'; }}
                                    title="Remove from Wishlist"
                                >
                                    <Trash2 size={18} />
                                </button>

                                <div style={{ height: '220px', borderRadius: '15px', overflow: 'hidden', marginBottom: '20px', cursor: 'pointer' }} onClick={() => navigate(`/product/${item.product.id}`)}>
                                    <img src={item.product.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={item.product.name} />
                                </div>
                                
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '10px', color: 'white' }}>{item.product.name}</h3>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '1.4rem', fontWeight: '800', color: 'white' }}>₹{item.product.price}</span>
                                    <button 
                                        className="premium-btn" 
                                        onClick={() => addToCart(item.product.id)}
                                        style={{ padding: '8px 15px', fontSize: '0.85rem' }}
                                    >
                                        <ShoppingBag size={14} style={{ marginRight: '5px' }} /> Cart
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}

export default Wishlist;