import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

function AdminOrders() {
    const [orders, setOrders] = useState([]);

    const fetchAllOrders = async () => {
        const res = await axios.get('http://localhost:8080/api/orders/all');
        setOrders(res.data);
    };

    useEffect(() => { fetchAllOrders(); }, []);

    const updateStatus = async (id, status) => {
        try {
            await axios.put(`http://localhost:8080/api/orders/update-status/${id}`, { status });
            toast.success("Order Updated!");
            fetchAllOrders();
        } catch (err) { toast.error("Update failed"); }
    };

    return (
        <div style={{ padding: '40px', color: 'white' }}>
            <h2>Customer Orders</h2>
            <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
                <thead style={{ background: '#6366f1' }}>
                    <tr>
                        <th style={{ padding: '10px' }}>Order ID</th>
                        <th>Customer</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(o => (
                        <tr key={o.id} style={{ borderBottom: '1px solid #374151' }}>
                            <td style={{ padding: '15px' }}>#{o.id}</td>
                            <td>{o.username}</td>
                            <td>₹{o.totalAmount}</td>
                            <td style={{ color: o.status === 'DELIVERED' ? '#10b981' : '#f59e0b' }}>{o.status}</td>
                            <td>
                                <select onChange={(e) => updateStatus(o.id, e.target.value)} style={{ background: '#1f2937', color: 'white', padding: '5px' }}>
                                    <option value="">Update</option>
                                    <option value="SHIPPED">Shipped</option>
                                    <option value="DELIVERED">Delivered</option>
                                    <option value="CANCELLED">Cancelled</option>
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default AdminOrders;