import { useState, useMemo, useEffect } from 'react';
import { Plus, Minus, RotateCcw, ShoppingBag, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CUSTOM_INGREDIENTS } from '../data';
import { CustomIngredient, CartItem } from '../types';

interface SmoothieLabProps {
  onAddCustomToCart: (customItem: CartItem) => void;
}

// Helper function to blend multiple hex colors together in RGB space
function blendColors(ingredients: CustomIngredient[]): string {
  if (ingredients.length === 0) return '#f3f4f6'; // Light gray default empty state

  let totalR = 0;
  let totalG = 0;
  let totalB = 0;

  ingredients.forEach((ing) => {
    const hex = ing.color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    totalR += r;
    totalG += g;
    totalB += b;
  });

  const avgR = Math.min(255, Math.round(totalR / ingredients.length));
  const avgG = Math.min(255, Math.round(totalG / ingredients.length));
  const avgB = Math.min(255, Math.round(totalB / ingredients.length));

  return `#${avgR.toString(16).padStart(2, '0')}${avgG.toString(16).padStart(2, '0')}${avgB.toString(16).padStart(2, '0')}`;
}

export default function SmoothieLab({ onAddCustomToCart }: SmoothieLabProps) {
  const [selectedBase, setSelectedBase] = useState<CustomIngredient | null>(null);
  const [selectedFruits, setSelectedFruits] = useState<CustomIngredient[]>([]);
  const [selectedSuperfoods, setSelectedSuperfoods] = useState<CustomIngredient[]>([]);
  const [customName, setCustomName] = useState('');
  const [successToast, setSuccessToast] = useState(false);
  const [activeStep, setActiveStep] = useState(1);

  // Filter lists by category
  const bases = CUSTOM_INGREDIENTS.filter(i => i.category === 'base');
  const fruits = CUSTOM_INGREDIENTS.filter(i => i.category === 'fruit');
  const superfoods = CUSTOM_INGREDIENTS.filter(i => i.category === 'superfood');

  // Combined selected list
  const allSelected = useMemo(() => {
    const list: CustomIngredient[] = [];
    if (selectedBase) list.push(selectedBase);
    list.push(...selectedFruits);
    list.push(...selectedSuperfoods);
    return list;
  }, [selectedBase, selectedFruits, selectedSuperfoods]);

  // Dynamic values based on selected ingredients
  const blendedHexColor = useMemo(() => blendColors(allSelected), [allSelected]);

  const stats = useMemo(() => {
    let calories = 0;
    let vitaminC = 0;
    let protein = 0;
    let energy = 0;
    let detox = 0;
    let price = 100; // Base cup price is 100 INR

    allSelected.forEach((ing) => {
      calories += ing.calories;
      vitaminC += ing.vitaminC;
      protein += ing.protein;
      energy += ing.energy;
      detox += ing.detox;
      price += ing.price;
    });

    const count = allSelected.length || 1;
    return {
      calories,
      vitaminC: Math.min(100, Math.round(vitaminC)),
      protein,
      energy: Math.min(100, Math.round(energy / count)),
      detox: Math.min(100, Math.round(detox / count)),
      price
    };
  }, [allSelected]);

  // Handle Fruit click
  const handleFruitToggle = (item: CustomIngredient) => {
    if (selectedFruits.some(f => f.id === item.id)) {
      setSelectedFruits(selectedFruits.filter(f => f.id !== item.id));
    } else {
      setSelectedFruits([...selectedFruits, item]);
    }
  };

  // Handle Superfood toggle
  const handleSuperfoodToggle = (item: CustomIngredient) => {
    if (selectedSuperfoods.some(s => s.id === item.id)) {
      setSelectedSuperfoods(selectedSuperfoods.filter(s => s.id !== item.id));
    } else {
      setSelectedSuperfoods([...selectedSuperfoods, item]);
    }
  };

  // Reset the Lab
  const handleReset = () => {
    setSelectedBase(null);
    setSelectedFruits([]);
    setSelectedSuperfoods([]);
    setCustomName('');
    setActiveStep(1);
  };

  // Add custom smoothie creation to Cart
  const handleAddToBag = () => {
    if (!selectedBase) return;

    const blendName = customName.trim() || 'My Custom Wellness Sip';
    const ingredientNames = allSelected.map(i => i.name);

    const customCartItem: CartItem = {
      id: `custom-${Date.now()}`,
      name: blendName,
      price: stats.price,
      quantity: 1,
      color: blendedHexColor,
      description: `Custom Blended base of ${selectedBase.name} with ${selectedFruits.length} fruits and ${selectedSuperfoods.length} boosters.`,
      isCustom: true,
      selectedIngredients: ingredientNames
    };

    onAddCustomToCart(customCartItem);
    
    // Show success feedback
    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 3000);

    // Reset Lab
    handleReset();
  };

  return (
    <section id="lab" className="py-24 bg-white border-b-2 border-[#1F2621] relative scroll-mt-24">
      {/* Abstract Grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#1A5C37] text-white text-[10px] font-extrabold tracking-widest uppercase rounded-xl border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] mb-2">
            Interactive Playground
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-[#1F2621] tracking-tight leading-none">
            The Custom <span className="italic font-normal text-[#E88C7D] font-display">Smoothie Lab</span>
          </h2>
          <p className="text-[#1F2621]/80 text-sm sm:text-base max-w-2xl mx-auto font-normal">
            Be your own nutritionist. Select a fresh hydrating base, stack premium tropical fruits, and load superfood boosters. Watch the juice color blend dynamically in real-time!
          </p>
        </div>

        {/* Lab Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT PANEL: Interactive Visualizer & Metrics */}
          <div className="lg:col-span-5 bg-[#FAF6EE] border-3 border-[#1F2621] rounded-xl p-6 sm:p-8 space-y-8 lg:sticky lg:top-24 shadow-[6px_6px_0px_0px_#1F2621]">
            
            {/* Visualizer header */}
            <div className="flex items-center justify-between border-b-2 border-[#1F2621]/10 pb-3">
              <span className="text-[10px] font-extrabold tracking-wider text-[#1F2621]/60 uppercase font-mono">
                Live Blend Render
              </span>
              {allSelected.length > 0 && (
                <button
                  onClick={handleReset}
                  className="text-[10px] font-extrabold text-[#1F2621] hover:text-[#E88C7D] flex items-center space-x-1 cursor-pointer transition-colors uppercase tracking-wider"
                >
                  <RotateCcw className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>Reset Lab</span>
                </button>
              )}
            </div>

            {/* The Animated Blending Glass Container */}
            <div className="flex justify-center items-center py-4 sm:py-6 bg-white rounded-xl border-2 border-[#1F2621] shadow-inner relative overflow-hidden h-[180px] sm:h-[300px]">
              
              {/* Floating Bubbles when active */}
              {allSelected.length > 0 && (
                <div className="absolute inset-x-0 bottom-4 top-12 sm:top-24 pointer-events-none z-10">
                  <div className="absolute bottom-4 left-1/4 w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '0.1s', animationDuration: '3s' }} />
                  <div className="absolute bottom-8 left-1/2 w-1 h-1 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '2s' }} />
                  <div className="absolute bottom-12 right-1/3 w-2 h-2 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: '0.9s', animationDuration: '4s' }} />
                </div>
              )}

              {/* The Glass Shell */}
              <div className="relative w-28 h-[120px] sm:w-40 sm:h-[220px] bg-neutral-100/10 border-2 border-slate-300 rounded-b-3xl rounded-t-lg shadow-lg overflow-hidden flex flex-col justify-end">
                
                {/* Lip details */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-300 border-b border-white/20" />
                
                {/* The Dynamic Liquid Fluid */}
                <motion.div
                  className="w-full relative shadow-inner"
                  initial={{ height: 0 }}
                  animate={{
                    // Height is proportional to number of selected ingredients
                    height: selectedBase 
                      ? `${Math.min(100, 30 + (selectedFruits.length * 15) + (selectedSuperfoods.length * 8))}%`
                      : '0%'
                  }}
                  transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                  style={{
                    backgroundColor: blendedHexColor,
                  }}
                >
                  {/* Fluid Surface Wave (Animated) */}
                  {selectedBase && (
                    <motion.div
                      animate={{
                        y: [-1, 2, -1],
                        rotate: [-1, 1, -1]
                      }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute top-0 left-0 right-0 h-3 bg-white/25 rounded-t-full filter blur-[1px]"
                    />
                  )}
                </motion.div>
              </div>

              {/* Empty state guidance */}
              {!selectedBase && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-[#FAF6EE]/90">
                  <AlertCircle className="h-10 w-10 text-[#E88C7D] animate-pulse mb-2" />
                  <h4 className="text-xs font-black text-[#1F2621] uppercase tracking-tight">Choose a Hydrating Base</h4>
                  <p className="text-[10px] text-[#1F2621]/70 mt-1 max-w-[200px]">
                    To start blending, please select a base liquid from the panels.
                  </p>
                </div>
              )}
            </div>

            {/* Custom Name input fields */}
            {selectedBase && (
              <div className="space-y-2">
                <label className="text-[10px] font-extrabold tracking-wider text-[#1F2621]/60 uppercase font-mono">
                  Name Your Creation
                </label>
                <input
                  type="text"
                  placeholder="e.g. Green Energizer, Spicy Mango Punch..."
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  maxLength={28}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#1F2621] bg-white focus:bg-[#FAF6EE] outline-none font-semibold text-[#1F2621] text-xs transition-all shadow-[2px_2px_0px_0px_#1F2621]"
                />
              </div>
            )}

            {/* REAL-TIME DYNAMIC NUTRIENT GAUGES */}
            <div className="space-y-4">
              <span className="text-[10px] font-extrabold tracking-wider text-[#1F2621]/60 uppercase font-mono block">
                Calculated Bio-Availability Metrics
              </span>

              <div className="grid grid-cols-2 lg:grid-cols-1 gap-3.5 bg-white p-4 rounded-xl border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621]">
                {/* Gauge 1: Calories */}
                <div>
                  <div className="flex justify-between text-[11px] font-extrabold text-[#1F2621] uppercase mb-1">
                    <span>Active Calories</span>
                    <span className="font-mono">{stats.calories} kcal</span>
                  </div>
                  <div className="h-2 w-full bg-[#FAF6EE] border border-[#1F2621]/20 rounded-md overflow-hidden">
                    <motion.div
                      className="h-full bg-[#E88C7D]"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (stats.calories / 500) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Gauge 2: Vitamin C */}
                <div>
                  <div className="flex justify-between text-[11px] font-extrabold text-[#1F2621] uppercase mb-1">
                    <span>Vitamin C (% Daily Value)</span>
                    <span className="font-mono">{stats.vitaminC}% DV</span>
                  </div>
                  <div className="h-2 w-full bg-[#FAF6EE] border border-[#1F2621]/20 rounded-md overflow-hidden">
                    <motion.div
                      className="h-full bg-amber-400"
                      initial={{ width: 0 }}
                      animate={{ width: `${stats.vitaminC}%` }}
                    />
                  </div>
                </div>

                {/* Gauge 3: Protein */}
                <div>
                  <div className="flex justify-between text-[11px] font-extrabold text-[#1F2621] uppercase mb-1">
                    <span>Plant/Nut Protein</span>
                    <span className="font-mono">{stats.protein}g</span>
                  </div>
                  <div className="h-2 w-full bg-[#FAF6EE] border border-[#1F2621]/20 rounded-md overflow-hidden">
                    <motion.div
                      className="h-full bg-[#1A5C37]"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, (stats.protein / 20) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Gauge 4: Cleansing / Detox */}
                <div>
                  <div className="flex justify-between text-[11px] font-extrabold text-[#1F2621] uppercase mb-1">
                    <span>Alkaline Cleansing Score</span>
                    <span className="font-mono">{stats.detox}/100</span>
                  </div>
                  <div className="h-2 w-full bg-[#FAF6EE] border border-[#1F2621]/20 rounded-md overflow-hidden">
                    <motion.div
                      className="h-full bg-[#1A5C37]"
                      initial={{ width: 0 }}
                      animate={{ width: `${stats.detox}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing Card & Checkout CTA */}
            <div className="pt-6 border-t-2 border-[#1F2621]/10 flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest font-mono">
                  Custom Blend Price
                </span>
                <p className="text-2xl font-black text-[#1F2621]">
                  ₹{stats.price}
                </p>
              </div>

              <button
                onClick={handleAddToBag}
                disabled={!selectedBase}
                className={`py-3.5 px-6 rounded-xl font-extrabold text-[10px] uppercase tracking-wider flex items-center space-x-2 border-2 border-[#1F2621] transition-all cursor-pointer ${
                  selectedBase
                    ? 'bg-[#1A5C37] hover:bg-[#134428] text-white shadow-[3px_3px_0px_0px_#1F2621] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_#1F2621]'
                    : 'bg-[#D5CEBE]/40 text-[#1F2621]/40 cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add Custom Sip</span>
              </button>
            </div>

          </div>

          {/* RIGHT PANEL: The Ingredient Selectors */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* STEPPER TABS (Smoothie Matcher Style) */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 bg-[#FAF6EE] p-1.5 rounded-xl border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621]">
              <button
                onClick={() => setActiveStep(1)}
                className={`py-2 px-1 sm:px-3 rounded-lg border-2 transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 text-center ${
                  activeStep === 1
                    ? 'border-[#1F2621] bg-[#1A5C37] text-white shadow-[2px_2px_0px_0px_#1F2621] font-black'
                    : 'border-transparent bg-transparent text-[#1F2621]/60 hover:text-[#1F2621] font-bold'
                }`}
              >
                <span className={`w-4 h-4 rounded-md flex items-center justify-center text-[9px] font-black border ${
                  activeStep === 1 ? 'bg-white text-[#1A5C37] border-white' : 'bg-white border-[#1F2621]/20 text-[#1F2621]'
                }`}>
                  1
                </span>
                <span className="text-[10px] uppercase tracking-tight font-black">Base</span>
                {selectedBase && (
                  <span className={`ml-auto text-[9px] font-black hidden sm:inline ${activeStep === 1 ? 'text-white' : 'text-[#1A5C37]'}`}>✓</span>
                )}
              </button>

              <button
                onClick={() => setActiveStep(2)}
                className={`py-2 px-1 sm:px-3 rounded-lg border-2 transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 text-center ${
                  activeStep === 2
                    ? 'border-[#1F2621] bg-[#1A5C37] text-white shadow-[2px_2px_0px_0px_#1F2621] font-black'
                    : 'border-transparent bg-transparent text-[#1F2621]/60 hover:text-[#1F2621] font-bold'
                }`}
              >
                <span className={`w-4 h-4 rounded-md flex items-center justify-center text-[9px] font-black border ${
                  activeStep === 2 ? 'bg-white text-[#1A5C37] border-white' : 'bg-white border-[#1F2621]/20 text-[#1F2621]'
                }`}>
                  2
                </span>
                <span className="text-[10px] uppercase tracking-tight font-black">Fruits</span>
                {selectedFruits.length > 0 && (
                  <span className={`sm:ml-auto text-[8px] font-black px-1.5 py-0.2 rounded-md border ${
                    activeStep === 2 ? 'bg-white text-[#1A5C37] border-white' : 'bg-[#E88C7D] text-white border-[#1F2621]'
                  }`}>
                    {selectedFruits.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveStep(3)}
                className={`py-2 px-1 sm:px-3 rounded-lg border-2 transition-all cursor-pointer flex flex-col sm:flex-row items-center justify-center gap-1.5 text-center ${
                  activeStep === 3
                    ? 'border-[#1F2621] bg-[#1A5C37] text-white shadow-[2px_2px_0px_0px_#1F2621] font-black'
                    : 'border-transparent bg-transparent text-[#1F2621]/60 hover:text-[#1F2621] font-bold'
                }`}
              >
                <span className={`w-4 h-4 rounded-md flex items-center justify-center text-[9px] font-black border ${
                  activeStep === 3 ? 'bg-white text-[#1A5C37] border-white' : 'bg-white border-[#1F2621]/20 text-[#1F2621]'
                }`}>
                  3
                </span>
                <span className="text-[10px] uppercase tracking-tight font-black">Boosters</span>
                {selectedSuperfoods.length > 0 && (
                  <span className={`sm:ml-auto text-[8px] font-black px-1.5 py-0.2 rounded-md border ${
                    activeStep === 3 ? 'bg-white text-[#1A5C37] border-white' : 'bg-[#E88C7D] text-white border-[#1F2621]'
                  }`}>
                    {selectedSuperfoods.length}
                  </span>
                )}
              </button>
            </div>

            {/* ACTIVE STEP WORKSPACE */}
            <div className="bg-white border-2 border-[#1F2621] rounded-xl p-5 sm:p-6 shadow-[3px_3px_0px_0px_#1F2621] min-h-[360px] flex flex-col justify-between space-y-6">
              
              <AnimatePresence mode="wait">
                {activeStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-4 flex-1"
                  >
                    {/* 1. CHOOSE YOUR BASE (Radio type selector) */}
                    <div className="space-y-4">
              <div className="flex items-center space-x-2.5">
                <span className="w-6 h-6 rounded-lg bg-[#1A5C37] border-2 border-[#1F2621] shadow-[1px_1px_0px_0px_#1F2621] text-white text-[10px] font-black flex items-center justify-center font-mono">
                  1
                </span>
                <h3 className="text-base font-black text-[#1F2621] uppercase tracking-tight">
                  Select a Hydrating Base Liquid <span className="text-[#E88C7D] text-sm">*</span>
                </h3>
              </div>
              <p className="text-xs text-[#1F2621]/70 -mt-2">Choose one cold-pressed liquid to serve as the fluid base of your smoothie.</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {bases.map((base) => {
                  const isSelected = selectedBase?.id === base.id;
                  return (
                    <button
                      key={base.id}
                      onClick={() => setSelectedBase(base)}
                      className={`text-left p-4 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between h-32 relative ${
                        isSelected
                          ? 'border-[#1A5C37] bg-[#FAF6EE] shadow-[3px_3px_0px_0px_#1F2621]'
                          : 'border-[#1F2621] bg-white hover:bg-[#FAF6EE]/30 shadow-[1px_1px_0px_0px_#1F2621] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_#1F2621]'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-black text-xs text-[#1F2621] uppercase tracking-tight leading-none">
                          {base.name}
                        </span>
                        <div 
                          className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0"
                          style={{ borderColor: '#1F2621' }}
                        >
                          {isSelected && <div className="w-2 h-2 bg-[#1A5C37] rounded-full" />}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-extrabold text-[#1A5C37] block uppercase">
                          +₹{base.price}
                        </span>
                        <span className="text-[10px] text-[#1F2621]/80 line-clamp-2 leading-tight font-medium">
                          {base.benefit}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
                  </motion.div>
                )}

                {activeStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-4 flex-1"
                  >
                    {/* 2. CHOOSE YOUR FRUITS & GREENS (Checkbox toggle) */}
                    <div className="space-y-4">
              <div className="flex items-center space-x-2.5">
                <span className="w-6 h-6 rounded-lg bg-[#1A5C37] border-2 border-[#1F2621] shadow-[1px_1px_0px_0px_#1F2621] text-white text-[10px] font-black flex items-center justify-center font-mono">
                  2
                </span>
                <h3 className="text-base font-black text-[#1F2621] uppercase tracking-tight">
                  Load Premium Fruits & Greens
                </h3>
              </div>
              <p className="text-xs text-[#1F2621]/70 -mt-2">Stack as many organic raw fruits or greens as you like. We meticulously select only locally sourced items.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {fruits.map((fruit) => {
                  const isSelected = selectedFruits.some(f => f.id === fruit.id);
                  return (
                    <button
                      key={fruit.id}
                      onClick={() => handleFruitToggle(fruit)}
                      className={`text-left p-4 rounded-xl border-2 transition-all cursor-pointer flex items-start space-x-3.5 relative ${
                        isSelected
                          ? 'border-[#1A5C37] bg-[#FAF6EE] shadow-[3px_3px_0px_0px_#1F2621]'
                          : 'border-[#1F2621] bg-white hover:bg-[#FAF6EE]/30 shadow-[1px_1px_0px_0px_#1F2621] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_#1F2621]'
                      }`}
                    >
                      {/* Ingredient Color Badge Indicator */}
                      <div 
                        className="w-5 h-5 rounded-md shrink-0 border-2 border-[#1F2621] shadow-[1px_1px_0px_0px_#1F2621]" 
                        style={{ backgroundColor: fruit.color }}
                      />

                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-black text-xs text-[#1F2621] uppercase tracking-tight">
                            {fruit.name}
                          </span>
                          <span className="text-[10px] font-extrabold text-[#1A5C37] shrink-0">
                            +₹{fruit.price}
                          </span>
                        </div>
                        <p className="text-[10px] text-[#1F2621]/75 leading-tight font-medium">
                          {fruit.benefit}
                        </p>
                        <div className="flex items-center space-x-2 text-[9px] font-mono font-bold text-[#1F2621]/50 pt-0.5">
                          <span>{fruit.calories} kcal</span>
                          <span>•</span>
                          <span>Protein: {fruit.protein}g</span>
                        </div>
                      </div>

                      {/* Small floating status icon */}
                      <div className="absolute top-2 right-2">
                        {isSelected ? (
                          <div className="bg-[#E88C7D] text-white rounded-md border-2 border-[#1F2621] p-0.5 shadow-[1px_1px_0px_0px_#1F2621]">
                            <Plus className="h-3 w-3 stroke-[3] rotate-45" />
                          </div>
                        ) : (
                          <div className="text-[#1F2621]/40 hover:text-[#1A5C37]">
                            <Plus className="h-3.5 w-3.5" />
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
                  </motion.div>
                )}

                {activeStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-4 flex-1"
                  >
                    {/* 3. CHOOSE YOUR SUPERFOODS (Checkbox toggle) */}
                    <div className="space-y-4">
              <div className="flex items-center space-x-2.5">
                <span className="w-6 h-6 rounded-lg bg-[#1A5C37] border-2 border-[#1F2621] shadow-[1px_1px_0px_0px_#1F2621] text-white text-[10px] font-black flex items-center justify-center font-mono">
                  3
                </span>
                <h3 className="text-base font-black text-[#1F2621] uppercase tracking-tight">
                  Charge with Superfood Boosters
                </h3>
              </div>
              <p className="text-xs text-[#1F2621]/70 -mt-2">Boost systemic bioavailability. These active compounds are incredibly nutrient-dense.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {superfoods.map((booster) => {
                  const isSelected = selectedSuperfoods.some(s => s.id === booster.id);
                  return (
                    <button
                      key={booster.id}
                      onClick={() => handleSuperfoodToggle(booster)}
                      className={`text-left p-4 rounded-xl border-2 transition-all cursor-pointer flex items-start space-x-3.5 relative ${
                        isSelected
                          ? 'border-[#1A5C37] bg-[#FAF6EE] shadow-[3px_3px_0px_0px_#1F2621]'
                          : 'border-[#1F2621] bg-white hover:bg-[#FAF6EE]/30 shadow-[1px_1px_0px_0px_#1F2621] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_#1F2621]'
                      }`}
                    >
                      {/* Mini indicator */}
                      <div 
                        className="w-5 h-5 rounded-md shrink-0 border-2 border-[#1F2621] shadow-[1px_1px_0px_0px_#1F2621] flex items-center justify-center text-[10px]" 
                        style={{ backgroundColor: booster.color }}
                      >
                        ⚡
                      </div>

                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-black text-xs text-[#1F2621] uppercase tracking-tight">
                            {booster.name}
                          </span>
                          <span className="text-[10px] font-extrabold text-[#1A5C37] shrink-0">
                            +₹{booster.price}
                          </span>
                        </div>
                        <p className="text-[10px] text-[#1F2621]/75 leading-tight font-medium">
                          {booster.benefit}
                        </p>
                      </div>

                      {/* Select icon */}
                      <div className="absolute top-2 right-2">
                        {isSelected ? (
                          <div className="bg-[#E88C7D] text-white rounded-md border-2 border-[#1F2621] p-0.5 shadow-[1px_1px_0px_0px_#1F2621]">
                            <Plus className="h-3 w-3 stroke-[3] rotate-45" />
                          </div>
                        ) : (
                          <div className="text-[#1F2621]/40 hover:text-[#1A5C37]">
                            <Plus className="h-3.5 w-3.5" />
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* STEP WORKSPACE CONTROL BAR */}
              <div className="flex items-center justify-between pt-4 border-t-2 border-[#1F2621]/10 mt-4">
                {activeStep > 1 ? (
                  <button
                    onClick={() => setActiveStep(prev => prev - 1)}
                    className="py-2 px-4 bg-white hover:bg-[#FAF6EE] text-[#1F2621] border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] hover:shadow-[3px_3px_0px_0px_#1F2621] text-[10px] font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_#1F2621]"
                  >
                    ← Back
                  </button>
                ) : (
                  <div /> // spacer
                )}

                {activeStep < 3 ? (
                  <button
                    onClick={() => setActiveStep(prev => prev + 1)}
                    className="py-2 px-5 bg-[#1A5C37] hover:bg-[#134428] text-white border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] hover:shadow-[3px_3px_0px_0px_#1F2621] text-[10px] font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_#1F2621]"
                  >
                    Next Step →
                  </button>
                ) : (
                  <button
                    onClick={handleAddToBag}
                    disabled={!selectedBase}
                    className={`py-2 px-5 rounded-lg font-black text-[10px] uppercase tracking-wider flex items-center space-x-1.5 border-2 border-[#1F2621] transition-all cursor-pointer ${
                      selectedBase
                        ? 'bg-[#E88C7D] text-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_#1F2621]'
                        : 'bg-[#D5CEBE]/40 text-[#1F2621]/40 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Blend & Add to Bag</span>
                  </button>
                )}
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* SUCCESS POPUP TOAST */}
      <AnimatePresence>
        {successToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[100] bg-[#FAF6EE] text-[#1F2621] px-5 py-4 rounded-xl flex items-center space-x-3.5 shadow-[4px_4px_0px_0px_#1F2621] border-3 border-[#1F2621] max-w-sm"
          >
            <div className="bg-[#1A5C37] text-white p-1.5 rounded-lg border border-[#1F2621]">
              <Sparkles className="h-4 w-4 fill-white" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-tight">Custom Sip Added!</p>
              <p className="text-[10px] font-semibold text-[#1F2621]/80">Your personalized blend has been stacked in the bag.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE STICKY FLOATING DASHBOARD */}
      <AnimatePresence>
        {selectedBase && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#FAF6EE] border-t-4 border-[#1F2621] p-3 sm:p-4 shadow-[0_-6px_20px_rgba(31,38,33,0.15)] flex items-center justify-between gap-4 pb-safe"
          >
            <div className="flex items-center space-x-3 overflow-hidden">
              {/* Miniature glass visualizer */}
              <div className="relative w-8 h-12 bg-white border-2 border-[#1F2621] rounded-b-lg rounded-t-sm overflow-hidden flex flex-col justify-end shadow-inner shrink-0">
                {/* Liquid fluid */}
                <motion.div
                  className="w-full relative"
                  initial={{ height: 0 }}
                  animate={{
                    height: `${Math.min(100, 30 + (selectedFruits.length * 15) + (selectedSuperfoods.length * 8))}%`
                  }}
                  style={{
                    backgroundColor: blendedHexColor,
                  }}
                />
              </div>

              {/* Price and Calories text */}
              <div className="space-y-0.5 truncate">
                <div className="text-[9px] font-black text-[#1F2621]/60 uppercase tracking-wider truncate">
                  {customName || "My Custom Sip"}
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-black text-[#1F2621]">₹{stats.price}</span>
                  <span className="text-[10px] font-bold text-[#E88C7D] font-mono shrink-0">🔥 {stats.calories} kcal</span>
                </div>
                {/* Micro metrics */}
                <div className="flex items-center space-x-1.5 text-[8px] font-bold font-mono">
                  <span className="text-amber-500">🍊 {stats.vitaminC}%</span>
                  <span className="text-[#1A5C37]">💪 {stats.protein}g</span>
                  <span className="text-[#1A5C37]">🌿 {stats.detox}/100</span>
                </div>
              </div>
            </div>

            {/* Quick Add CTA & Reset button */}
            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={handleAddToBag}
                className="bg-[#1A5C37] hover:bg-[#134428] text-white border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] text-[9px] font-black uppercase tracking-wider py-2.5 px-3 rounded-lg flex items-center space-x-1 active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_#1F2621] transition-all cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Add Sip</span>
              </button>
              <button
                onClick={handleReset}
                title="Reset"
                className="p-2 border-2 border-[#1F2621] bg-white hover:bg-[#FAF6EE] text-[#1F2621] rounded-lg shadow-[1px_1px_0px_0px_#1F2621] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_#1F2621] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 stroke-[2.5]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
