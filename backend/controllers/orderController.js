const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Book = require('../models/Book');
const mongoose = require('mongoose');

const createOrder = async (req, res) => {
    // ... (keep this)
    try {
        const user_id = req.user.id;

        // Fetch cart items
        const cartItems = await Cart.find({ user_id }).populate('book_id');

        if (cartItems.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        // Check stock availability
        for (const item of cartItems) {
            if (item.book_id.stock < item.quantity) {
                return res.status(400).json({ message: `Insufficient stock for book: ${item.book_id.title}` });
            }
        }

        // Calculate total amount and structure items
        let total_amount = 0;
        const orderItems = cartItems.map(item => {
            const price = item.book_id.price;
            total_amount += price * item.quantity;
            return {
                book_id: item.book_id._id,
                quantity: item.quantity,
                price: price
            };
        });

        // Generate a simple unique order ID
        const order_id = 'ORD' + Date.now();

        // Use a session for atomicity
        const session = await mongoose.startSession();
        session.startTransaction();

        try {
            // Create Order
            await Order.create([{
                order_id,
                user_id,
                total_amount,
                items: orderItems
            }], { session });

            // Update book stock
            for (const item of orderItems) {
                await Book.findByIdAndUpdate(
                    item.book_id,
                    { $inc: { stock: -item.quantity } },
                    { session }
                );
            }

            // Clear Cart
            await Cart.deleteMany({ user_id }, { session });

            await session.commitTransaction();
            session.endSession();

            res.status(201).json({ order_id, message: 'Order placed successfully' });

        } catch (error) {
            await session.abortTransaction();
            session.endSession();
            throw error;
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getOrderById = async (req, res) => {
    try {
        const user_id = req.user.id;
        const { id } = req.params;

        const order = await Order.findOne({ order_id: id, user_id }).populate('items.book_id');

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        // Format items to match previous structure
        const formattedOrder = order.toObject();
        formattedOrder.items = order.items.map(item => ({
            quantity: item.quantity,
            price: item.price,
            title: item.book_id ? item.book_id.title : 'Unknown Book'
        }));

        res.json(formattedOrder);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getReceipt = async (req, res) => {
    try {
        const user_id = req.user.id;
        const { id } = req.params;

        const order = await Order.findOne({ order_id: id, user_id }).populate('items.book_id');

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        const formattedOrder = order.toObject();
        formattedOrder.items = order.items.map(item => ({
            quantity: item.quantity,
            price: item.price,
            title: item.book_id ? item.book_id.title : 'Unknown Book'
        }));

        res.json(formattedOrder);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    createOrder,
    getOrderById,
    getReceipt
};
