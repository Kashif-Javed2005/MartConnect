import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Camera, Globe, Code2 } from 'lucide-react'; 
import toast from 'react-hot-toast';

function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Enter Email first! 📧");
      return;
    }
    toast.success("Subscribed to MartConnect! 🔥");
    setEmail('');
  };

  return (
    <footer>
      <div className="footer-grid">
        {/*  Brand Section */}
        <div className="footer-brand">
          <h2>MartConnect<span>.</span></h2>
          <p>
            We are redefining the gadget shopping experience with premium technology, 
            military-grade security, and lightning-fast delivery across India.
          </p>
          <div className="footer-socials">
            {/* Social media icons with links (replace '#' with actual URLs) */}
            <a href="#" className="social-icon" title="Socials"><Camera size={18} /></a>
            <a href="#" className="social-icon" title="Website"><Globe size={18} /></a> 
            <a href="#" className="social-icon" title="Developers"><Code2 size={18} /></a>
          </div>
        </div>

        {/* --- Quick Links --- */}
        <div className="footer-column">
          <h4>Explore</h4>
          <ul className="footer-links">
            <li className="footer-link-item"><Link to="/">Home</Link></li>
            <li className="footer-link-item"><Link to="/wishlist">Wishlist</Link></li>
            <li className="footer-link-item"><Link to="/about">Our Story</Link></li>
            <li className="footer-link-item"><Link to="/contact">Help Center</Link></li>
          </ul>
        </div>

        {/* --- Newsletter --- */}
        <div className="footer-column">
          <h4>Newsletter</h4>
          <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginBottom: '15px', lineHeight: '1.5' }}>
            Get the latest tech updates and exclusive deals.
          </p>
          <form onSubmit={handleSubscribe} style={{ position: 'relative' }}>
            <input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address" 
              className="auth-input"
              style={{ margin: 0, paddingRight: '50px', fontSize: '0.9rem', background: 'rgba(255,255,255,0.05)' }} 
            />
            <button 
              type="submit"
              style={{ 
                position: 'absolute', right: '5px', top: '5px', bottom: '5px',
                background: 'var(--primary-gradient)', border: 'none', color: 'white',
                borderRadius: '8px', width: '40px', cursor: 'pointer', display: 'flex',
                justifyContent: 'center', alignItems: 'center'
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>

        {/* --- Contact Info --- */}
        <div className="footer-column">
          <h4>Contact Us</h4>
          <ul className="footer-links" style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
            <li style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
              <MapPin size={18} color="#ff0080" /> Pratapgarh, UP
            </li>
            <li style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
              <Mail size={18} color="#ff0080" /> support@martconnect.in
            </li>
            <li style={{ display: 'flex', gap: '10px' }}>
              <Phone size={18} color="#ff0080" /> +91 9004655188
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 MartConnect | Designed with ❤️ by Kashif Javed</p>
      </div>
    </footer>
  );
}

export default Footer;