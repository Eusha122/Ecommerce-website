import { createPortal } from 'react-dom';
import { useToastStore } from '@/stores/toastStore';
import { useNavigate } from 'react-router-dom';

export default function Toast() {
  const message = useToastStore((s) => s.message);
  const clear = useToastStore((s) => s.clear);
  const navigate = useNavigate();
  if (!message) return null;
  return createPortal(
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
      <div className="bg-black/80 text-white px-4 py-2 rounded-lg shadow-lg backdrop-blur-sm transition-opacity duration-300 flex items-center gap-3">
        <span>{message}</span>
        <button
          onClick={() => {
            clear();
            navigate('/cart');
          }}
          className="bg-white text-black px-3 py-1 rounded-md hover:bg-gray-100"
        >
          View Cart
        </button>
      </div>
    </div>,
    document.body
  );
}
