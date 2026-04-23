import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, Truck, ShieldCheck } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

function Checkout() {
    const location = useLocation();
    const navigate = useNavigate();
    const { product } = location.state || {};

    const [address, setAddress] = useState({ street: '', city: '', zip: '', phone: '' });

    if (!product) {
        return <div style={{ color: 'white', textAlign: 'center', marginTop: '100px' }}>No product selected for checkout!</div>;
    }

    //  ACTUAL ORDER PLACING & CART CLEAR LOGIC 
    const handlePlaceOrder = async () => {
        const user = JSON.parse(localStorage.getItem('user'));
        
        if (!address.street || !address.phone || !address.city || !address.zip) {
            toast.error("Add Address and Contact Details! 📝");
            return;
        }

        if (!user) {
            toast.error("Session expired! Please login again.");
            navigate('/login');
            return;
        }

        const orderData = {
            userId: user.id,
            productId: product.id,
            totalAmount: product.price,
            address: `${address.street}, ${address.city} - ${address.zip}`,
            phone: address.phone,
            status: "PLACED",
            orderDate: new Date().toISOString()
        };

        try {
            // 1. Backend API Call to Place Order
            await axios.post('http://localhost:8080/api/orders/place', orderData);
            
            // 2. Naya: to clear the cart after successful order placement, we will call the backend API to clear the cart for the user. This ensures that the cart is cleared from the backend as well, and not just from the frontend state.
            // Note: Ensure your backend has this DELETE endpoint
            try {
                await axios.delete(`http://localhost:8080/api/cart/clear/${user.id}`);
            } catch (cartErr) {
                console.error("Cart clear error:", cartErr);
                // if cart clear fails, we can still proceed with the order, so we won't show an error toast here. Just log it for debugging.
            }

            toast.success("Order Placed & Cart Cleared! 🛒✨", { duration: 4000 });
            
            // 3. Smooth Redirect
            setTimeout(() => {
                navigate('/orders');
            }, 1500);

        } catch (err) {
            console.error("Order Error:", err);
            toast.error("Backend issue! Order failed to place. ❌");
        }
    };

    return (
        <div style={{ padding: '60px 10%', color: 'white', minHeight: '100vh' }}>
            <h1 style={{ marginBottom: '40px', fontWeight: '800' }}>Secure <span style={{ color: '#6366f1' }}>Checkout</span></h1>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                
                {/* Left: Shipping Details */}
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '30px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}><Truck color="#6366f1" /> Shipping Address</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <input type="text" placeholder="Street Address" style={inputStyle} onChange={(e) => setAddress({...address, street: e.target.value})} />
                        <div style={{ display: 'flex', gap: '15px' }}>
                            <input type="text" placeholder="City" style={inputStyle} onChange={(e) => setAddress({...address, city: e.target.value})} />
                            <input type="text" placeholder="ZIP Code" style={inputStyle} onChange={(e) => setAddress({...address, zip: e.target.value})} />
                        </div>
                        <input type="text" placeholder="Phone Number" style={inputStyle} onChange={(e) => setAddress({...address, phone: e.target.value})} />
                    </div>

                    <h3 style={{ margin: '40px 0 20px', display: 'flex', alignItems: 'center', gap: '10px' }}><CreditCard color="#6366f1" /> Payment Method</h3>
                    <div style={{ padding: '20px', border: '2px solid #6366f1', borderRadius: '15px', background: 'rgba(99,102,241,0.1)' }}>
                        <div style={{ fontWeight: '700' }}>Cash on Delivery (COD)</div>
                        <div style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Pay when you receive the product</div>
                    </div>
                </div>

                {/* Right: Order Summary */}
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '30px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', height: 'fit-content' }}>
                    <h3 style={{ marginBottom: '20px' }}>Order Summary</h3>
                    <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px' }}>
                        <img src={product.image} alt={product.name} style={{ width: '70px', height: '70px', borderRadius: '10px', objectFit: 'cover' }} />
                        <div>
                            <div style={{ fontWeight: '600' }}>{product.name}</div>
                            <div style={{ color: '#6366f1', fontWeight: '700' }}>₹{product.price}</div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                        <span>Subtotal</span><span>₹{product.price}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', color: '#10b981' }}>
                        <span>Delivery</span><span>FREE</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: '800', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px' }}>
                        <span>Total</span><span>₹{product.price}</span>
                    </div>

                    <button onClick={handlePlaceOrder} style={{ width: '100%', marginTop: '30px', padding: '15px', borderRadius: '12px', background: '#6366f1', color: 'white', border: 'none', cursor: 'pointer', fontWeight: '700', fontSize: '1rem', transition: '0.3s' }}>
                        Confirm & Place Order
                    </button>
                    
                    <div style={{ textAlign: 'center', marginTop: '20px', color: '#9ca3af', fontSize: '0.8rem', display: 'flex', justifyContent: 'center', gap: '10px' }}>
                        <ShieldCheck size={14} /> Secure Checkout Guarantee
                    </div>
                </div>
            </div>
        </div>
    );
}

const inputStyle = {
    width: '100%', padding: '12px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', outline: 'none'
};

export default Checkout;