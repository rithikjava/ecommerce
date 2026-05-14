import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

dotenv.config();

const dummyProducts = [
  // Electronics
  {
    title: 'iPhone 15 Pro Max',
    description: 'Latest Apple flagship with A17 Pro chip, advanced camera system, and titanium design. 6.7-inch Super Retina XDR display with 120Hz ProMotion.',
    price: 99999,
    originalPrice: 119999,
    category: 'Electronics',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=iPhone+15+Pro+Max',
        publicId: 'iphone15promax'
      }
    ],
    stock: 45,
    rating: 4.8,
    numReviews: 2350
  },
  {
    title: 'Samsung Galaxy S24 Ultra',
    description: 'Premium Android flagship with Snapdragon 8 Gen 3, 200MP main camera, and 6.8-inch Dynamic AMOLED 2X display. Best for photography enthusiasts.',
    price: 94999,
    originalPrice: 109999,
    category: 'Electronics',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Samsung+Galaxy+S24',
        publicId: 'galaxys24ultra'
      }
    ],
    stock: 32,
    rating: 4.7,
    numReviews: 1890
  },
  {
    title: 'Sony WH-1000XM5 Headphones',
    description: 'Industry-leading noise cancellation with 30-hour battery life. Premium sound quality with active noise cancelling technology.',
    price: 29999,
    originalPrice: 34999,
    category: 'Electronics',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Sony+WH1000XM5',
        publicId: 'sonywh1000xm5'
      }
    ],
    stock: 78,
    rating: 4.9,
    numReviews: 5678
  },
  {
    title: 'iPad Pro 12.9-inch M2',
    description: 'Powerful tablet with M2 chip, 12.9-inch Liquid Retina XDR display, and ProMotion 120Hz. Perfect for creative professionals.',
    price: 89999,
    originalPrice: 99999,
    category: 'Electronics',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=iPad+Pro+M2',
        publicId: 'ipadprom2'
      }
    ],
    stock: 28,
    rating: 4.6,
    numReviews: 1240
  },
  {
    title: 'MacBook Pro 16-inch M3 Max',
    description: 'Ultimate laptop for professionals with 16-core GPU, 16GB unified memory, and 512GB SSD. Up to 22 hours of battery life.',
    price: 189999,
    originalPrice: 199999,
    category: 'Electronics',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=MacBook+Pro+16',
        publicId: 'macbookpro16'
      }
    ],
    stock: 15,
    rating: 4.9,
    numReviews: 890
  },
  // Fashion
  {
    title: 'Blue Denim Slim Fit Jeans',
    description: 'Premium quality denim with perfect fit and comfort. Available in multiple sizes. Machine washable and long-lasting fabric.',
    price: 1599,
    originalPrice: 2499,
    category: 'Fashion',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Denim+Jeans',
        publicId: 'bluejeans'
      }
    ],
    stock: 150,
    rating: 4.5,
    numReviews: 2340
  },
  {
    title: 'Casual White T-Shirt',
    description: 'Comfortable 100% cotton t-shirt perfect for everyday wear. Available in S, M, L, XL, XXL sizes.',
    price: 399,
    originalPrice: 799,
    category: 'Fashion',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=White+T-Shirt',
        publicId: 'whitetshirt'
      }
    ],
    stock: 200,
    rating: 4.4,
    numReviews: 3120
  },
  {
    title: 'Leather Formal Shoes',
    description: 'Premium leather formal shoes for office and special occasions. Comfortable and durable. Black color.',
    price: 2999,
    originalPrice: 4999,
    category: 'Fashion',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Formal+Shoes',
        publicId: 'formalshoes'
      }
    ],
    stock: 85,
    rating: 4.6,
    numReviews: 1560
  },
  {
    title: 'Summer Floral Dress',
    description: 'Lightweight and breathable summer dress with beautiful floral print. Perfect for casual outings and beach wear.',
    price: 1299,
    originalPrice: 2199,
    category: 'Fashion',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Floral+Dress',
        publicId: 'floraldress'
      }
    ],
    stock: 92,
    rating: 4.3,
    numReviews: 890
  },
  // Home & Garden
  {
    title: 'Stainless Steel Kitchen Knife Set',
    description: '6-piece professional kitchen knife set with ergonomic handles. Perfect for chopping, slicing, and dicing.',
    price: 2499,
    originalPrice: 4499,
    category: 'Home & Garden',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Knife+Set',
        publicId: 'knifeset'
      }
    ],
    stock: 110,
    rating: 4.7,
    numReviews: 2100
  },
  {
    title: 'LED Smart Bulb 16M Colors',
    description: 'WiFi-enabled smart LED bulb with 16 million color options. Control via smartphone app. Voice compatible.',
    price: 599,
    originalPrice: 1299,
    category: 'Home & Garden',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Smart+Bulb',
        publicId: 'smartbulb'
      }
    ],
    stock: 250,
    rating: 4.8,
    numReviews: 3400
  },
  {
    title: 'Bamboo Cutting Board Set',
    description: 'Set of 3 eco-friendly bamboo cutting boards of different sizes. Durable and water-resistant.',
    price: 899,
    originalPrice: 1499,
    category: 'Home & Garden',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Cutting+Board',
        publicId: 'cuttingboard'
      }
    ],
    stock: 135,
    rating: 4.6,
    numReviews: 1780
  },
  // Sports
  {
    title: 'Professional Yoga Mat',
    description: 'Non-slip yoga mat with carrying strap. TPE material, 6mm thickness, eco-friendly and durable.',
    price: 1299,
    originalPrice: 2499,
    category: 'Sports',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Yoga+Mat',
        publicId: 'yogamat'
      }
    ],
    stock: 89,
    rating: 4.5,
    numReviews: 1230
  },
  {
    title: 'Running Sports Shoes',
    description: 'Lightweight and breathable running shoes with cushioned sole. Perfect for marathon and daily jogging.',
    price: 3499,
    originalPrice: 5999,
    category: 'Sports',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Running+Shoes',
        publicId: 'runningshoes'
      }
    ],
    stock: 76,
    rating: 4.7,
    numReviews: 2890
  },
  {
    title: 'Dumbbells Set 20kg',
    description: 'Adjustable dumbbells set from 2kg to 20kg. Cast iron with rubber coating for safety and durability.',
    price: 4999,
    originalPrice: 7999,
    category: 'Sports',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Dumbbells',
        publicId: 'dumbbells'
      }
    ],
    stock: 45,
    rating: 4.8,
    numReviews: 1650
  },
  // Toys
  {
    title: 'LEGO City Police Station',
    description: 'Build and play set with 890 pieces. Includes police car, helicopter, and minifigures. Recommended for ages 6+',
    price: 2999,
    originalPrice: 4999,
    category: 'Toys',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=LEGO+Police',
        publicId: 'legopolice'
      }
    ],
    stock: 67,
    rating: 4.9,
    numReviews: 2340
  },
  {
    title: 'Hot Wheels Track Set',
    description: 'Exciting track set with loops and jumps. Includes 2 die-cast cars. Perfect for racing games.',
    price: 1599,
    originalPrice: 2499,
    category: 'Toys',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Hot+Wheels',
        publicId: 'hotwheels'
      }
    ],
    stock: 120,
    rating: 4.6,
    numReviews: 1890
  },
  // Books
  {
    title: 'Atomic Habits by James Clear',
    description: 'Bestseller about building good habits and breaking bad ones. Practical strategies for personal improvement.',
    price: 349,
    originalPrice: 599,
    category: 'Books',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Atomic+Habits',
        publicId: 'atomichabits'
      }
    ],
    stock: 200,
    rating: 4.8,
    numReviews: 5670
  },
  {
    title: 'The Midnight Library by Matt Haig',
    description: 'Contemporary fiction exploring life choices and possibilities. A captivating and thought-provoking novel.',
    price: 399,
    originalPrice: 699,
    category: 'Books',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Midnight+Library',
        publicId: 'midnightlibrary'
      }
    ],
    stock: 145,
    rating: 4.7,
    numReviews: 3450
  },
  // Beauty
  {
    title: 'Face Moisturizer Cream',
    description: 'Hydrating face cream with SPF 30. Suitable for all skin types. Dermatologist tested.',
    price: 499,
    originalPrice: 899,
    category: 'Beauty',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Face+Cream',
        publicId: 'facecream'
      }
    ],
    stock: 180,
    rating: 4.5,
    numReviews: 2340
  },
  {
    title: 'Organic Shampoo Bottle',
    description: 'Natural organic shampoo with no harmful chemicals. Suitable for all hair types. 250ml bottle.',
    price: 349,
    originalPrice: 599,
    category: 'Beauty',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Shampoo',
        publicId: 'shampoo'
      }
    ],
    stock: 210,
    rating: 4.6,
    numReviews: 1890
  },
  // Food & Beverage
  {
    title: 'Premium Coffee Beans 1kg',
    description: 'High-quality arabica coffee beans from Brazilian plantations. Rich flavor and aromatic profile.',
    price: 799,
    originalPrice: 1299,
    category: 'Food & Beverage',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Coffee+Beans',
        publicId: 'coffeebeans'
      }
    ],
    stock: 95,
    rating: 4.7,
    numReviews: 1560
  },
  {
    title: 'Dark Chocolate Bar 100g',
    description: '70% dark chocolate with almonds. No artificial flavors. Rich cocoa taste and crunchy texture.',
    price: 199,
    originalPrice: 349,
    category: 'Food & Beverage',
    images: [
      {
        url: 'https://via.placeholder.com/500?text=Dark+Chocolate',
        publicId: 'darkchocolate'
      }
    ],
    stock: 300,
    rating: 4.8,
    numReviews: 2100
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert dummy products
    const insertedProducts = await Product.insertMany(dummyProducts);
    console.log(`Successfully inserted ${insertedProducts.length} products`);

    console.log('Database seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
