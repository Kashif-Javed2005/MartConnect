import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

function Contact() {
    const sendMessage = (e) => {
        e.preventDefault();
        toast.success("Message sent! We'll get back to you soon.");
    };

    return (
        <div style={{ padding: '80px 10%', color: 'white' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>Get in <span style={{ color: '#6366f1' }}>Touch</span></h1>
                    <p style={{ color: '#9ca3af', margin: '20px 0' }}>Have questions? We'd love to hear from you.</p>
                    
                    <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ display: 'flex', gap: '15px' }}><Mail color="#6366f1"/> javedka.pbh@gmail.com</div>
                        <div style={{ display: 'flex', gap: '15px' }}><Phone color="#6366f1"/> +91 9004655188</div>
                        <div style={{ display: 'flex', gap: '15px' }}><MapPin color="#6366f1"/> Chandigarh University, Lucknow</div>
                    </div>
                </div>

                <form onSubmit={sendMessage} className="auth-card" style={{ width: '100%' }}>
                    <input className="auth-input" placeholder="Your Name" required />
                    <input className="auth-input" type="email" placeholder="Your Email" required />
                    <textarea className="auth-input" style={{ minHeight: '120px' }} placeholder="Your Message" required />
                    <button className="auth-btn" type="submit">Send Message</button>
                </form>
            </div>
        </div>
    );
}
export default Contact;