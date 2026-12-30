import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CategoryId, Product } from './types';
import { useShowroomData } from './hooks/useShowroomData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryShowcase } from './components/CategoryShowcase';
import { CatalogueSection } from './components/CatalogueSection';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { ProductModal } from './components/ProductModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CustomCursor } from './components/CustomCursor';

export function App() {
  const { categories, products, source } = useShowroomData();
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', 'categories', 'catalogue', 'about', 'gallery', 'why-us', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(
            sections[i] === 'categories' || sections[i] === 'catalogue'
              ? 'collections'
              : sections[i]
          );
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const scrollToCatalogue = (cat: CategoryId | 'all') => {
    setActiveCategory(cat);
    requestAnimationFrame(() => {
      const el = document.getElementById('catalogue');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-[#090705] text-[#F6EFE2] overflow-x-clip relative">
        <CustomCursor />

        <Navbar
          activeSection={activeSection}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main>
          <Hero
            totalProducts={products.length}
            totalCategories={categories.length}
            onExplore={() => scrollToCatalogue('all')}
          />

          <CategoryShowcase
            categories={categories}
            onSelectCategory={(id) => scrollToCatalogue(id)}
          />

          <CatalogueSection
            categories={categories}
            products={products}
            dataSource={source}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onOpenDetails={setSelectedProduct}
          />

          <AboutSection />

          <GallerySection />

          <WhyChooseUs />

          <ContactSection />
        </main>

        <Footer
          categories={categories}
          dataSource={source}
          onSelectCategory={(id) => scrollToCatalogue(id)}
        />

        <FloatingWhatsApp />

        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          products={products}
          categories={categories}
          onSelectProduct={setSelectedProduct}
          onSelectCategory={(id) => scrollToCatalogue(id)}
        />

        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
