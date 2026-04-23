import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Headphones } from 'lucide-react';

function About() {
    return (
        <div style={{ padding: '80px 10%', color: 'white', textAlign: 'center' }}>
            <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '3rem', fontWeight: '800' }}>
                About <span style={{ color: '#6366f1' }}>MartConnect</span>
            </motion.h1>
            <p style={{ color: '#9ca3af', maxWidth: '700px', margin: '20px auto', lineHeight: '1.6' }}>
                We are more than just a store. MartConnect is a bridge between quality products and passionate customers. 
                Founded in 2026, we aim to provide the best shopping experience with cutting-edge technology.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginTop: '60px' }}>
                <div className="about-card">
                    <ShieldCheck size={40} color="#6366f1" />
                    <h3>Secure Payments</h3>
                    <p>Your transactions are safe with our multi-layer security.</p>
                </div>
                <div className="about-card">
                    <Truck size={40} color="#6366f1" />
                    <h3>Fast Delivery</h3>
                    <p>We ensure your orders reach you in record time.</p>
                </div>
                <div className="about-card">
                    <Headphones size={40} color="#6366f1" />
                    <h3>24/7 Support</h3>
                    <p>Our team is always here to help you with any queries.</p>
                </div>
            </div>
        </div>
    );
}
export default About;