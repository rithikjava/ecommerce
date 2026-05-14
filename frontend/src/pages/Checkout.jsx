import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import { orderAPI, cartAPI } from '../api/services';
import { formatPrice } from '../utils/helpers';
import { toast } from 'react-toastify';

const Checkout = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    shippingAddress: {
      fullName: '',
      email: '',
      phone: '',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    },
    billingAddress: {
      fullName: '',
      email: '',
      phone: '',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    },
    paymentMethod: 'stripe',
    sameAsShipping: true
  });

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await cartAPI.getCart();
      setCart(response.data.cart);

      if (!response.data.cart || response.data.cart.items.length === 0) {
        toast.error('Your cart is empty');
        navigate('/cart');
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
      toast.error('Failed to load cart');
      navigate('/cart');
    } finally {
      setLoading(false);
    }
  };

  const handleAddressChange = (field, value, addressType = 'shippingAddress') => {
    setFormData(prev => ({
      ...prev,
      [addressType]: {
        ...prev[addressType],
        [field]: value
      }
    }));
  };

  const handlePlaceOrder = async () => {
    try {
      setSubmitting(true);

      const orderData = {
        shippingAddress: formData.shippingAddress,
        billingAddress: formData.sameAsShipping ? formData.shippingAddress : formData.billingAddress,
        paymentMethod: formData.paymentMethod
      };

      const response = await orderAPI.createOrder(orderData);
      toast.success('Order placed successfully');

      // Clear cart
      await cartAPI.clearCart();

      // Redirect to order confirmation
      setTimeout(() => {
        navigate(`/orders/${response.data.order._id}`);
      }, 1500);
    } catch (error) {
      console.error('Error placing order:', error);
      toast.error(error.response?.data?.message || 'Failed to place order');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container-main py-12 min-h-screen">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-96 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-main py-12">
        <button
          onClick={() => navigate('/cart')}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-8"
        >
          <FiArrowLeft />
          <span>Back to Cart</span>
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            {/* Step Indicator */}
            <div className="flex justify-between mb-8">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-colors ${
                      step >= s
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`flex-1 h-1 mx-2 transition-colors ${
                        step > s ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                    ></div>
                  )}
                </div>
              ))}
            </div>

            {/* Step 1: Shipping Address */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-lg p-8 shadow-sm"
              >
                <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Address</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={formData.shippingAddress.fullName}
                    onChange={(e) => handleAddressChange('fullName', e.target.value)}
                    className="input-field"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.shippingAddress.email}
                    onChange={(e) => handleAddressChange('email', e.target.value)}
                    className="input-field"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.shippingAddress.phone}
                    onChange={(e) => handleAddressChange('phone', e.target.value)}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Country"
                    value={formData.shippingAddress.country}
                    onChange={(e) => handleAddressChange('country', e.target.value)}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Street Address"
                    value={formData.shippingAddress.street}
                    onChange={(e) => handleAddressChange('street', e.target.value)}
                    className="input-field md:col-span-2"
                  />
                  <input
                    type="text"
                    placeholder="City"
                    value={formData.shippingAddress.city}
                    onChange={(e) => handleAddressChange('city', e.target.value)}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    value={formData.shippingAddress.state}
                    onChange={(e) => handleAddressChange('state', e.target.value)}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="ZIP Code"
                    value={formData.shippingAddress.zipCode}
                    onChange={(e) => handleAddressChange('zipCode', e.target.value)}
                    className="input-field"
                  />
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full btn-primary mt-8"
                >
                  Continue to Payment
                </button>
              </motion.div>
            )}

            {/* Step 2: Billing Address */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-lg p-8 shadow-sm"
              >
                <h2 className="text-xl font-bold text-gray-900 mb-6">Billing Address</h2>

                <label className="flex items-center space-x-2 mb-6">
                  <input
                    type="checkbox"
                    checked={formData.sameAsShipping}
                    onChange={(e) => setFormData(prev => ({ ...prev, sameAsShipping: e.target.checked }))}
                    className="w-4 h-4"
                  />
                  <span className="text-gray-700">Same as shipping address</span>
                </label>

                {!formData.sameAsShipping && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.billingAddress.fullName}
                      onChange={(e) => handleAddressChange('fullName', e.target.value, 'billingAddress')}
                      className="input-field"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={formData.billingAddress.email}
                      onChange={(e) => handleAddressChange('email', e.target.value, 'billingAddress')}
                      className="input-field"
                    />
                    <input
                      type="text"
                      placeholder="Street Address"
                      value={formData.billingAddress.street}
                      onChange={(e) => handleAddressChange('street', e.target.value, 'billingAddress')}
                      className="input-field md:col-span-2"
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={formData.billingAddress.city}
                      onChange={(e) => handleAddressChange('city', e.target.value, 'billingAddress')}
                      className="input-field"
                    />
                    <input
                      type="text"
                      placeholder="ZIP Code"
                      value={formData.billingAddress.zipCode}
                      onChange={(e) => handleAddressChange('zipCode', e.target.value, 'billingAddress')}
                      className="input-field"
                    />
                  </div>
                )}

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 btn-secondary"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 btn-primary"
                  >
                    Continue to Payment
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Payment Method */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-lg p-8 shadow-sm"
              >
                <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Method</h2>

                <div className="space-y-4 mb-8">
                  {['stripe', 'razorpay', 'cod', 'bank-transfer'].map((method) => (
                    <label key={method} className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={formData.paymentMethod === method}
                        onChange={(e) => setFormData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                        className="w-4 h-4"
                      />
                      <span className="ml-3 capitalize font-medium text-gray-900">
                        {method === 'cod' ? 'Cash on Delivery' : method === 'bank-transfer' ? 'Bank Transfer' : method.charAt(0).toUpperCase() + method.slice(1)}
                      </span>
                    </label>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 btn-secondary"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={submitting}
                    className="flex-1 btn-primary disabled:opacity-50"
                  >
                    {submitting ? 'Processing...' : 'Place Order'}
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="bg-white rounded-lg p-6 shadow-sm sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h3>

              <div className="space-y-4 max-h-96 overflow-y-auto mb-6">
                {cart.items.map((item) => (
                  <div key={item.product?._id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.quantity}x {item.product?.title?.substring(0, 20)}...</span>
                    <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(cart.totalPrice)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{cart.shippingCost > 0 ? formatPrice(cart.shippingCost) : 'Free'}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-3 border-t">
                  <span>Total</span>
                  <span>{formatPrice(cart.totalPrice + (cart.shippingCost || 0))}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
