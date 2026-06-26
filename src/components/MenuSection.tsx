import { useState, useMemo } from 'react';
import { Search, Flame, Sparkles, Plus, Info, Leaf, Heart, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem, Category } from '../types';
import { MENU_ITEMS } from '../data';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

export default function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);

  // Grouped Categories for friendly tabs
  const categoriesList = [
    { id: 'all', label: 'All Sips' },
    { id: 'therapeutic', label: 'Therapeutic (₹120)' },
    { id: 'purposeful', label: 'Purposeful (₹120)' },
    { id: 'avocado-dragon', label: 'Creamy Avocado & Dragon (₹200)' },
    { id: 'refreshing-cane', label: 'Refreshing & Cane (₹70-₹120)' },
    { id: 'breakfast-hot', label: 'Breakfast & Hot Wellness' }
  ];

  // Map grouped filter tabs back to original MenuItem categories
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // 1. Text Search matching name, description, ingredients, tags
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ingredients.some(ing => ing.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      if (!matchesSearch) return false;

      // 2. Tab Filter matching
      if (activeCategoryFilter === 'all') return true;
      if (activeCategoryFilter === 'therapeutic') return item.category === 'therapeutic';
      if (activeCategoryFilter === 'purposeful') return item.category === 'purposeful';
      if (activeCategoryFilter === 'avocado-dragon') {
        return item.category === 'avocado' || item.category === 'dragonfruit';
      }
      if (activeCategoryFilter === 'refreshing-cane') {
        return item.category === 'refreshing' || item.category === 'sugarcane';
      }
      if (activeCategoryFilter === 'breakfast-hot') {
        return (
          item.category === 'breakfast' ||
          item.category === 'wellness-tea' ||
          item.category === 'coffee' ||
          item.category === 'kids'
        );
      }
      return true;
    });
  }, [searchQuery, activeCategoryFilter]);

  return (
    <section id="menu" className="py-24 bg-white border-b-2 border-[#1F2621]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#1A5C37] text-white text-[10px] font-extrabold tracking-widest uppercase rounded-xl border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] mb-2">
            Crafted Sips
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-[#1F2621] tracking-tight leading-none">
            Explore Our Crafted <span className="italic font-normal text-[#E88C7D] font-display">Catalogue</span>
          </h2>
          <p className="text-[#1F2621]/80 text-sm sm:text-base max-w-2xl mx-auto font-normal">
            Meticulously extracted cold-pressed therapeutic juices, raw sugarcane blends, and guilt-free hot sips. Click on <strong className="text-[#1F2621] font-extrabold">Nutrition</strong> to view ingredients & wellness benefits.
          </p>
        </div>

        {/* Search & Filter Controls Panel */}
        <div className="bg-[#FAF6EE] rounded-xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_#1F2621] border-3 border-[#1F2621] space-y-6 mb-12">
          
          {/* Search Input */}
          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#1F2621]/60" />
            <input
              type="text"
              placeholder="Search by ingredient (e.g. Avocado, Ginger, Moringa, Beetroot)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-[#1F2621] bg-[#FAF6EE] focus:bg-white outline-none font-semibold text-[#1F2621] text-xs transition-all shadow-[2px_2px_0px_0px_#1F2621]"
            />
          </div>

          {/* Filter Categories Horizontal Scroller */}
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-2 -mx-6 px-6 sm:mx-0 sm:px-0 gap-2 scrollbar-none">
            {categoriesList.map((category) => {
              const isActive = activeCategoryFilter === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategoryFilter(category.id)}
                  className={`whitespace-nowrap px-5 py-2.5 rounded-xl text-[10px] font-extrabold tracking-wider uppercase border-2 border-[#1F2621] transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#1A5C37] text-white shadow-[2px_2px_0px_0px_#1F2621] scale-[1.02]'
                      : 'bg-white text-[#1F2621] hover:bg-[#D5CEBE]/20 shadow-[1px_1px_0px_0px_#1F2621]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Search/Filters Info */}
        <div className="flex items-center justify-between mb-8 px-2 text-sm text-[#1F2621]/70 font-semibold">
          <span>Showing {filteredItems.length} wholesome options</span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-[#1A5C37] hover:text-[#E88C7D] transition-colors underline font-extrabold cursor-pointer"
            >
              Clear search filter
            </button>
          )}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl border-2 border-[#1F2621] overflow-hidden flex flex-col justify-between shadow-[4px_4px_0px_0px_#1F2621] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#1F2621] transition-all duration-300 group"
              >
                
                {/* Content Panel */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  
                  {/* Top Header & Badges */}
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      {/* Popular / New Labels */}
                      <div className="flex gap-1.5 flex-wrap">
                        {item.isPopular && (
                          <span className="bg-[#FAF6EE] text-[#E88C7D] text-[9px] font-extrabold px-2 py-0.5 rounded-lg border border-[#1F2621] flex items-center gap-1 uppercase tracking-wider">
                            <Sparkles className="h-3 w-3 text-[#E88C7D] fill-[#E88C7D]" />
                            <span>POPULAR</span>
                          </span>
                        )}
                        {item.isNew && (
                          <span className="bg-[#FAF6EE] text-[#1A5C37] text-[9px] font-extrabold px-2 py-0.5 rounded-lg border border-[#1F2621] flex items-center gap-1 uppercase tracking-wider">
                            <Leaf className="h-3 w-3 text-[#1A5C37]" />
                            <span>NEW</span>
                          </span>
                        )}
                      </div>
                      
                      {/* Calorie badge */}
                      {item.calories && (
                        <span className="text-[#1F2621]/70 text-[10px] font-extrabold font-mono flex items-center gap-1 bg-[#FAF6EE] border border-[#1F2621]/15 px-2.5 py-1 rounded-md">
                          <Flame className="h-3 w-3 text-[#E88C7D]" />
                          <span>{item.calories} kcal</span>
                        </span>
                      )}
                    </div>

                    {/* Product Name */}
                    <h3 className="text-lg font-black text-[#1F2621] group-hover:text-[#1A5C37] transition-colors uppercase tracking-tight">
                      {item.name}
                    </h3>

                    {/* Description */}
                    <p className="text-[#1F2621]/80 text-xs sm:text-sm font-normal line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Health Tags Grid */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#FAF6EE] text-[#1F2621]/80 text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md border border-[#1F2621]/10"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Pricing and Action Row */}
                  <div className="flex items-center justify-between pt-4 border-t-2 border-[#1F2621]/10">
                    <div className="space-y-0.5">
                      <span className="text-gray-400 text-[9px] font-extrabold uppercase tracking-widest font-mono">
                        Price (Incl. Tax)
                      </span>
                      <p className="text-xl font-black text-[#1F2621]">
                        ₹{item.price}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* Nutrition Info button */}
                      <button
                        onClick={() => setSelectedProduct(item)}
                        className="p-2.5 bg-white border-2 border-[#1F2621] text-[#1F2621] hover:bg-[#D5CEBE]/20 rounded-xl transition-all cursor-pointer"
                        title="Nutrition Details"
                      >
                        <Info className="h-4 w-4" />
                      </button>

                      {/* Add directly to cart */}
                      <button
                        onClick={() => onAddToCart(item)}
                        className="bg-[#1A5C37] hover:bg-[#134428] text-white font-extrabold px-3.5 py-2.5 rounded-xl text-[10px] uppercase tracking-wider border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_#1F2621] transition-all flex items-center space-x-1.5 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5 stroke-[3]" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-[#FAF6EE] rounded-xl border-3 border-[#1F2621] shadow-[4px_4px_0px_0px_#1F2621] max-w-md mx-auto space-y-4">
            <div className="bg-[#1A5C37] text-white w-14 h-14 rounded-xl border-2 border-[#1F2621] flex items-center justify-center mx-auto shadow-[2px_2px_0px_0px_#1F2621]">
              <Search className="h-6 w-6" />
            </div>
            <h4 className="text-lg font-black text-[#1F2621] uppercase tracking-tight">No sips match your search</h4>
            <p className="text-xs text-[#1F2621]/80 px-6">
              Try typing keywords like "Mango", "Sabja", "Ginger", "Dosa", or "Avocado" to find your custom health craving.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategoryFilter('all');
              }}
              className="text-xs font-black uppercase text-[#1A5C37] hover:text-[#E88C7D] transition-colors tracking-wider underline cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        )}

      </div>

      {/* --- NUTRITION DETAILS DIALOG/MODAL --- */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-100 overflow-y-auto">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-[#1F2621]/60 backdrop-blur-xs"
            />

            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                className="w-full max-w-md overflow-hidden rounded-xl bg-[#FAF6EE] border-3 border-[#1F2621] p-6 sm:p-8 text-left align-middle shadow-[8px_8px_0px_0px_#1F2621] relative z-10 space-y-5"
              >
                
                {/* Header Profile with dynamic juice background bar */}
                <div className="flex items-start justify-between border-b-2 border-[#1F2621]/10 pb-4">
                  <div className="space-y-1">
                    <span 
                      className="inline-block text-[9px] font-extrabold tracking-widest px-2.5 py-1 rounded-md uppercase text-white border border-[#1F2621]"
                      style={{ backgroundColor: selectedProduct.color }}
                    >
                      {selectedProduct.category} Focus
                    </span>
                    <h3 className="text-xl font-black text-[#1F2621] mt-1 font-display">
                      {selectedProduct.name}
                    </h3>
                  </div>

                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="p-1.5 rounded-lg border border-[#1F2621]/20 hover:bg-[#D5CEBE]/20 text-[#1F2621] transition-all cursor-pointer font-extrabold text-[10px] uppercase tracking-wide px-2 py-1"
                  >
                    Close
                  </button>
                </div>

                {/* Subtitle / Description */}
                <p className="text-[#1F2621]/80 text-xs sm:text-sm font-normal leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Detailed Recipe Ingredients List */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-extrabold tracking-wider text-gray-400 uppercase">
                    Therapeutic Ingredients List
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="bg-white text-[#1F2621] text-[10px] font-extrabold uppercase tracking-wide px-2.5 py-1.5 rounded-md flex items-center gap-1 border-2 border-[#1F2621] shadow-[1px_1px_0px_0px_#1F2621]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#1A5C37]" />
                        <span>{ing}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Simulated Nutrition Stats Index */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-extrabold tracking-wider text-gray-400 uppercase">
                    Nutritional Index Estimates
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-3 rounded-xl border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621]">
                      <span className="text-[9px] font-extrabold text-gray-400 block uppercase">
                        Estimated Energy
                      </span>
                      <span className="text-sm font-black text-[#1F2621]">
                        {selectedProduct.calories ? `${selectedProduct.calories} Kcal` : '120 Kcal'}
                      </span>
                    </div>
                    <div className="bg-white p-3 rounded-xl border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621]">
                      <span className="text-[9px] font-extrabold text-[#1A5C37] block uppercase">
                        Digestive Comfort
                      </span>
                      <span className="text-sm font-extrabold text-[#1A5C37] uppercase flex items-center gap-1 mt-0.5">
                        <Heart className="h-3.5 w-3.5 fill-[#E88C7D] text-[#E88C7D]" />
                        <span>High</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Why it works banner */}
                <div className="bg-[#1A5C37]/10 p-3.5 rounded-xl border border-[#1F2621]/15 flex items-start gap-2.5">
                  <Leaf className="h-4 w-4 text-[#1A5C37] shrink-0 mt-0.5" />
                  <p className="text-[#1F2621]/80 text-[10px] sm:text-[11px] leading-relaxed">
                    This cold-pressed recipe extracts juice under high hydraulic pressure to keep critical enzymes and antioxidants alive. Drink immediately for maximum systemic bioavailability and absorption.
                  </p>
                </div>

                {/* Add to Cart button inside modal */}
                <button
                  onClick={() => {
                    onAddToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="w-full bg-[#1A5C37] hover:bg-[#134428] text-white font-extrabold py-3.5 px-4 rounded-xl border-2 border-[#1F2621] shadow-[4px_4px_0px_0px_#1F2621] transition-all cursor-pointer flex items-center justify-center space-x-2 text-[10px] uppercase tracking-wider"
                >
                  <Plus className="h-4 w-4 stroke-[3]" />
                  <span>Add to Bag (₹{selectedProduct.price})</span>
                </button>

              </motion.div>
            </div>

          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
