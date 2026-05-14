import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
          default: 1
        },
        price: {
          type: Number,
          required: true
        },
        addedAt: {
          type: Date,
          default: Date.now
        }
      }
    ],
    totalItems: {
      type: Number,
      default: 0
    },
    totalPrice: {
      type: Number,
      default: 0,
      min: 0
    },
    couponCode: String,
    discountPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    shippingCost: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  { timestamps: true }
);

// Calculate totals before saving
cartSchema.pre('save', async function(next) {
  try {
    if (this.items.length === 0) {
      this.totalItems = 0;
      this.totalPrice = 0;
    } else {
      this.totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
      let subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      // Apply discount if exists
      if (this.discountPercentage > 0) {
        subtotal = subtotal - (subtotal * this.discountPercentage / 100);
      }
      
      this.totalPrice = subtotal + (this.shippingCost || 0);
    }
    next();
  } catch (error) {
    next(error);
  }
});

export default mongoose.model('Cart', cartSchema);
