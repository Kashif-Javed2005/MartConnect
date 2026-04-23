import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, Zap, ShieldCheck, Truck, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);

    // --- 🚀 MERGED LOGIC: SCROLL TO TOP & FETCH DATA ---
    useEffect(() => {
        window.scrollTo(0, 0); // redirect to top on component load

        axios.get(`http://localhost:8080/api/products/${id}`)
            .then(res => setProduct(res.data))
            .catch(err => {
                console.error(err);
                toast.error("Product not found!");
            });
    }, [id]); // whenever 'id' changes, fetch new product data

    const addToCart = async () => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user) {
            toast.error("Please login first! 🛒");
            navigate('/login');
            return;
        }
        try {
            await axios.post('http://localhost:8080/api/cart/add', { 
                userId: user.id, productId: id, quantity: 1 
            });
            toast.success("Added to cart!");
        } catch (err) {
            toast.error("Failed to add to cart");
        }
    };

    const handleBuyNow = () => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user) {
            toast.error("Please login first! 🔐");
            navigate('/login');
            return;
        }
        navigate('/checkout', { state: { product: product } });
    };

    if (!product) return <div style={{ color: 'white', textAlign: 'center', marginTop: '100px' }}>Loading...</div>;

    return (
        <div style={{ padding: '40px 10%', color: 'white', minHeight: '100vh' }}>
            {/* Back Button */}
            <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '30px' }}>
                <ArrowLeft size={20} /> Back
            </button>

            {/*  MAIN PRODUCT INFO  */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '50px', marginBottom: '80px' }}>
                <div className="glass-card" style={{ padding: '30px', display: 'flex', justifyContent: 'center' }}>
                    <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: '20px', objectFit: 'contain', maxHeight: '450px' }} />
                </div>

                <div>
                    <h1 style={{ fontSize: '2.8rem', fontWeight: '800', marginBottom: '10px' }}>{product.name}</h1>
                    <div style={{ background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', display: 'inline-block', padding: '5px 15px', borderRadius: '8px', marginBottom: '20px' }}>{product.category}</div>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>₹{product.price.toLocaleString()}</h2>
                    <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '40px' }}>{product.description}</p>

                    <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
                        <button onClick={addToCart} className="glass-card" style={{ flex: 1, padding: '15px', color: 'white', cursor: 'pointer', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                            <ShoppingCart size={20} /> Add to Cart
                        </button>
                        <button onClick={handleBuyNow} className="auth-btn" style={{ flex: 1, padding: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                            <Zap size={20} /> Buy Now
                        </button>
                    </div>

                    <div style={{ display: 'flex', gap: '30px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#9ca3af' }}><ShieldCheck size={18} color="#10b981" /> Authentic</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#9ca3af' }}><Truck size={18} color="#f59e0b" /> Fast Delivery</div>
                    </div>
                </div>
            </div>

            {/*  MISSION & VISION CONTENT */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '80px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', fontWeight: '800' }}>Redefining the <span style={{ color: '#6366f1' }}>Standard.</span></h2>
                        <p style={{ color: '#9ca3af', lineHeight: '1.8', fontSize: '1.1rem' }}>
                            MartConnect was built on the idea that quality shouldn't be a luxury. We meticulously source every gadget, ensuring that when you hit 'Buy Now', you're not just getting a product, but a promise of longevity and performance.
                        </p>
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }} 
                        whileInView={{ opacity: 1, scale: 1 }} 
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        style={{ 
                            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)', 
                            padding: '40px', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.1)'
                        }}
                    >
                        <h3 style={{ marginBottom: '15px', color: '#818cf8', fontWeight: '700' }}>Mission Statement</h3>
                        <p style={{ fontSize: '1.2rem', fontStyle: 'italic', color: '#d1d5db', lineHeight: '1.6' }}>
                            "To empower 100 million Indian households with authentic, premium technology that enhances their daily lives, delivered with trust and speed."
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetail;