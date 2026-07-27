const Cart = require('../models/Cart');

const addToCart = async (req, res) => {
    try {
        const { book_id, quantity } = req.body;
        const user_id = req.user.id;

        if (!book_id || !quantity) {
            return res.status(400).json({ message: 'Please provide book_id and quantity' });
        }

        // Check if book already in cart
        let cartItem = await Cart.findOne({ user_id, book_id });

        if (cartItem) {
            // Update quantity
            cartItem.quantity += parseInt(quantity);
            await cartItem.save();
        } else {
            // Insert new item
            await Cart.create({
                user_id,
                book_id,
                quantity: parseInt(quantity)
            });
        }

        res.status(201).json({ message: 'Added to cart successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const getCart = async (req, res) => {
    try {
        const user_id = req.user.id;

        const cartItems = await Cart.find({ user_id }).populate('book_id');

        // Transform to match previous structure
        const formattedCart = cartItems.map(item => ({
            cart_id: item._id,
            quantity: item.quantity,
            ...item.book_id.toObject()
        }));

        res.json(formattedCart);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const updateCartItem = async (req, res) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body;
        const user_id = req.user.id;

        if (!quantity || quantity < 1) {
            return res.status(400).json({ message: 'Invalid quantity' });
        }

        const cartItem = await Cart.findOneAndUpdate(
            { _id: id, user_id },
            { quantity },
            { new: true }
        );

        if (!cartItem) {
            return res.status(404).json({ message: 'Cart item not found' });
        }

        res.json({ message: 'Cart updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

const deleteCartItem = async (req, res) => {
    try {
        const { id } = req.params;
        const user_id = req.user.id;

        const cartItem = await Cart.findOneAndDelete({ _id: id, user_id });

        if (!cartItem) {
            return res.status(404).json({ message: 'Cart item not found' });
        }

        res.json({ message: 'Item removed from cart' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    addToCart,
    getCart,
    updateCartItem,
    deleteCartItem
};
