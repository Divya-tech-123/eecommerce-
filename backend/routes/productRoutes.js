import express from 'express';
import Product from '../models/Product.js';
import { protect } from '../middleware/authMiddleware.js';
import { saveBase64Image } from '../utils/imageUpload.js';

const router = express.Router();

// Get unique categories list
router.get('/categories', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all products (with search, category filtering, sorting, and pagination)
router.get('/', async (req, res) => {
  try {
    const { search, category, sort, page, limit } = req.query;
    let query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Sorting setup
    let sortQuery = {};
    if (sort === 'priceAsc') {
      sortQuery.price = 1;
    } else if (sort === 'priceDesc') {
      sortQuery.price = -1;
    } else if (sort === 'ratingDesc') {
      sortQuery.rating = -1;
    } else {
      sortQuery.createdAt = -1; // default: newest
    }

    // Pagination setup
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 8; // Default limit 8 products
    const skipNum = (pageNum - 1) * limitNum;

    const totalCount = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sortQuery)
      .skip(skipNum)
      .limit(limitNum);

    res.json({
      products,
      page: pageNum,
      pages: Math.ceil(totalCount / limitNum),
      totalProducts: totalCount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create product (Protected)
router.post('/', protect, async (req, res) => {
  try {
    const { name, description, price, discountPrice, category, countInStock, image } = req.body;

    if (!name || !description || !price || !category || !image) {
      return res.status(400).json({ message: 'Please fill in all required fields.' });
    }

    let imageUrl = '';
    try {
      const savedPath = saveBase64Image(image);
      if (savedPath.startsWith('/uploads/')) {
        imageUrl = `${req.protocol}://${req.get('host')}${savedPath}`;
      } else {
        imageUrl = savedPath;
      }
    } catch (err) {
      return res.status(400).json({ message: err.message });
    }

    const product = new Product({
      name,
      description,
      price: Number(price),
      discountPrice: discountPrice ? Number(discountPrice) : undefined,
      category,
      countInStock: countInStock ? Number(countInStock) : 10,
      image: imageUrl,
      rating: 0
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, description, price, discountPrice, category, countInStock, image } = req.body;
    const updateFields = {};
    if (name) updateFields.name = name;
    if (description) updateFields.description = description;
    if (price) updateFields.price = Number(price);
    if (discountPrice) updateFields.discountPrice = Number(discountPrice);
    if (category) updateFields.category = category;
    if (countInStock) updateFields.countInStock = Number(countInStock);
    if (image) {
      // handle base64 image upload similar to create
      let imageUrl = '';
      try {
        const savedPath = saveBase64Image(image);
        imageUrl = savedPath.startsWith('/uploads/') ? `${req.protocol}://${req.get('host')}${savedPath}` : savedPath;
        updateFields.image = imageUrl;
      } catch (err) {
        return res.status(400).json({ message: err.message });
      }
    }
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, updateFields, { new: true });
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
