import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { formatPrice, calculateDiscount } from '../utils/helpers.js';

const ProductCard = ({ product, onAddToCart }) => {
  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="card group"
    >
      {/* Image Container */}
      <Link to={`/products/${product._id}`} className="relative overflow-hidden rounded-lg mb-4 h-48">
        <img
          src={product.images?.[0]?.url || 'https://via.placeholder.com/300'}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            -{discount}%
          </div>
        )}
        {product.stock < 10 && product.stock > 0 && (
          <div className="absolute bottom-2 left-2 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-semibold">
            Only {product.stock} left
          </div>
        )}
      </Link>

      {/* Product Info */}
      <Link to={`/products/${product._id}`} className="mb-2">
        <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">
          {product.category}
        </p>
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {product.title}
        </h3>
      </Link>

      {/* Rating */}
      <div className="flex items-center space-x-2 mb-3">
        <div className="flex text-yellow-400">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}>
              ★
            </span>
          ))}
        </div>
        <span className="text-xs text-gray-500">({product.numReviews})</span>
      </div>

      {/* Price */}
      <div className="flex items-center space-x-2 mb-4">
        <span className="text-lg font-bold text-gray-900">
          {formatPrice(product.price)}
        </span>
        {product.originalPrice && (
          <span className="text-sm text-gray-500 line-through">
            {formatPrice(product.originalPrice)}
          </span>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <button
          onClick={() => onAddToCart(product._id)}
          disabled={product.stock === 0}
          className={`flex-1 py-2 px-3 rounded-lg font-medium flex items-center justify-center space-x-2 transition-colors ${
            product.stock === 0
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          <FiShoppingCart size={16} />
          <span>{product.stock === 0 ? 'Out of Stock' : 'Add'}</span>
        </button>
        <button className="py-2 px-3 rounded-lg border border-gray-200 hover:border-red-500 text-gray-600 hover:text-red-500 transition-colors">
          <FiHeart size={18} />
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
