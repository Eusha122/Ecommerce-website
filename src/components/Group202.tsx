import DealProductCard from '@/components/DealProductCard';
import { products } from '@/data/products';
import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import Carousel, { Slide } from '@/components/Carousel';

export default function Group202() {
  const electronics = useMemo(() => products.filter(p => p.category === 'electronics'), []);
  const slides: Slide[] = electronics.slice(0, 5).map((p) => ({
    title: p.name,
    subtitle: p.originalPrice ? `Save ${(p.originalPrice - p.price).toFixed(0)} USD` : 'Great price',
    description: p.description,
    image: p.image,
    badge: p.originalPrice ? `-${Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}%` : undefined,
    ctaText: 'Shop Now',
    ctaHref: `/products/${p.id}`,
    bgClass: 'bg-gradient-to-r from-[#0b1220] to-[#1e3a8a]',
  }));

  return (
    <section className="py-10">
      <div className="container mx-auto px-4">
        {/* Hero Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <Carousel slides={slides} autoPlayMs={3000} />

          {/* Deals grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Grab the best deal on Electronics</h3>
              <Link to="/products?category=electronics" className="text-blue-600 hover:text-blue-800">View All</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {electronics.slice(0, 6).map((p) => (
                <DealProductCard
                  key={p.id}
                  id={p.id}
                  name={p.name}
                  price={p.price}
                  originalPrice={p.originalPrice}
                  image={p.image}
                  rating={p.rating}
                  reviews={p.reviews}
                  description={p.description}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
