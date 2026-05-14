import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { cartAPI } from '../api/services';
import { formatPrice } from '../utils/helpers';
import { toast } from 'react-toastify';

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await cartAPI.getCart();
      setCart(response.data.cart);
    } catch (error) {
      console.error('Error fetching cart:', error);
      toast.error('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await cartAPI.updateCartItem({ productId, quantity: newQuantity });
      await fetchCart();
    } catch (error) {
      toast.error('Failed to update cart');
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      await cartAPI.removeFromCart(productId);
      await fetchCart();
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const handleClearCart = async () => {
    if (!window.confirm('Are you sure you want to clear your cart?')) return;

    try {
      await cartAPI.clearCart();
      await fetchCart();
      toast.success('Cart cleared');
    } catch (error) {
      toast.error('Failed to clear cart');
    }
  };

  if (loading) {
    return (
      <div className="container-main py-12 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white p-6 rounded-lg animate-pulse">
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-gray-200 rounded"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const isEmpty = !cart || !cart.items || cart.items.length === 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-main py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        {isEmpty ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 bg-white rounded-lg"
          >
            <FiShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">Start shopping to add items to your cart</p>
            <Link to="/products" className="btn-primary">
              Continue Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {cart.items.length} item{cart.items.length !== 1 ? 's' : ''} in cart
                  </h2>
                  <button
                    onClick={handleClearCart}
                    className="text-red-600 hover:text-red-700 font-medium text-sm"
                  >
                    Clear Cart
                  </button>
                </div>

                {/* Items */}
                <div className="divide-y">
                  {cart.items.map((item) => (
                    <motion.div
                      key={item.product?._id || item.product}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-6 flex gap-6"
                    >
                      {/* Product Image */}
                      <Link
                        to={`/products/${item.product?._id || item.product}`}
                        className="flex-shrink-0 w-24 h-24 bg-gray-100 rounded-lg overflow-hidden"
                      >
                        <img
                          src={item.product?.images?.[0]?.url || 'https://via.placeholder.com/100'}
                          alt={item.product?.title || 'Product'}
                          className="w-full h-full object-cover"
                        />
                      </Link>

                      {/* Product Info */}
                      <div className="flex-1">
                        <Link
                          to={`/products/${item.product?._id || item.product}`}
                          className="text-lg font-semibold text-gray-900 hover:text-blue-600 line-clamp-2"
                        >
                          {item.product?.title || 'Product'}
                        </Link>
                        <p className="text-gray-600 mt-1">
                          {formatPrice(item.price)}
                        </p>

                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-3 mt-4 w-32 bg-gray-100 rounded-lg p-2">
                          <button
                            onClick={() => handleUpdateQuantity(item.product?._id || item.product, item.quantity - 1)}
                            className="p-1 hover:bg-white rounded transition-colors"
                          >
                            <FiMinus size={16} />
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => handleUpdateQuantity(item.product?._id || item.product, parseInt(e.target.value) || 1)}
                            className="w-12 text-center bg-transparent font-semibold focus:outline-none"
                            min="1"
                          />
                          <button
                            onClick={() => handleUpdateQuantity(item.product?._id || item.product, item.quantity + 1)}
                            className="p-1 hover:bg-white rounded transition-colors"
                          >
                            <FiPlus size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Price & Delete */}
                      <div className="flex flex-col items-end">
                        <p className="text-lg font-bold text-gray-900">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                        <button
                          onClick={() => handleRemoveItem(item.product?._id || item.product)}
                          className="mt-4 text-red-600 hover:text-red-700 p-2 hover:bg-red-50 rounded transition-colors"
                        >
                          <FiTrash2 size={20} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="bg-white rounded-lg p-6 shadow-sm sticky top-24">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Order Summary</h3>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatPrice(cart.totalPrice)}</span>
                  </div>
                  {cart.discountPercentage > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount ({cart.discountPercentage}%)</span>
                      <span>-{formatPrice(cart.totalPrice * (cart.discountPercentage / 100))}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>{cart.shippingCost > 0 ? formatPrice(cart.shippingCost) : 'Free'}</span>
                  </div>
                  <div className="border-t pt-4 flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{formatPrice(cart.totalPrice + (cart.shippingCost || 0))}</span>
                  </div>
                </div>

                {/* Coupon Code */}
                <div className="mb-6">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    className="input-field"
                  />
                </div>

                {/* Checkout Button */}
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full btn-primary mb-3"
                >
                  Proceed to Checkout
                </button>

                <Link
                  to="/products"
                  className="block w-full btn-secondary text-center"
                >
                  Continue Shopping
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
