import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Trash2, ShoppingBag, MapPin, Phone, Hash } from 'lucide-react'; 
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function Cart() {
    const [cartItems, setCartItems] = useState([]);
    // State for delivery form
    const [deliveryInfo, setDeliveryInfo] = useState({ phone: '', address: '', pincode: '' }); 
    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();

    
    useEffect(() => {
        axios.get("http://localhost:8080/api/cart/all")
            .then(res => {
                setCartItems(res.data);
            })
            .catch(err => {
                console.error("Cart fetch error:", err);
                // toast.error("Unable to load cart!");
            });
    }, []);

    const updateQty = async (id, newQty) => {
        if (newQty < 1) return; 
        try {
            await axios.put(`http://localhost:8080/api/cart/update/${id}/${newQty}`);
            setCartItems(cartItems.map(item => item.id === id ? { ...item, quantity: newQty } : item));
        } catch (err) {
            toast.error("Updation Failed");
        }
    };

    const removeItem = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/api/cart/remove/${id}`);
            setCartItems(cartItems.filter(item => item.id !== id));
            toast.success("Item removed from the cart");
        } catch (err) {
            toast.error("Failed");
        }
    };

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    };

    const handleCheckout = async () => {
        // now we will send the order details to the backend, including user info (if logged in), cart items, and delivery info.
        // if user is not logged in, we can either prompt them to log in or we can allow guest checkout by sending a default user ID (like 1) or handling it as a guest checkout in the backend.
        if (cartItems.length === 0) {
            toast.error("Cart is empty!");
            return;
        }

        if (!deliveryInfo.phone.trim() || !deliveryInfo.address.trim() || !deliveryInfo.pincode.trim()) {
            toast.error("Please fill all delivery details! 🚚");
            return;
        }

        const orderPayload = {
            userId: user ? user.id : 1, // if user is not logged in, we can assign a default user ID (like 1) or handle it as a guest checkout in the backend
            username: user ? user.username : "Guest User",
            totalAmount: calculateTotal(),
            status: "PLACED",
            address: deliveryInfo.address, 
            phone: deliveryInfo.phone,     
            pincode: deliveryInfo.pincode
        };

        try {
            await axios.post('http://localhost:8080/api/orders/place', orderPayload);
            toast.success("Order Placed Successfully! 🎉");
            setCartItems([]); 
            navigate('/orders'); 
            
        } catch (err) {
            console.error("Checkout Error:", err);
            toast.error("Checkout Failed.");
        }
    };

    return (
        <div style={{ padding: '60px 10%', color: 'white' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '30px' }}>
                Your <span style={{ color: '#6366f1' }}>Shopping Cart</span>
            </h1>

            {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', marginTop: '100px', opacity: 0.5 }}>
                    <ShoppingBag size={80} style={{ marginBottom: '20px' }} />
                    <p>Your cart is Empty!</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
                    
                    {/* Items List */}
                    <div>
                        {cartItems.map((item) => (
                            <motion.div 
                                key={item.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                style={{ 
                                    background: 'rgba(255, 255, 255, 0.03)', 
                                    padding: '20px', borderRadius: '15px', 
                                    marginBottom: '15px', display: 'flex', 
                                    justifyContent: 'space-between', alignItems: 'center',
                                    border: '1px solid rgba(255, 255, 255, 0.1)'
                                }}
                            >
                                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                    {/* Product Image preview */}
                                    <img src={item.product.image} alt="" style={{ width: '60px', height: '60px', borderRadius: '10px', objectFit: 'cover' }} />
                                    <div>
                                        <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{item.product.name}</h3>
                                        <p style={{ color: '#9ca3af', marginBottom: '10px' }}>₹{item.product.price}</p>
                                        
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                            <button onClick={() => updateQty(item.id, item.quantity - 1)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', borderRadius: '5px', width: '30px', height: '30px', cursor: 'pointer' }}> - </button>
                                            <span style={{ fontWeight: 'bold' }}>{item.quantity}</span>
                                            <button onClick={() => updateQty(item.id, item.quantity + 1)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', borderRadius: '5px', width: '30px', height: '30px', cursor: 'pointer' }}> + </button>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#818cf8', marginBottom: '10px' }}>
                                        ₹{(item.product.price * item.quantity).toLocaleString()}
                                    </div>
                                    <button onClick={() => removeItem(item.id)} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                        <Trash2 size={22} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Right Side: Delivery Form & Summary */}
                    <div>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '25px', borderRadius: '24px', marginBottom: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <h3 style={{ marginBottom: '20px', color: '#6366f1', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <MapPin size={20} /> Delivery Details
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <div style={{ position: 'relative' }}>
                                    <Phone size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: '#9ca3af' }} />
                                    <input className="auth-input" style={{ paddingLeft: '40px', marginBottom: 0 }} placeholder="Phone Number" value={deliveryInfo.phone} onChange={(e) => setDeliveryInfo({...deliveryInfo, phone: e.target.value})} required />
                                </div>
                                <div style={{ position: 'relative' }}>
                                    <Hash size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: '#9ca3af' }} />
                                    <input className="auth-input" style={{ paddingLeft: '40px', marginBottom: 0 }} placeholder="Pincode" value={deliveryInfo.pincode} onChange={(e) => setDeliveryInfo({...deliveryInfo, pincode: e.target.value})} required />
                                </div>
                                <textarea className="auth-input" style={{ minHeight: '80px' }} placeholder="Full Delivery Address" value={deliveryInfo.address} onChange={(e) => setDeliveryInfo({...deliveryInfo, address: e.target.value})} required />
                            </div>
                        </div>

                        <div style={{ background: 'rgba(99, 102, 241, 0.05)', padding: '30px', borderRadius: '24px', border: '1px solid rgba(99, 102, 241, 0.3)', backdropFilter: 'blur(10px)' }}>
                            <h2 style={{ marginBottom: '25px', fontSize: '1.5rem' }}>Order Summary</h2>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', color: '#9ca3af' }}>
                                <span>Total Items:</span>
                                <span>{cartItems.length}</span>
                            </div>
                            <hr style={{ opacity: 0.1, margin: '20px 0' }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.6rem', fontWeight: '800', color: 'white', marginBottom: '25px' }}>
                                <span>Total:</span>
                                <span>₹{calculateTotal().toLocaleString()}</span>
                            </div>
                            <motion.button 
                                onClick={handleCheckout}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="auth-btn"
                                style={{ width: '100%', padding: '15px', borderRadius: '12px' }}
                            >
                                Place Order (COD)
                            </motion.button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Cart;