import { useState } from 'react';
import { ShoppingBag, Menu, X, Star, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Header({
  cartItemsCount,
  onCartClick,
  activeSection,
  setActiveSection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Story' },
    { id: 'quiz', label: 'Sip Finder' },
    { id: 'menu', label: 'Menu' },
    { id: 'lab', label: 'Smoothie Lab' },
    { id: 'store', label: 'Store & Visit' },
    { id: 'reviews', label: 'Reviews' },
  ];

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    
    // Smooth scroll with a small delay so state updates and layout settle
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerHeight = 82; // Height of our sticky header (80px height + 2px border)
        const elementTop = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementTop - headerHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 50);
  };

  return (
    <header id="main-header" className="sticky top-0 z-50 bg-[#FAF6EE] border-b-2 border-[#1F2621] shadow-xs transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center space-x-3.5 cursor-pointer group"
          >
            <div className="bg-[#1A5C37] text-[#FAF6EE] p-2.5 rounded-xl border-2 border-[#1F2621] flex items-center justify-center transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#E88C7D]">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display font-black text-2xl tracking-tight text-[#1F2621] group-hover:text-[#1A5C37] transition-colors leading-none block">
                Nu<span className="italic text-[#E88C7D]">Tree</span> Sip
              </span>
              <div className="flex items-center space-x-1.5 mt-0.5">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-2 w-2 text-[#F5A65B] fill-[#F5A65B]" />
                  ))}
                </div>
                <span className="text-[8px] font-bold text-[#1F2621] tracking-widest font-mono">
                  4.9 RATED • KASTURIBAIPET
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-2 text-xs font-extrabold tracking-wider uppercase transition-all duration-150 rounded-lg ${
                    isActive 
                      ? 'bg-[#1A5C37] text-white' 
                      : 'text-[#1F2621] hover:bg-[#D5CEBE]/30'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            {/* Cart Button */}
            <motion.button
              onClick={onCartClick}
              className="relative p-2.5 rounded-xl bg-white border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_#1F2621] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_#1F2621] text-[#1F2621] transition-all group focus:outline-hidden cursor-pointer"
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingBag className="h-5.5 w-5.5" />
              <AnimatePresence>
                {cartItemsCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1.5 -right-1.5 bg-[#E88C7D] text-[#1F2621] border-1.5 border-[#1F2621] font-mono text-[9px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center"
                  >
                    {cartItemsCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl border-2 border-[#1F2621] bg-white text-[#1F2621] hover:bg-[#D5CEBE]/30 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-[80px] left-0 right-0 md:hidden border-b-2 border-t-2 border-[#1F2621] bg-[#FAF6EE] overflow-hidden shadow-lg z-50"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-extrabold uppercase tracking-wider transition-colors border-2 ${
                      isActive
                        ? 'bg-[#1A5C37] text-white border-[#1F2621]'
                        : 'text-[#1F2621] border-transparent hover:bg-[#D5CEBE]/20'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onCartClick();
                }}
                className="w-full mt-4 bg-[#E88C7D] text-[#1F2621] border-2 border-[#1F2621] shadow-[3px_3px_0px_0px_#1F2621] py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 font-bold hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_#1F2621] transition-all"
              >
                <ShoppingBag className="h-5 w-5" />
                <span>View Cart ({cartItemsCount} items)</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
