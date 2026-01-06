import { Link, useNavigate } from 'react-router-dom';
import { Star } from 'lucide-react';

interface DealProductCardProps {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  description: string;
}

export default function DealProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  rating,
  reviews,
  description,
}: DealProductCardProps) {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
  const save = originalPrice ? (originalPrice - price) : 0;
  const navigate = useNavigate();

  return (
    <div
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden cursor-pointer"
      onClick={() => navigate(`/products/${id}`)}
    >
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-40 object-cover"
          onClick={(e) => { e.stopPropagation(); navigate(`/products/${id}`); }}
        />
        {discount > 0 && (
          <span className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-md">
            {discount}%
          </span>
        )}
      </div>
      <div className="p-4">
        <Link to={`/products/${id}`} className="block font-semibold text-gray-900 hover:text-blue-600">
          {name}
        </Link>
        <p className="text-sm text-gray-600 line-clamp-2 mt-1">{description}</p>
        <div className="flex items-center mt-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-3 w-3 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : i < rating ? 'text-yellow-400 fill-current opacity-50' : 'text-gray-300'}`} />
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-1">({reviews})</span>
        </div>
        <div className="mt-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-900">${price.toFixed(2)}</span>
            {originalPrice && (
              <span className="text-sm text-gray-500 line-through">${originalPrice.toFixed(2)}</span>
            )}
          </div>
          {save > 0 && (
            <div className="text-sm text-green-600 mt-1">Save: ${save.toFixed(2)}</div>
          )}
        </div>
      </div>
    </div>
  );
}
