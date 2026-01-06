import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import { useState } from 'react';
import AddToCartSheet from '@/components/AddToCartSheet';
import { useNavigate } from 'react-router-dom';
import { useToastStore } from '@/stores/toastStore';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
}

export default function ProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  rating,
  reviews,
  category
}: ProductCardProps) {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
  const [openSheet, setOpenSheet] = useState(false);
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();
  const navigate = useNavigate();
  const addCart = useCartStore((s) => s.addItem);
  const showToast = useToastStore((s) => s.show);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Product Image */}
      <div className="relative aspect-square">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          onClick={(e) => { e.stopPropagation(); navigate(`/products/${id}`); }}
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs font-bold rounded">
            -{discount}%
          </span>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (isInWishlist(id)) {
              removeFromWishlist(id);
            } else {
              addToWishlist({ id, name, price, image });
            }
          }}
          className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
        >
          <Heart
            className={`h-4 w-4 ${isInWishlist(id) ? 'text-red-500 fill-current' : 'text-gray-600'
              }`}
          />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="text-xs text-gray-500 mb-1 uppercase">{category}</div>
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
          <Link to={`/products/${id}`} className="hover:text-blue-600">
            {name}
          </Link>
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${i < Math.floor(rating)
                  ? 'text-yellow-400 fill-current'
                  : i < rating
                    ? 'text-yellow-400 fill-current opacity-50'
                    : 'text-gray-300'
                  }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-1">({reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-lg font-bold text-gray-900">${price}</span>
            {originalPrice && (
              <span className="text-sm text-gray-500 line-through ml-2">
                ${originalPrice}
              </span>
            )}
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            addCart({ id, name, price, image });
            showToast('Added 1 item to cart');
          }}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </button>
      </div>

      {openSheet && (
        <AddToCartSheet
          open={openSheet}
          onClose={() => setOpenSheet(false)}
          product={{ id, name, price, image, originalPrice }}
        />
      )}
    </div>
  );
}
