import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, Star, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

function ProductList() {
    const [products, setProducts] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();
    const productSectionRef = useRef(null);

    // --- 🖼️ HERO SLIDER DATA ---
    const sliderImages = [
       "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000", // 🎧 Premium Headphone
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000", // ⌚ Minimalist Watch
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000", // 📱 Premium Smartphone
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000"  // 📷 Professional Camera
    ];

    const [currentSlide, setCurrentSlide] = useState(0);

    // Timer take 3.5 seconds to change slide
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
        }, 3500);
        return () => clearInterval(timer);
    }, [sliderImages.length]);

    useEffect(() => {
        axios.get('http://localhost:8080/api/products')
            .then(res => setProducts(res.data || []))
            .catch(err => console.error(err));
    }, []);

    return (
        <div style={{ padding: '0 8%', minHeight: '100vh' }}>
            
            {/* PREMIUM HERO SECTION WITH SLIDER */}
            <section style={{ height: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '40px' }}>
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ flex: 1 }}
                >
                    <h1 style={{ fontSize: '5rem', fontWeight: '900', lineHeight: '1.1', marginBottom: '20px' }}>
                       Elevate Your <br />
                        <span style={{ background: 'linear-gradient(to right, #ff0080, #7928ca)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Happiness.</span>
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: '#94a3b8', maxWidth: '500px', marginBottom: '40px' }}>
                        Experience the next generation of premium gadgets. Curated with love, high-tech features, and a sprinkle of magic.
                    </p>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <button className="premium-btn" onClick={() => productSectionRef.current.scrollIntoView({behavior: 'smooth'})}>
                            Explore Gadgets
                        </button>
                    </div>
                </motion.div>

                {/* IMAGE SLIDER SIDE */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    style={{ flex: 1, display: 'flex', justifyContent: 'center', position: 'relative', height: '450px', alignItems: 'center' }}
                >
                    {/* Background Glow Effect */}
                    <div style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(121, 40, 202, 0.4) 0%, transparent 70%)', zIndex: 0 }}></div>

                    <AnimatePresence mode="wait">
                        <motion.img 
                            key={currentSlide}
                            src={sliderImages[currentSlide]}
                            initial={{ opacity: 0, x: 100, rotate: 10 }}
                            animate={{ opacity: 1, x: 0, rotate: -15 }}
                            exit={{ opacity: 0, x: -100, rotate: -20 }}
                            transition={{ duration: 0.8, ease: "easeInOut" }}
                            style={{ 
                                width: '85%', 
                                maxHeight: '420px', 
                                objectFit: 'contain', 
                                borderRadius: '30px', 
                                zIndex: 1,
                                filter: 'drop-shadow(0 20px 50px rgba(0,0,0,0.5))'
                            }} 
                            alt="Hero Slider" 
                        />
                    </AnimatePresence>

                    {/* Navigation Dots */}
                    <div style={{ position: 'absolute', bottom: '-20px', display: 'flex', gap: '10px' }}>
                        {sliderImages.map((_, i) => (
                            <div key={i} style={{ 
                                width: currentSlide === i ? '24px' : '8px', 
                                height: '8px', 
                                borderRadius: '10px', 
                                background: currentSlide === i ? '#ff0080' : 'rgba(255,255,255,0.2)',
                                transition: '0.4s'
                            }}></div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* --- 🔍 SEARCH BAR --- */}
            <div ref={productSectionRef} style={{ marginBottom: '60px', paddingTop: '40px' }}>
                <div style={{ position: 'relative', maxWidth: '600px', margin: '0 auto' }}>
                    <Search style={{ position: 'absolute', left: '20px', top: '15px', color: '#ff0080' }} size={24} />
                    <input 
                        type="text" placeholder="Search Your Products..." 
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ width: '100%', padding: '18px 20px 18px 60px', borderRadius: '50px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: '1.1rem', outline: 'none' }}
                    />
                </div>
            </div>

            {/* --- 🛒 PRODUCT GRID --- */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px', paddingBottom: '100px' }}>
                {products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map((product) => (
                    <motion.div 
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass-card"
                        style={{ padding: '20px', cursor: 'pointer' }}
                        onClick={() => navigate(`/product/${product.id}`)}
                    >
                        <div style={{ height: '280px', borderRadius: '20px', overflow: 'hidden', marginBottom: '20px', position: 'relative' }}>
                            <img src={product.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={product.name} />
                            <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(0,0,0,0.3)', padding: '8px', borderRadius: '50%', backdropFilter: 'blur(5px)' }}>
                                <Heart size={20} color="#ff0080" />
                            </div>
                        </div>
                        
                        <div style={{ padding: '0 10px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                <span style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: '600' }}>{product.category}</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#f59e0b' }}>
                                    <Star size={14} fill="#f59e0b" /> 4.9
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', color: 'white' }}>{product.name}</h3>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '1.6rem', fontWeight: '800' }}>₹{product.price}</span>
                                <button className="premium-btn" style={{ padding: '10px 20px', fontSize: '0.9rem', borderRadius: '15px' }}>
                                    Add <ShoppingBag size={16} style={{ marginLeft: '5px' }} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;