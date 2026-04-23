import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { PackagePlus, Trash2, Image as ImageIcon } from 'lucide-react';

function AdminDashboard() {
    const [products, setProducts] = useState([]);
    const [product, setProduct] = useState({ name: '', price: '', category: '', description: '', stock: '', image: '' });

    // 1. Load products
    const fetchProducts = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/products');
            setProducts(res.data);
        } catch (err) { console.error(err); }
    };

    useEffect(() => { fetchProducts(); }, []);

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        
        if (!file) return;

        // 10MB = 10 * 1024 * 1024 bytes ≈ 10,485,760
        const MAX_SIZE_BYTES = 10485760; 

        if (file.size > MAX_SIZE_BYTES) {
            toast.error("Bhai, 10MB se badi image mat dalo!");
            e.target.value = ""; // Input field cleared
            setProduct({ ...product, image: '' }); // reset product image in state
            return;
        }

        // 2. Base64 Conversion if size is okay
        const reader = new FileReader();
        reader.onloadend = () => {
            setProduct({ ...product, image: reader.result });
        };
        reader.readAsDataURL(file);
    };

    // 2. Add Product
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if(!product.image) {
            toast.error("Please upload a product image!");
            return;
        }

        const finalProduct = { 
            ...product, 
            price: parseInt(product.price) || 0, 
            stock: parseInt(product.stock) || 0 
        };

        try {
            await axios.post('http://localhost:8080/api/products/add', finalProduct);
            toast.success("Product Live with Image! 🚀");
            setProduct({ name: '', price: '', category: '', description: '', stock: '', image: '' });
            fetchProducts(); 
        } catch (err) { 
            toast.error("Error adding product. Check if image string is too large."); 
        }
    };

    // 3. Delete Product
    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await axios.delete(`http://localhost:8080/api/products/${id}`);
                toast.success("Product Removed");
                fetchProducts();
            } catch (err) { toast.error("Delete failed"); }
        }
    };

    return (
        <div style={{ padding: '40px 5%', color: 'white' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '40px' }}>
                
                {/* Left Side: Add Product Form */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="auth-card" style={{ height: 'fit-content' }}>
                    <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <PackagePlus color="#6366f1" /> New Product
                    </h2>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <input className="auth-input" name="name" value={product.name} onChange={handleChange} placeholder="Name" required />
                        
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <input className="auth-input" name="price" type="number" value={product.price} onChange={handleChange} placeholder="Price" required />
                            <input className="auth-input" name="stock" type="number" value={product.stock} onChange={handleChange} placeholder="Stock" required />
                        </div>

                        <select className="auth-input" name="category" value={product.category} onChange={handleChange} required style={{ background: '#1f2937' }}>
                            <option value="">Category</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Fashion">Fashion</option>
                            <option value="Accessories">Accessories</option>
                            <option value="Home">Home & Kitchen</option>
                        </select>

                        <textarea className="auth-input" name="description" value={product.description} onChange={handleChange} placeholder="Description" rows="3" required />

                        {/* --- IMAGE UPLOAD INPUT --- */}
                        <div style={{ position: 'relative' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.8rem', color: '#6366f1' }}>PRODUCT IMAGE (Max 10MB)</label>
                            <input 
                                type="file" 
                                accept="image/*" 
                                onChange={handleImageChange} 
                                style={{ color: '#9ca3af', fontSize: '0.8rem' }}
                            />
                            {product.image && (
                                <div style={{ position: 'relative', marginTop: '10px' }}>
                                    <img src={product.image} alt="Preview" style={{ width: '100px', borderRadius: '8px', border: '1px solid #6366f1' }} />
                                    <p style={{ fontSize: '0.6rem', color: '#10b981', marginTop: '4px' }}>Image Ready ✅</p>
                                </div>
                            )}
                        </div>

                        <button type="submit" className="auth-btn">Publish Product</button>
                    </form>
                </motion.div>

                {/* Right Side: Inventory Table */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <h2 style={{ marginBottom: '20px' }}>Inventory Management</h2>
                    <div className="table-container" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }}>
                                <tr>
                                    <th style={{ padding: '15px' }}>Image</th>
                                    <th>Product</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <AnimatePresence>
                                    {products.map((p) => (
                                        <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                            <td style={{ padding: '15px' }}>
                                                {p.image ? (
                                                    <img src={p.image} alt="product" style={{ width: '40px', height: '40px', borderRadius: '5px', objectFit: 'cover' }} />
                                                ) : (
                                                    <ImageIcon size={20} color="#374151" />
                                                )}
                                            </td>
                                            <td>{p.name}</td>
                                            <td><span style={{ fontSize: '0.8rem', background: '#374151', padding: '4px 8px', borderRadius: '5px' }}>{p.category}</span></td>
                                            <td>₹{p.price}</td>
                                            <td>{p.stock}</td>
                                            <td>
                                                <button onClick={() => handleDelete(p.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
export default AdminDashboard;