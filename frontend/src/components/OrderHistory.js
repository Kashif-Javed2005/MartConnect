import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Clock, CheckCircle, MapPin, Phone, XCircle, Star } from 'lucide-react'; 
import toast from 'react-hot-toast';

//  REVIEW MODAL COMPONENT 👇 
function ReviewModal({ productId, username, onClose }) {
    const [review, setReview] = useState({ rating: 5, comment: '' });
    const [hover, setHover] = useState(0);

    const submitReview = async () => {
        try {
            await axios.post('http://localhost:8080/api/reviews/add', {
                productId,
                username,
                rating: review.rating,
                comment: review.comment
            });
            toast.success("Review submitted! ⭐");
            onClose(); 
        } catch (err) {
            toast.error("Failed to submit review");
        }
    };

    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.85)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000, backdropFilter: 'blur(5px)' }}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="auth-card" style={{ width: '400px', textAlign: 'center', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>Rate this Product</h3>
                <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: '20px' }}>Share your experience with others</p>
                
                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', margin: '20px 0' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                            key={star} 
                            size={35} 
                            fill={star <= (hover || review.rating) ? "#fbbf24" : "none"} 
                            color="#fbbf24" 
                            style={{ cursor: 'pointer', transition: '0.2s' }}
                            onMouseEnter={() => setHover(star)}
                            onMouseLeave={() => setHover(0)}
                            onClick={() => setReview({ ...review, rating: star })}
                        />
                    ))}
                </div>

                <textarea 
                    className="auth-input" 
                    placeholder="What did you like or dislike?" 
                    rows="4"
                    style={{ resize: 'none', marginBottom: '20px' }}
                    onChange={(e) => setReview({ ...review, comment: e.target.value })}
                />

                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="auth-btn" onClick={submitReview}>Submit Review</button>
                    <button className="auth-btn" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }} onClick={onClose}>Cancel</button>
                </div>
            </motion.div>
        </div>
    );
}

// MAIN ORDER HISTORY COMPONENT 
function OrderHistory() {
    const [orders, setOrders] = useState([]);
    const [selectedProductId, setSelectedProductId] = useState(null); // Sate to render review modal for specific product
    const user = JSON.parse(localStorage.getItem('user'));

    const getStatusColor = (status) => {
        if (status === 'CANCELLED') return '#ef4444'; 
        if (status === 'PLACED') return '#10b981';    
        if (status === 'DELIVERED') return '#8b5cf6'; // Purple for Delivered
        return '#6366f1';                             
    };

    const fetchOrders = () => {
        if (user && user.id) {
            axios.get(`http://localhost:8080/api/orders/user/${user.id}`)
                .then(res => setOrders(res.data))
                .catch(err => console.error("Error fetching orders:", err));
        }
    };

    useEffect(() => { fetchOrders(); }, [user?.id]);

    const handleCancel = async (orderId) => {
        if (window.confirm("Cancel this order?")) {
            try {
                await axios.put(`http://localhost:8080/api/orders/cancel/${orderId}`);
                toast.success("Cancelled!");
                setOrders(orders.map(o => o.id === orderId ? { ...o, status: 'CANCELLED' } : o));
            } catch (err) {
                toast.error(err.response?.data || "Error in cancellation");
            }
        }
    };

    return (
        <div style={{ padding: '60px 10%', minHeight: '100vh', color: 'white' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '30px' }}>
                My <span style={{ color: '#6366f1' }}>Orders</span>
            </h1>

            {orders.length === 0 ? (
                <div style={{ opacity: 0.5, textAlign: 'center', marginTop: '100px' }}>
                    <Package size={80} style={{ marginBottom: '20px', color: '#6366f1' }} />
                    <p style={{ fontSize: '1.2rem' }}>You haven't placed any orders yet.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                    <AnimatePresence>
                        {orders.map((order) => (
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                key={order.id}
                                style={{ 
                                    background: 'rgba(255, 255, 255, 0.03)', 
                                    padding: '25px', borderRadius: '24px', 
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    display: 'flex', flexDirection: 'column', gap: '15px'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                                            <span style={{ background: '#6366f1', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                                Order #{order.id}
                                            </span>
                                            <span style={{ color: '#9ca3af', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                <Clock size={14} /> {new Date(order.orderDate).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <h2 style={{ fontSize: '1.8rem', fontWeight: '800' }}>₹{order.totalAmount.toLocaleString()}</h2>
                                    </div>

                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ 
                                            color: getStatusColor(order.status), 
                                            fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-end' 
                                        }}>
                                            {order.status === 'CANCELLED' ? <XCircle size={18} /> : <CheckCircle size={18} />}
                                            {order.status}
                                        </div>
                                        
                                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '10px' }}>
                                            {/* Review Button - Only for Delivered Orders */}
                                            {order.status === 'DELIVERED' && (
                                                <motion.button 
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => setSelectedProductId(order.id)} 
                                                    style={{ background: '#6366f1', border: 'none', color: 'white', padding: '8px 15px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '0.8rem' }}
                                                >
                                                    Write Review ⭐
                                                </motion.button>
                                            )}

                                            {/* Cancel Button - Only for Placed Orders */}
                                            {order.status === 'PLACED' && (
                                                <motion.button 
                                                    whileHover={{ scale: 1.05, backgroundColor: "rgba(239, 68, 68, 0.1)" }}
                                                    whileTap={{ scale: 0.95 }}
                                                    onClick={() => handleCancel(order.id)}
                                                    style={{ background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '6px 15px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 'bold' }}
                                                >
                                                    Cancel Order
                                                </motion.button>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div style={{ 
                                    marginTop: '10px', padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '15px', 
                                    borderLeft: `4px solid ${getStatusColor(order.status)}` 
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#e5e7eb', marginBottom: '8px', fontSize: '0.95rem' }}>
                                        <MapPin size={16} color={getStatusColor(order.status)} />
                                        <span><strong>Delivery Address:</strong> {order.address}, {order.pincode}</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#e5e7eb', fontSize: '0.95rem' }}>
                                        <Phone size={16} color={getStatusColor(order.status)} />
                                        <span><strong>Contact:</strong> {order.phone}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            {/*  REVIEW MODAL RENDER  */}
            {selectedProductId && (
                <ReviewModal 
                    productId={selectedProductId} 
                    username={user.username} 
                    onClose={() => setSelectedProductId(null)} 
                />
            )}
        </div>
    );
}

export default OrderHistory;