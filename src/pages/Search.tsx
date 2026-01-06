import Layout from '@/components/Layout';
import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { useSearchStore } from '@/stores/searchStore';

export default function Search() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const q = params.get('q') || '';
  const { addTerm } = useSearchStore();
  const [query, setQuery] = useState(q);

  useEffect(() => {
    setQuery(q);
  }, [q]);

  useEffect(() => {
    const t = query.trim();
    if (t) addTerm(t);
  }, [query, addTerm]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    return products.filter(p =>
      p.name.toLowerCase().includes(needle) ||
      p.category.toLowerCase().includes(needle) ||
      (p.description?.toLowerCase().includes(needle))
    );
  }, [query]);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Search Results</h1>
          {query && (
            <div className="text-gray-600">for "{query}" • {results.length} found</div>
          )}
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((p) => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-600">No products match your search.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
