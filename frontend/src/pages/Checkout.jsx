import React, { useState, useEffect, useRef, useContext } from 'react';
import axios from 'axios';
import { jsPDF } from 'jspdf';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Checkout = () => {
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const hasPlacedOrder = useRef(false);

    useEffect(() => {
        if (!hasPlacedOrder.current) {
            hasPlacedOrder.current = true;
            placeOrder();
        }
    }, []);

    const placeOrder = async () => {
        try {
            const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/api/orders`);
            const orderRes = await axios.get(`${import.meta.env.VITE_API_URL}/api/orders/${data.order_id}`);
            setOrder(orderRes.data);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    const downloadReceipt = () => {
        if (!order) return;

        const doc = new jsPDF({ unit: 'pt', format: 'a4' });
        const left = 40;
        const right = 555;
        let y = 60;

        doc.setFont('times', 'bold');
        doc.setFontSize(24);
        doc.setTextColor('#7a513c');
        doc.text("Reader's Corner", left, y);

        doc.setFont('times', 'normal');
        doc.setFontSize(11);
        doc.setTextColor('#444');
        doc.text('Premium books, curated for modern readers', left, y + 26);
        doc.text('support@readerscorner.com', left, y + 42);
        doc.text('+91 98765 43210', left, y + 55);
        doc.text('www.readerscorner.com', left, y + 70);

        doc.setDrawColor('#7a513c');
        doc.setLineWidth(1.2);
        doc.line(left, y + 72, right, y + 72);

        y += 95;
        doc.setFontSize(16);
        doc.setTextColor('#333');
        doc.text('Order Receipt', left, y);
        doc.text('INVOICE', right, y, { align: 'right' });

        const orderDate = new Date(order.order_date).toLocaleDateString('en-GB', {
            day: 'numeric', month: 'long', year: 'numeric'
        });

        y += 24;
        doc.setFontSize(11);
        doc.setTextColor('#555');
        doc.text(`Order ID: ${order.order_id}`, left, y);
        doc.text(`Date: ${orderDate}`, left, y + 16);
        doc.text(`Name: ${user?.fullname || 'Valued Customer'}`, right, y, { align: 'right' });
        doc.text(`Email: ${user?.email || 'N/A'}`, right, y + 16, { align: 'right' });

        y += 48;
        doc.setFontSize(12);
        doc.setTextColor('#7a513c');
        doc.text('Items', left, y);

        y += 20;
        doc.setFontSize(10);
        doc.setTextColor('#222');
        const colTitle = left;
        const colQty = 360;
        const colPrice = 450;
        const colTotal = right;

        doc.setFont('times', 'bold');
        doc.text('Title', colTitle, y);
        doc.text('Qty', colQty, y, { align: 'right' });
        doc.text('Price', colPrice, y, { align: 'right' });
        doc.text('Total', colTotal, y, { align: 'right' });

        y += 8;
        doc.setDrawColor('#e4d7c6');
        doc.setLineWidth(0.5);
        doc.line(left, y, right, y);
        y += 18;

        doc.setFont('times', 'normal');
        order.items.forEach(item => {
            const titleLines = doc.splitTextToSize(item.title, 280);
            const rowHeight = 16;
            const rowStart = y;

            titleLines.forEach((line, index) => {
                doc.text(line, colTitle, y + index * rowHeight);
            });

            const lineCount = titleLines.length;
            const rowY = rowStart + (lineCount - 1) * rowHeight;
            const priceText = `Rs ${item.price.toFixed(2)}`;
            const totalPriceText = `Rs ${(item.quantity * item.price).toFixed(2)}`;

            doc.text(String(item.quantity), colQty, rowY, { align: 'right' });
            doc.text(priceText, colPrice, rowY, { align: 'right' });
            doc.text(totalPriceText, colTotal, rowY, { align: 'right' });

            y += lineCount * rowHeight + 14;
        });

        doc.setDrawColor('#7a513c');
        doc.setLineWidth(1);
        doc.line(left, y, right, y);
        y += 24;

        doc.setFont('times', 'bold');
        doc.setTextColor('#333');
        doc.text('Grand Total', colPrice, y, { align: 'right' });
        doc.text(`Rs ${order.total_amount.toFixed(2)}`, colTotal, y, { align: 'right' });

        y += 32;
        doc.setFont('times', 'normal');
        doc.setFontSize(10);
        doc.setTextColor('#666');
        doc.text('Thank you for shopping with Reader’s Corner. We hope to see you again soon!', left, y);

        doc.save(`receipt_${order.order_id}.pdf`);
    };

    if (loading) return <div className="checkout-loading">Processing your order...</div>;

    if (error) return (
        <div className="checkout-error">
            <h2>Error</h2>
            <p>{error}</p>
            <button className="btn btn-primary" onClick={() => navigate('/cart')}>Back to Cart</button>
        </div>
    );

    const formattedDate = new Date(order.order_date).toLocaleDateString('en-GB', {
        day: 'numeric', month: 'long', year: 'numeric'
    });

    return (
        <div className="page-section checkout-page">
            <div className="checkout-header">
                <div>
                    <h2>Order Confirmed</h2>
                    <p className="subtitle">Your purchase is complete. Below is your order summary and receipt.</p>
                </div>
                <div className="receipt-actions">
                    <button className="btn btn-primary" onClick={downloadReceipt}>Download Receipt</button>
                    <button className="btn btn-secondary" onClick={() => navigate('/')}>Continue Shopping</button>
                </div>
            </div>

            <div className="checkout-card">
                <div className="checkout-branding">
                    <div>
                        <h3>Readers's Corner</h3>
                        <p>Premium bookstore for modern readers</p>
                    </div>
                    <div className="brand-info">
                        <span>support@readerscorner.com</span>
                        <span>+91 98765 43210</span>
                        <span>www.readerscorner.com</span>
                    </div>
                </div>

                <div className="checkout-details">
                    <div>
                        <span className="detail-label">Order ID</span>
                        <strong>{order.order_id}</strong>
                    </div>
                    <div>
                        <span className="detail-label">Order Date</span>
                        <strong>{formattedDate}</strong>
                    </div>
                    <div>
                        <span className="detail-label">Status</span>
                        <strong className="status-pill">Confirmed</strong>
                    </div>
                </div>

                <div className="checkout-items">
                    <h3>Order Summary</h3>
                    <div className="checkout-item-grid">
                        <div className="table-header">Book</div>
                        <div className="table-header">Qty</div>
                        <div className="table-header">Price</div>
                        <div className="table-header">Total</div>
                    </div>
                    {order.items.map((item, index) => (
                        <div key={index} className="checkout-item-grid item-row">
                            <div>{item.title}</div>
                            <div>{item.quantity}</div>
                            <div>₹{item.price.toFixed(2)}</div>
                            <div>₹{(item.quantity * item.price).toFixed(2)}</div>
                        </div>
                    ))}
                    <div className="checkout-total-row">
                        <span>Total Amount</span>
                        <strong>₹{order.total_amount.toFixed(2)}</strong>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
