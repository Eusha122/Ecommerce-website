import { ReactNode, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Toast from './Toast';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(false);
    const t = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(t);
  }, [location.pathname, location.search]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className={`flex-grow transition-opacity duration-300 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
        <div key={`${location.pathname}${location.search}`}>
          {children}
        </div>
      </main>
      <Toast />
      <Footer />
    </div>
  );
}
