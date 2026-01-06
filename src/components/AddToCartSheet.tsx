import { createPortal } from 'react-dom';
import { X, Minus, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCartStore } from '@/stores/cartStore';

interface Props {
  open: boolean;
  onClose: () => void;
  product: {
    id: number;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
  };
}

export default function AddToCartSheet({ open, onClose, product }: Props) {
  const { addItem, updateQuantity } = useCartStore();
  const items = useCartStore((s) => s.items);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (open) {
      setQty(1);
      setAdded(false);
      setExiting(false);
    }
  }, [open]);

  if (!open) return null;

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  function confirmAdd() {
    const existing = items.find((i) => i.id === product.id)?.quantity || 0;
    // Ensure the item exists once, then adjust quantity to desired total
    addItem({ id: product.id, name: product.name, price: product.price, image: product.image });
    const target = existing + qty;
    updateQuantity(product.id, target);
    setAdded(true);
    setTimeout(() => {
      handleClose();
    }, 1000);
  }

  function handleClose() {
    setExiting(true);
    setTimeout(() => {
      onClose();
    }, 300);
  }

  return createPortal(
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${exiting ? 'opacity-0' : 'opacity-100'}`}
        onClick={handleClose}
      />
      {/* Sheet */}
      <div
        className={`absolute left-0 right-0 bottom-0 bg-white rounded-t-2xl shadow-xl transform transition-transform duration-300 ${exiting ? 'translate-y-full' : 'translate-y-0'
          }`}
      >
        <div className="p-4 border-b flex items-start justify-between">
          <div className="flex items-center">
            <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-md mr-3" />
            <div>
              <div className="text-gray-900 text-2xl font-bold">${product.price.toFixed(2)}</div>
              {product.originalPrice && (
                <div className="text-gray-500 text-sm line-through">${product.originalPrice.toFixed(2)}</div>
              )}
              {discount > 0 && (
                <span className="inline-block mt-1 text-xs font-semibold bg-red-100 text-red-600 px-2 py-0.5 rounded">-{discount}%</span>
              )}
            </div>
          </div>
          <button aria-label="Close" className="p-2 text-gray-500" onClick={handleClose}>
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Quantity */}
        <div className="p-4">
          <h3 className="font-semibold mb-2">Quantity</h3>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-md bg-gray-100 flex items-center justify-center"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center">{qty}</span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="w-8 h-8 rounded-md bg-gray-100 flex items-center justify-center"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Added message */}
        {added && (
          <div className="px-4">
            <div className="bg-green-100 text-green-700 text-sm rounded-md px-3 py-2 transition-opacity duration-300 opacity-100">
              Added {qty} to cart
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="p-4 border-t">
          <button
            onClick={confirmAdd}
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-transform duration-300 active:scale-95"
          >Add to Cart</button>
        </div>
      </div>
    </div>,
    document.body
  );
}
