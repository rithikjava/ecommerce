import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiTruck, FiCheckCircle } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { orderAPI } from '../api/services';
import { formatPrice, formatDate } from '../utils/helpers';
import { toast } from 'react-toastify';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getOrders();
      setOrders(response.data.orders || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <FiPackage className="text-yellow-500" size={24} />;
      case 'processing':
        return <FiPackage className="text-blue-500" size={24} />;
      case 'shipped':
        return <FiTruck className="text-blue-600" size={24} />;
      case 'delivered':
        return <FiCheckCircle className="text-green-500" size={24} />;
      case 'cancelled':
        return <FiPackage className="text-red-500" size={24} />;
      default:
        return <FiPackage size={24} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredOrders = filter === 'all'
    ? orders
    : orders.filter(order => order.orderStatus === filter);

  if (loading) {
    return (
      <div className="container-main py-12 min-h-screen">
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-lg animate-pulse">
              <div className="h-4 bg-gray-200 rounded mb-2 w-1/3"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-main py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Order History</h1>

        {/* Filters */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-600'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {filteredOrders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 bg-white rounded-lg"
          >
            <FiPackage size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">No orders yet</h2>
            <p className="text-gray-600 mb-8">You haven't placed any orders yet</p>
            <Link to="/products" className="btn-primary">
              Start Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Link
                  to={`/orders/${order._id}`}
                  className="card hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-6">
                      <div className="p-4 bg-gray-100 rounded-lg">
                        {getStatusIcon(order.orderStatus)}
                      </div>

                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          Order #{order._id.slice(-8).toUpperCase()}
                        </h3>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Order Date</p>
                            <p className="font-medium text-gray-900">
                              {formatDate(order.createdAt)}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-600">Total Amount</p>
                            <p className="font-medium text-gray-900">
                              {formatPrice(order.totalAmount)}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-600">Items</p>
                            <p className="font-medium text-gray-900">
                              {order.products?.length || 0} item{order.products?.length !== 1 ? 's' : ''}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-600">Payment</p>
                            <p className="font-medium capitalize text-gray-900">
                              {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium capitalize ${getStatusColor(order.orderStatus)}`}>
                        {order.orderStatus}
                      </span>

                      {order.trackingNumber && (
                        <p className="text-xs text-gray-600 mt-3">
                          Tracking: {order.trackingNumber}
                        </p>
                      )}

                      {order.estimatedDelivery && (
                        <p className="text-xs text-gray-600 mt-1">
                          Est. Delivery: {formatDate(order.estimatedDelivery)}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Product Preview */}
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      {order.products?.slice(0, 3).map((item, idx) => (
                        <span key={idx}>
                          {item.product?.title?.substring(0, 15)}...
                          {idx < Math.min(order.products.length - 1, 2) && ', '}
                        </span>
                      ))}
                      {order.products?.length > 3 && (
                        <span>+{order.products.length - 3} more</span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
