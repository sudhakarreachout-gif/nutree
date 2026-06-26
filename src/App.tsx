import { useState, useEffect } from 'react';
import { Leaf, Heart, Sparkles, ArrowUpRight, Phone, MapPin, Clock, Instagram } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import SipQuiz from './components/SipQuiz';
import MenuSection from './components/MenuSection';
import SmoothieLab from './components/SmoothieLab';
import StoreInfo from './components/StoreInfo';
import Reviews from './components/Reviews';
import CartDrawer from './components/CartDrawer';

// Types
import { MenuItem, CartItem } from './types';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [addNotification, setAddNotification] = useState<string | null>(null);

  // Preloader timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  // Lock body scroll while loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [loading]);

  // Load cart from localStorage on init
  useEffect(() => {
    const savedCart = localStorage.getItem('nutree_sip_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error parsing cart from localStorage', e);
      }
    }
  }, []);

  // Save cart to localStorage on change
  useEffect(() => {
    localStorage.setItem('nutree_sip_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Track scroll position to update active navigation tab
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'quiz', 'menu', 'lab', 'store', 'reviews'];
      
      // If we are at the very bottom of the page, highlight the last section
      const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50;
      if (isAtBottom) {
        setActiveSection(sections[sections.length - 1]);
        return;
      }

      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const height = rect.height;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Add standard Menu Item to Cart
  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.id === item.id);
      if (existingItem) {
        return prevItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [
          ...prevItems,
          {
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1,
            color: item.color,
            description: item.description,
          },
        ];
      }
    });

    // Display temporary success toast notification
    setAddNotification(`${item.name} added to bag!`);
    setTimeout(() => setAddNotification(null), 2500);
  };

  // Add custom blended Smoothie to Cart
  const handleAddCustomToCart = (customItem: CartItem) => {
    setCartItems((prevItems) => [...prevItems, customItem]);
  };

  // Update Cart quantities
  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  // Remove individual item
  const handleRemoveItem = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  // Clear cart completely (on checkout)
  const handleClearCart = () => {
    setCartItems([]);
  };

  // Unified section scrolling with precise header offset calculation
  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const offset = 82; // Normal height of the collapsed sticky header
        const top = element.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 50);
  };

  // Quick navigation triggers from Hero
  const handleExploreMenu = () => {
    scrollToSection('menu');
  };

  const handleEnterLab = () => {
    scrollToSection('lab');
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-emerald-100 selection:text-emerald-900 scroll-smooth">
      
      {/* Animated Preloader Overlay with Lottie embed */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FAF6EE]"
          >
            <div className="flex flex-col items-center space-y-6 max-w-sm px-6 text-center">
              {/* Neobrutalist Card frame for Lottie */}
              <div className="relative w-64 h-64 bg-white border-4 border-[#1F2621] rounded-3xl shadow-[8px_8px_0px_0px_#1F2621] flex items-center justify-center overflow-hidden">
                <iframe 
                  src="https://lottie.host/embed/ef250c72-84bb-41fd-bf73-1fea0d2a9697/s1QlWjli2U.lottie" 
                  style={{ border: 'none', width: '100%', height: '100%', pointerEvents: 'none' }}
                  title="NuTree Sip Preloader"
                />
              </div>
              
              {/* Branding Details */}
              <div className="space-y-3">
                <div className="inline-block bg-[#E88C7D] text-[#1F2621] border-2 border-[#1F2621] px-3.5 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#1F2621]">
                  ESTD. 2024 • VIJAYAWADA
                </div>
                <h1 className="text-3xl font-black uppercase tracking-tight text-[#1F2621]">
                  Nu<span className="text-[#1A5C37]">Tree</span> Sip
                </h1>
                <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#1F2621]/60 animate-pulse">
                  Brewing Fresh Wellness...
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Header Navigation */}
      <Header
        cartItemsCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Layout Elements */}
      <main>
        {/* 2. Hero Section */}
        <Hero 
          onExploreMenu={handleExploreMenu} 
          onEnterLab={handleEnterLab} 
        />

        {/* 2.5 Personalized Smoothie Finder Quiz */}
        <SipQuiz 
          onAddToCart={handleAddToCart} 
          onCartClick={() => setCartOpen(true)}
        />

        {/* 3. Filterable Menu Section */}
        <MenuSection onAddToCart={handleAddToCart} />

        {/* 4. Interactive Smoothie Lab */}
        <SmoothieLab onAddCustomToCart={handleAddCustomToCart} />

        {/* 5. Visit / Hours & Pre-Order Registration */}
        <StoreInfo />

        {/* 6. Community Feedback Reviews */}
        <Reviews />
      </main>

      {/* 7. Footer brand and credits */}
      <footer className="bg-neutral-900 text-neutral-300 py-16 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            
            {/* Branding Column */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-emerald-600 text-white p-2 rounded-full flex items-center justify-center">
                  <Leaf className="h-4.5 w-4.5" />
                </div>
                <span className="font-display font-bold text-xl tracking-tight text-white">
                  Nu<span className="text-emerald-500">Tree</span> Sip
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-normal leading-relaxed max-w-xs">
                Premium cold-pressed juice kitchen in Kasturibaipet, Vijayawada. Fresh organic blends pressed daily on order, with zero added sugar and zero dilutions.
              </p>
              <div className="flex items-center space-x-3.5 pt-2">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-neutral-800 hover:bg-emerald-600 rounded-xl text-neutral-300 hover:text-white transition-colors"
                >
                  <Instagram className="h-4.5 w-4.5" />
                </a>
              </div>
            </div>

            {/* Hours Summary column */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold tracking-widest text-neutral-400 uppercase font-mono">
                Store Timing
              </h4>
              <ul className="space-y-2.5 text-xs text-neutral-400">
                <li className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-emerald-500" />
                  <span>Opens Daily: 6:30 AM - 10:30 PM</span>
                </li>
                <li>Ideal healthy early morning walkers spot.</li>
                <li>Locally sourced, pressed fresh on order.</li>
              </ul>
            </div>

            {/* Quick Navigation column */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold tracking-widest text-neutral-400 uppercase font-mono">
                Sip Guide Links
              </h4>
              <ul className="space-y-2.5 text-xs text-neutral-400">
                <li>
                  <button 
                    onClick={() => scrollToSection('hero')} 
                    className="hover:text-emerald-500 transition-colors cursor-pointer"
                  >
                    Our Philosophy
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('quiz')} 
                    className="hover:text-emerald-500 transition-colors cursor-pointer"
                  >
                    Personalized Sip Finder
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('menu')} 
                    className="hover:text-emerald-500 transition-colors cursor-pointer"
                  >
                    Therapeutic & Purposeful Sips
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('lab')} 
                    className="hover:text-emerald-500 transition-colors cursor-pointer"
                  >
                    Custom Smoothie Lab
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('store')} 
                    className="hover:text-emerald-500 transition-colors cursor-pointer"
                  >
                    Location & Visit scheduling
                  </button>
                </li>
              </ul>
            </div>

            {/* Official Info column */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold tracking-widest text-neutral-400 uppercase font-mono">
                Studio Address
              </h4>
              <ul className="space-y-3 text-xs text-neutral-400">
                <li className="flex items-start space-x-2 leading-relaxed">
                  <MapPin className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>Beside Tanuja Diagnosis, Kasturibaipet, Vijayawada, Andhra Pradesh 520010</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-emerald-500" />
                  <span>+91 93449 67685</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Row Credits */}
          <div className="pt-8 border-t border-neutral-800/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 space-y-4 sm:space-y-0">
            <div>
              &copy; {new Date().getFullYear()} NuTree Sip. Handcrafted with love in Vijayawada.
            </div>
            <div className="flex items-center space-x-1">
              <span>Made with fresh organic ingredients</span>
              <Heart className="h-3.5 w-3.5 fill-rose-600 text-rose-600 animate-pulse" />
            </div>
          </div>
        </div>
      </footer>

      {/* 8. Shopping Bag Drawer Slider Panel */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* 9. Standalone quick success toast notifications */}
      <AnimatePresence>
        {addNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 left-6 z-100 bg-[#1F2621] text-white px-5 py-3.5 rounded-xl flex items-center space-x-2.5 shadow-[4px_4px_0px_0px_#E88C7D] border-2 border-[#1F2621] max-w-xs text-xs font-bold font-sans"
          >
            <div className="bg-[#E88C7D] text-[#1F2621] p-1 rounded-lg shrink-0 border border-[#1F2621]">
              <Sparkles className="h-3.5 w-3.5 fill-current" />
            </div>
            <span>{addNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
