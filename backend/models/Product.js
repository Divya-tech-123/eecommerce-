import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  discountPrice: { type: Number },
  category: { type: String, required: true },
  image: { type: String, required: true },
  rating: { type: Number, default: 0 },
  countInStock: { type: Number, default: 10 }
}, {
  timestamps: true
});

const Product = mongoose.model('Product', productSchema);
export default Product;
