import express from 'express';
import Cart from '../models/Cart.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Helper to get populated cart
const getPopulatedCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId }).populate('items.product');
  if (!cart) {
    cart = new Cart({ user: userId, items: [] });
    await cart.save();
  }
  return cart;
};

// GET / - Retrieve user's cart
router.get('/', protect, async (req, res) => {
  try {
    const cart = await getPopulatedCart(req.user._id);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST / - Add/Update item in cart
router.post('/', protect, async (req, res) => {
  const { productId, quantity } = req.body;
  const qty = Number(quantity) || 1;

  try {
    if (!productId) {
      return res.status(400).json({ message: 'Product ID is required' });
    }

    const cart = await getPopulatedCart(req.user._id);
    
    // Check if item already exists in cart
    const itemIndex = cart.items.findIndex(item => item.product && item.product._id.toString() === productId.toString());
    
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += qty;
    } else {
      cart.items.push({ product: productId, quantity: qty });
    }

    await cart.save();
    const updatedCart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /sync - Merge guest cart items
router.post('/sync', protect, async (req, res) => {
  const { items } = req.body; // Array of { product: { _id }, quantity } or similar

  try {
    if (!Array.isArray(items)) {
      return res.status(400).json({ message: 'Items must be an array' });
    }

    const cart = await getPopulatedCart(req.user._id);

    for (const syncItem of items) {
      const prodId = syncItem.product?._id || syncItem.productId || syncItem.product;
      const qty = Number(syncItem.quantity) || 1;

      if (!prodId) continue;

      const itemIndex = cart.items.findIndex(item => item.product && item.product._id.toString() === prodId.toString());
      if (itemIndex > -1) {
        // Set it to the max of current vs synced, or add. Max is safer to prevent duplicates from double syncs.
        cart.items[itemIndex].quantity = Math.max(cart.items[itemIndex].quantity, qty);
      } else {
        cart.items.push({ product: prodId, quantity: qty });
      }
    }

    await cart.save();
    const updatedCart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /:productId - Update item quantity in cart
router.put('/:productId', protect, async (req, res) => {
  const { productId } = req.params;
  const { quantity } = req.body;
  const qty = Number(quantity);

  try {
    if (isNaN(qty) || qty < 0) {
      return res.status(400).json({ message: 'Invalid quantity' });
    }

    const cart = await getPopulatedCart(req.user._id);
    const itemIndex = cart.items.findIndex(item => item.product && item.product._id.toString() === productId.toString());

    if (itemIndex > -1) {
      if (qty === 0) {
        cart.items.splice(itemIndex, 1);
      } else {
        cart.items[itemIndex].quantity = qty;
      }
      await cart.save();
    } else {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    const updatedCart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /:productId - Remove item from cart
router.delete('/:productId', protect, async (req, res) => {
  const { productId } = req.params;

  try {
    const cart = await getPopulatedCart(req.user._id);
    cart.items = cart.items.filter(item => item.product && item.product._id.toString() !== productId.toString());
    await cart.save();
    
    const updatedCart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE / - Clear cart
router.delete('/', protect, async (req, res) => {
  try {
    const cart = await getPopulatedCart(req.user._id);
    cart.items = [];
    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
