import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide product title'],
      trim: true,
      maxlength: 200
    },
    description: {
      type: String,
      required: [true, 'Please provide product description'],
      maxlength: 5000
    },
    price: {
      type: Number,
      required: [true, 'Please provide product price'],
      min: 0
    },
    originalPrice: {
      type: Number,
      default: null
    },
    category: {
      type: String,
      required: [true, 'Please provide product category'],
      enum: [
        'Electronics',
        'Fashion',
        'Home & Garden',
        'Sports',
        'Toys',
        'Books',
        'Beauty',
        'Food & Beverage',
        'Others'
      ]
    },
    images: [
      {
        url: String,
        publicId: String
      }
    ],
    stock: {
      type: Number,
      required: [true, 'Please provide stock quantity'],
      min: 0
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    numReviews: {
      type: Number,
      default: 0
    },
    reviews: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
        },
        name: String,
        rating: Number,
        comment: String,
        createdAt: {
          type: Date,
          default: Date.now
        }
      }
    ],
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    tags: [String],
    sku: {
      type: String,
      unique: true,
      sparse: true
    }
  },
  { timestamps: true }
);

// Create index for search
productSchema.index({ title: 'text', description: 'text', category: 'text' });

export default mongoose.model('Product', productSchema);
