import Layout from '@/components/Layout';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '@/data/products';
import { useWishlistStore } from '@/stores/wishlistStore';
import { Star, ShoppingCart, Heart, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';
import AddToCartSheet from '@/components/AddToCartSheet';

export default function ProductDetail() {
  const params = useParams();
  const id = Number(params.id);
  const product = getProductById(id);
  const [openSheet, setOpenSheet] = useState(false);
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
            <p className="text-gray-600 mb-8">We couldn't find the product you're looking for.</p>
            <Link
              to="/products"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <img src={product.image} alt={product.name} className="w-full h-auto rounded-md" />
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs text-gray-500 mb-1 uppercase">{product.category}</div>
                <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
              </div>
              <button
                onClick={() => {
                  if (isInWishlist(product.id)) removeFromWishlist(product.id);
                  else addToWishlist({ id: product.id, name: product.name, price: product.price, image: product.image });
                }}
                className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                aria-label="Toggle wishlist"
              >
                <Heart className={`h-6 w-6 ${isInWishlist(product.id) ? 'text-red-500 fill-current' : 'text-gray-600'}`} />
              </button>
            </div>

            {/* Rating */}
            <div className="flex items-center mt-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-current'
                      : i < product.rating
                        ? 'text-yellow-400 fill-current opacity-50'
                        : 'text-gray-300'
                      }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600 ml-2">{product.rating} • {product.reviews} reviews</span>
            </div>

            {/* Price */}
            <div className="mt-4 flex items-center space-x-3">
              <span className="text-2xl font-bold text-gray-900">${product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
              )}
              {discount > 0 && (
                <span className="text-sm bg-red-500 text-white px-2 py-1 rounded">-{discount}%</span>
              )}
            </div>

            {/* Stock */}
            <div className="mt-2 flex items-center text-sm">
              {product.inStock ? (
                <span className="flex items-center text-green-600"><CheckCircle className="h-4 w-4 mr-1" /> In stock</span>
              ) : (
                <span className="flex items-center text-red-600"><XCircle className="h-4 w-4 mr-1" /> Out of stock</span>
              )}
            </div>

            {/* Actions */}
            <div className="mt-6 flex items-center space-x-4">
              <button
                onClick={() => setOpenSheet(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 flex items-center"
              >
                <ShoppingCart className="h-5 w-5 mr-2" /> Add to Cart
              </button>
              <button
                onClick={() => {
                  if (isInWishlist(product.id)) removeFromWishlist(product.id);
                  else addToWishlist({ id: product.id, name: product.name, price: product.price, image: product.image });
                }}
                className="px-6 py-3 rounded-md border border-gray-300 hover:bg-gray-50 transition-colors duration-200"
              >
                {isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Description */}
            <div className="mt-8">
              <h2 className="text-xl font-semibold mb-2">Description</h2>
              <p className="text-gray-700">{product.description}</p>
            </div>

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-2">Features</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  {product.features.map((f, idx) => (
                    <li key={idx}>{f}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Back link */}
        <div className="mt-10">
          <Link to="/products" className="text-blue-600 hover:text-blue-800">← Back to Products</Link>
        </div>
      </div>
      {product && (
        <AddToCartSheet
          open={openSheet}
          onClose={() => setOpenSheet(false)}
          product={{
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            originalPrice: product.originalPrice,
          }}
        />
      )}
    </Layout>
  );
}
