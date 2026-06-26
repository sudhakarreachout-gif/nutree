import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Leaf, 
  Flame, 
  Heart, 
  Check, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Undo2, 
  Info, 
  ShoppingBag, 
  Zap, 
  TrendingUp, 
  Droplet, 
  Award,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data';

interface SipQuizProps {
  onAddToCart: (item: MenuItem) => void;
  onCartClick: () => void;
}

// Defining our quiz options
interface FlavorOption {
  id: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  keywords: string[];
}

interface BenefitOption {
  id: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  tags: string[];
}

interface DislikeOption {
  id: string;
  label: string;
  ingredient: string;
}

export default function SipQuiz({ onAddToCart, onCartClick }: SipQuizProps) {
  // Quiz flow state
  const [step, setStep] = useState<number>(0); // 0: Start, 1: Flavors, 2: Benefits, 3: Dislikes, 4: Results
  
  // Selected answers state
  const [selectedFlavors, setSelectedFlavors] = useState<string[]>([]);
  const [selectedBenefit, setSelectedBenefit] = useState<string>('');
  const [selectedDislikes, setSelectedDislikes] = useState<string[]>([]);

  // Detailed Modal State for Recommended Items
  const [quizDetailItem, setQuizDetailItem] = useState<MenuItem | null>(null);

  // Success Notification State
  const [addedItemName, setAddedItemName] = useState<string | null>(null);

  // Flavor profiles choices
  const FLAVORS: FlavorOption[] = [
    { 
      id: 'fruity', 
      label: 'Fruity & Sweet', 
      description: 'Naturally sweet tropical fruits like Mango, Pineapple, Watermelon, and Apple.', 
      icon: Leaf,
      keywords: ['Mango', 'Pineapple', 'Apple', 'Watermelon', 'Banana', 'Orange', 'Pomegranate', 'Alphonso Mango']
    },
    { 
      id: 'earthy', 
      label: 'Earthy & Green', 
      description: 'Refreshing botanicals and rich superfoods like Spinach, Celery, Moringa, and Cucumber.', 
      icon: Leaf, 
      keywords: ['Spinach', 'Celery', 'Moringa', 'Moringa Leaf Powder', 'Cucumber', 'Basil Leaf']
    },
    { 
      id: 'spicy', 
      label: 'Spicy & Warming', 
      description: 'Zesty punches and cleansing digestive spices like Ginger, Turmeric, and Black Salt.', 
      icon: Flame, 
      keywords: ['Ginger', 'Turmeric', 'Turmeric Root', 'Raw Turmeric', 'Green Chili', 'Black Salt']
    },
    { 
      id: 'tangy', 
      label: 'Tangy & Citrus', 
      description: 'Sour, high-Vitamin C refreshers like Lemon, Lime, Amla, Kiwi, and Orange.', 
      icon: Zap, 
      keywords: ['Lemon', 'Lime', 'Amla', 'Kiwi', 'Orange', 'Pomegranate']
    },
    { 
      id: 'creamy', 
      label: 'Creamy & Nutty', 
      description: 'Rich, thick smoothies with Avocado, Coconut Milk, Almond Milk, and rich raw nuts.', 
      icon: Heart, 
      keywords: ['Avocado', 'Almond Milk', 'Coconut Milk', 'Cashews', 'Almonds', 'Cashew Paste']
    }
  ];

  // Health benefit choices
  const BENEFITS: BenefitOption[] = [
    { 
      id: 'immunity', 
      label: 'Immunity & Cold Shield', 
      description: 'Strengthen body defenses with Vitamin C, Turmeric, and Antioxidants.', 
      icon: Award, 
      tags: ['Immunity', 'Cold & Flu Shield', 'Antibacterial', 'Zinc Absorber', 'Antioxidant Bomb']
    },
    { 
      id: 'detox', 
      label: 'Deep Cellular Detox', 
      description: 'Purify cells, flush out liver toxins, and balance internal pH.', 
      icon: Leaf, 
      tags: ['Detox', 'Liver Cleanse', 'pH Balancer', 'Cell Cleansing', 'Alkalizing']
    },
    { 
      id: 'energy', 
      label: 'Energy & Stamina Boost', 
      description: 'Clean, long-lasting energy from natural complex carbs and healthy fats.', 
      icon: Zap, 
      tags: ['Instant Energy', 'Metabolism Boost', 'Clean Energy', 'Creamy Energy', 'All-Day Fuel']
    },
    { 
      id: 'inflammation', 
      label: 'Anti-Inflammatory & Joint Relief', 
      description: 'Calm internal soreness and improve mobility with raw active roots.', 
      icon: Heart, 
      tags: ['Anti-Inflammatory', 'Joint Care', 'Joint Flexibility', 'Beta-Carotene']
    },
    { 
      id: 'hydration', 
      label: 'Cooling & Deep Hydration', 
      description: 'Naturally replenish vital minerals, cool body heat, and soothe the throat.', 
      icon: Droplet, 
      tags: ['Hydration', 'Electrolyte Rich', 'Body Coolant', 'Low Calorie', 'Throat Relief']
    },
    { 
      id: 'meal-replacement', 
      label: 'Meal Replacement / Satiety', 
      description: 'Heavy, high-fiber, healthy fat mixes that keep you full and nourished.', 
      icon: TrendingUp, 
      tags: ['Meal Replacement', 'Healthy Fats', 'Balanced Meal', 'Low Glycemic', 'Super Fiber']
    }
  ];

  // Disliked ingredients to filter out
  const DISLIKED_INGREDIENTS: DislikeOption[] = [
    { id: 'ginger', label: 'Ginger / Turmeric', ingredient: 'Ginger' }, // Will filter both ginger and turmeric
    { id: 'beetroot', label: 'Beetroot', ingredient: 'Beetroot' },
    { id: 'celery', label: 'Celery / Parsley', ingredient: 'Celery' },
    { id: 'nuts', label: 'Nuts (Almond Milk, Cashews)', ingredient: 'Almond Milk' }, // Will check Almond Milk, Almonds, Cashews
    { id: 'moringa', label: 'Moringa Green Powder', ingredient: 'Moringa' },
    { id: 'spinach', label: 'Leafy Spinach', ingredient: 'Spinach' }
  ];

  // Multi-select flavor handler
  const handleFlavorToggle = (flavorId: string) => {
    setSelectedFlavors(prev => 
      prev.includes(flavorId) ? prev.filter(f => f !== flavorId) : [...prev, flavorId]
    );
  };

  // Multi-select dislikes handler
  const handleDislikeToggle = (dislikeId: string) => {
    setSelectedDislikes(prev => 
      prev.includes(dislikeId) ? prev.filter(d => d !== dislikeId) : [...prev, dislikeId]
    );
  };

  // Quick reset logic
  const handleResetQuiz = () => {
    setSelectedFlavors([]);
    setSelectedBenefit('');
    setSelectedDislikes([]);
    setStep(1);
  };

  // Navigation handlers
  const handleNextStep = () => {
    if (step === 1 && selectedFlavors.length === 0) {
      // Must choose at least one flavor vibe
      return;
    }
    if (step === 2 && !selectedBenefit) {
      // Must choose a benefit
      return;
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  // Dynamic recommendation matching algorithm
  const recommendedItems = useMemo(() => {
    if (step < 4) return [];

    // 1. Get exact disliked ingredients to scan
    const dislikedRawWords: string[] = [];
    selectedDislikes.forEach(id => {
      if (id === 'ginger') {
        dislikedRawWords.push('ginger', 'turmeric', 'turmeric root', 'raw turmeric');
      } else if (id === 'nuts') {
        dislikedRawWords.push('almond milk', 'cashews', 'almonds', 'cashew paste');
      } else if (id === 'celery') {
        dislikedRawWords.push('celery', 'parsley');
      } else if (id === 'moringa') {
        dislikedRawWords.push('moringa', 'moringa leaf powder');
      } else {
        const found = DISLIKED_INGREDIENTS.find(o => o.id === id);
        if (found) dislikedRawWords.push(found.ingredient.toLowerCase());
      }
    });

    // 2. Filter menu items by eliminating items containing any disliked ingredient
    let filteredList = MENU_ITEMS.filter(item => {
      const containsDisliked = item.ingredients.some(ing => 
        dislikedRawWords.some(dis => ing.toLowerCase().includes(dis))
      );
      return !containsDisliked;
    });

    // If too restrictive, provide at least something neutral but warn
    if (filteredList.length === 0) {
      filteredList = MENU_ITEMS.filter(item => item.category === 'refreshing' || item.category === 'sugarcane');
    }

    // 3. Score each filtered item based on flavor keywords and wellness goals
    const scoredList = filteredList.map(item => {
      let score = 0;
      const matchReasons: string[] = [];

      // Score for Wellness Goals (Benefit Match)
      const matchedBenefit = BENEFITS.find(b => b.id === selectedBenefit);
      if (matchedBenefit) {
        const matchingTags = item.tags.filter(tag => 
          matchedBenefit.tags.some(bt => bt.toLowerCase() === tag.toLowerCase() || tag.toLowerCase().includes(bt.toLowerCase()))
        );
        if (matchingTags.length > 0) {
          score += matchingTags.length * 4; // Weight benefit highly!
          matchReasons.push(`Excellent for ${matchedBenefit.label}`);
        }
      }

      // Score for Flavor Preferences
      selectedFlavors.forEach(flavorId => {
        const flavorObj = FLAVORS.find(f => f.id === flavorId);
        if (flavorObj) {
          // Check ingredients or tags for flavor match
          const keywordMatches = item.ingredients.filter(ing => 
            flavorObj.keywords.some(kw => ing.toLowerCase().includes(kw.toLowerCase()))
          );
          
          if (keywordMatches.length > 0) {
            score += keywordMatches.length * 1.5;
            matchReasons.push(`Matches your ${flavorObj.label} preference`);
          }
        }
      });

      // Bonus points for popular or new items
      if (item.isPopular) score += 1;
      if (item.isNew) score += 1;

      // Calculate compatibility percentage
      // Base score ceiling is around 12-15 points.
      const matchPercentage = Math.min(Math.round((score / 14) * 100), 99);

      return {
        item,
        score,
        matchPercentage: matchPercentage < 40 ? 60 + (matchPercentage % 20) : matchPercentage, // ensure a friendly match rate
        matchReasons: Array.from(new Set(matchReasons)).slice(0, 3) // remove duplicates
      };
    });

    // 4. Sort by score descending and return top 3
    const sorted = scoredList.sort((a, b) => b.score - a.score);
    return sorted.slice(0, 3);

  }, [step, selectedFlavors, selectedBenefit, selectedDislikes]);

  // Handle direct cart add with local notification feedback
  const handleAddWithFeedback = (item: MenuItem) => {
    onAddToCart(item);
    setAddedItemName(item.name);
    setTimeout(() => {
      setAddedItemName(null);
    }, 2500);
  };

  return (
    <section id="quiz" className="py-24 bg-[#FAF6EE] relative overflow-hidden border-b-2 border-[#1F2621]">
      {/* Background ambient accents */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#1A5C37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-60 h-60 bg-[#E88C7D]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center space-y-4 mb-12">
          <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#1A5C37] text-white text-[10px] font-extrabold tracking-widest uppercase rounded-xl border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621]">
            <Sparkles className="h-3.5 w-3.5 text-[#E88C7D] animate-pulse" />
            <span>Taste Finder</span>
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-[#1F2621] tracking-tight leading-none">
            Find Your <span className="italic font-normal text-[#E88C7D] font-display">Perfect Sip</span>
          </h2>
          <p className="text-[#1F2621]/80 text-sm sm:text-base max-w-xl mx-auto">
            Answer 3 quick questions about your flavor preferences and wellness goals to find the ideal cold-pressed juices and smoothies for your body.
          </p>
          <div className="h-1 w-16 bg-[#1F2621] mx-auto rounded-full mt-2" />
        </div>

        {/* --- MAIN QUIZ WIDGET BOARD --- */}
        <div className="bg-white border-2 border-[#1F2621] rounded-2xl p-6 sm:p-10 shadow-[6px_6px_0px_0px_#1F2621] relative overflow-hidden min-h-[460px] flex flex-col justify-between">
          
          <AnimatePresence mode="wait">
            
            {/* STEP 0: START LANDING */}
            {step === 0 && (
              <motion.div
                key="start-step"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="text-center py-8 space-y-8 my-auto"
              >
                <div className="mx-auto bg-[#1A5C37] text-white p-5 rounded-xl w-16 h-16 flex items-center justify-center border-2 border-[#1F2621] shadow-[3px_3px_0px_0px_#1F2621] rotate-6">
                  <Leaf className="h-8 w-8 text-[#E88C7D] stroke-[1.8]" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-black font-display text-[#1F2621]">
                    What does your body need today?
                  </h3>
                  <p className="text-[#1F2621]/70 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                    Every juice we press is 100% natural, containing absolutely zero added sugars or dilutions to keep you feeling vibrant, healthy, and refreshed.
                  </p>
                </div>
                <div>
                  <button
                    onClick={() => setStep(1)}
                    className="craft-button-solid font-black py-4 px-10 rounded-xl inline-flex items-center space-x-2 text-xs uppercase tracking-wider cursor-pointer"
                  >
                    <span>Start Smoothie Matcher</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center justify-center space-x-6 text-[10px] text-[#1F2621]/60 font-mono font-bold">
                  <span className="flex items-center space-x-1">
                    <Check className="h-3.5 w-3.5 text-[#1A5C37]" />
                    <span>3 Quick Steps</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center space-x-1">
                    <Check className="h-3.5 w-3.5 text-[#1A5C37]" />
                    <span>Pure Active Ingredients</span>
                  </span>
                </div>
              </motion.div>
            )}

            {/* STEP 1: FLAVORS PROFILE */}
            {step === 1 && (
              <motion.div
                key="flavors-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Step Header */}
                <div className="flex items-center justify-between border-b-2 border-[#1F2621]/10 pb-4">
                  <div>
                    <span className="text-[10px] font-bold text-[#1A5C37] font-mono tracking-widest uppercase">
                      Question 1 of 3
                    </span>
                    <h3 className="text-lg font-black text-[#1F2621] mt-1 uppercase tracking-tight">
                      Choose your favorite flavor vibes
                    </h3>
                  </div>
                  <span className="text-[10px] font-extrabold text-[#1F2621] bg-[#FAF6EE] border border-[#1F2621] px-2.5 py-1 rounded-md uppercase tracking-wider">
                    Select one or more
                  </span>
                </div>

                {/* Grid Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {FLAVORS.map((f) => {
                    const isSelected = selectedFlavors.includes(f.id);
                    const IconComp = f.icon;
                    return (
                      <button
                        key={f.id}
                        onClick={() => handleFlavorToggle(f.id)}
                        className={`text-left p-5 rounded-xl border-2 transition-all flex items-start space-x-4 relative overflow-hidden group cursor-pointer ${
                          isSelected
                            ? 'bg-[#1A5C37] border-[#1F2621] text-white shadow-[3px_3px_0px_0px_#1F2621]'
                            : 'bg-white border-[#1F2621] text-[#1F2621] shadow-[3px_3px_0px_0px_#1F2621] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_#1F2621]'
                        }`}
                      >
                        <div className={`p-2 rounded-lg shrink-0 border border-[#1F2621]/10 ${
                          isSelected ? 'bg-white/15 text-white' : 'bg-[#1A5C37]/10 text-[#1A5C37]'
                        }`}>
                          <IconComp className="h-4.5 w-4.5" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-xs font-black uppercase tracking-wider">
                            {f.label}
                          </h4>
                          <p className={`text-[11px] leading-relaxed font-normal ${isSelected ? 'text-emerald-100' : 'text-[#1F2621]/70'}`}>
                            {f.description}
                          </p>
                        </div>
                        {isSelected && (
                          <div className="absolute top-4 right-4 bg-[#E88C7D] text-[#1F2621] border border-[#1F2621] p-0.5 rounded-full">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Footer Controls */}
                <div className="flex items-center justify-between border-t-2 border-[#1F2621]/10 pt-6 mt-6">
                  <button
                    onClick={() => setStep(0)}
                    className="craft-button-outline px-5 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-wider inline-flex items-center space-x-1.5 cursor-pointer bg-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Back</span>
                  </button>
                  <button
                    disabled={selectedFlavors.length === 0}
                    onClick={handleNextStep}
                    className={`px-6 py-3 rounded-xl font-extrabold text-[10px] uppercase tracking-wider inline-flex items-center space-x-1.5 transition-all cursor-pointer ${
                      selectedFlavors.length > 0
                        ? 'craft-button-solid'
                        : 'bg-gray-200 text-gray-400 border-2 border-gray-300 cursor-not-allowed'
                    }`}
                  >
                    <span>Next: Wellness Goal</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: WELLNESS GOALS */}
            {step === 2 && (
              <motion.div
                key="benefits-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Step Header */}
                <div className="flex items-center justify-between border-b-2 border-[#1F2621]/10 pb-4">
                  <div>
                    <span className="text-[10px] font-bold text-[#1A5C37] font-mono tracking-widest uppercase">
                      Question 2 of 3
                    </span>
                    <h3 className="text-lg font-black text-[#1F2621] mt-1 uppercase tracking-tight">
                      Select your primary health objective today
                    </h3>
                  </div>
                  <span className="text-[10px] font-extrabold text-[#1F2621] bg-[#FAF6EE] border border-[#1F2621] px-2.5 py-1 rounded-md uppercase tracking-wider">
                    Select one focus
                  </span>
                </div>

                {/* Grid Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BENEFITS.map((b) => {
                    const isSelected = selectedBenefit === b.id;
                    const IconComp = b.icon;
                    return (
                      <button
                        key={b.id}
                        onClick={() => setSelectedBenefit(b.id)}
                        className={`text-left p-5 rounded-xl border-2 transition-all flex items-start space-x-4 relative overflow-hidden group cursor-pointer ${
                          isSelected
                            ? 'bg-[#1A5C37] border-[#1F2621] text-white shadow-[3px_3px_0px_0px_#1F2621]'
                            : 'bg-white border-[#1F2621] text-[#1F2621] shadow-[3px_3px_0px_0px_#1F2621] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_#1F2621]'
                        }`}
                      >
                        <div className={`p-2 rounded-lg shrink-0 border border-[#1F2621]/10 ${
                          isSelected ? 'bg-white/15 text-white' : 'bg-[#1A5C37]/10 text-[#1A5C37]'
                        }`}>
                          <IconComp className="h-4.5 w-4.5" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-xs font-black uppercase tracking-wider">
                            {b.label}
                          </h4>
                          <p className={`text-[11px] leading-relaxed font-normal ${isSelected ? 'text-emerald-100' : 'text-[#1F2621]/70'}`}>
                            {b.description}
                          </p>
                        </div>
                        {isSelected && (
                          <div className="absolute top-4 right-4 bg-[#E88C7D] text-[#1F2621] border border-[#1F2621] p-0.5 rounded-full">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Footer Controls */}
                <div className="flex items-center justify-between border-t-2 border-[#1F2621]/10 pt-6 mt-6">
                  <button
                    onClick={handlePrevStep}
                    className="craft-button-outline px-5 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-wider inline-flex items-center space-x-1.5 cursor-pointer bg-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Back</span>
                  </button>
                  <button
                    disabled={!selectedBenefit}
                    onClick={handleNextStep}
                    className={`px-6 py-3 rounded-xl font-extrabold text-[10px] uppercase tracking-wider inline-flex items-center space-x-1.5 transition-all cursor-pointer ${
                      selectedBenefit
                        ? 'craft-button-solid'
                        : 'bg-gray-200 text-gray-400 border-2 border-gray-300 cursor-not-allowed'
                    }`}
                  >
                    <span>Next: Preferences</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: DISLIKED INGREDIENTS */}
            {step === 3 && (
              <motion.div
                key="dislikes-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Step Header */}
                <div className="flex items-center justify-between border-b-2 border-[#1F2621]/10 pb-4">
                  <div>
                    <span className="text-[10px] font-bold text-[#1A5C37] font-mono tracking-widest uppercase">
                      Question 3 of 3
                    </span>
                    <h3 className="text-lg font-black text-[#1F2621] mt-1 uppercase tracking-tight">
                      Are there any ingredients you prefer to avoid?
                    </h3>
                  </div>
                  <span className="text-[10px] font-extrabold text-[#1F2621] bg-[#FAF6EE] border border-[#1F2621] px-2.5 py-1 rounded-md uppercase tracking-wider">
                    Optional
                  </span>
                </div>

                {/* Description info */}
                <div className="bg-[#FAF6EE] border-2 border-[#1F2621] rounded-xl p-4 flex items-start space-x-3 text-[#1F2621] text-xs shadow-[2px_2px_0px_0px_#1F2621]">
                  <AlertCircle className="h-5 w-5 text-[#E88C7D] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold uppercase tracking-wider text-[11px] block">Allergy & Taste Scan</span>
                    <span className="text-[11px] text-[#1F2621]/70 leading-relaxed block mt-1">
                      We will automatically filter our menu catalogue to guarantee the matched recommendations do not contain these specific botanicals or allergy triggers.
                    </span>
                  </div>
                </div>

                {/* List Options */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {DISLIKED_INGREDIENTS.map((d) => {
                    const isSelected = selectedDislikes.includes(d.id);
                    return (
                      <button
                        key={d.id}
                        onClick={() => handleDislikeToggle(d.id)}
                        className={`p-4 rounded-xl border-2 text-[10px] font-extrabold uppercase tracking-wider text-center transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                          isSelected
                            ? 'bg-[#E88C7D]/20 border-[#1F2621] text-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621]'
                            : 'bg-white border-[#1F2621] text-[#1F2621]/80 shadow-[2px_2px_0px_0px_#1F2621] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_#1F2621]'
                        }`}
                      >
                        {isSelected ? (
                          <X className="h-4 w-4 text-[#E88C7D] shrink-0" />
                        ) : (
                          <div className="w-1.5 h-1.5 rounded-full bg-[#1F2621]/30" />
                        )}
                        <span>{d.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Clear options or No preferences */}
                <div className="text-center">
                  <button
                    onClick={() => {
                      setSelectedDislikes([]);
                      setStep(4);
                    }}
                    className="text-xs font-bold text-[#1A5C37] hover:text-[#E88C7D] underline cursor-pointer"
                  >
                    I have no preferences or dislikes. Show matches!
                  </button>
                </div>

                {/* Footer Controls */}
                <div className="flex items-center justify-between border-t-2 border-[#1F2621]/10 pt-6 mt-6">
                  <button
                    onClick={handlePrevStep}
                    className="craft-button-outline px-5 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-wider inline-flex items-center space-x-1.5 cursor-pointer bg-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Back</span>
                  </button>
                  <button
                    onClick={handleNextStep}
                    className="craft-button-solid px-6 py-3 rounded-xl font-bold text-[10px] uppercase tracking-wider inline-flex items-center space-x-1.5 cursor-pointer"
                  >
                    <span>Generate Matches</span>
                    <Sparkles className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: RECOMMENDATION RESULTS */}
            {step === 4 && (
              <motion.div
                key="results-step"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                {/* Result Title Panel */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b-2 border-[#1F2621]/10">
                  <div className="text-center sm:text-left">
                    <span className="text-[10px] font-bold text-[#1A5C37] font-mono tracking-widest uppercase block">
                      Finder Match Complete
                    </span>
                    <h3 className="text-2xl font-black font-display text-[#1F2621] mt-1">
                      Your Curated matches
                    </h3>
                  </div>

                  <button
                    onClick={handleResetQuiz}
                    className="craft-button-outline px-4 py-2 rounded-xl text-[10px] font-extrabold uppercase tracking-wider inline-flex items-center space-x-1.5 transition-all cursor-pointer bg-white"
                  >
                    <Undo2 className="h-3.5 w-3.5" />
                    <span>Retake Quiz</span>
                  </button>
                </div>

                {/* Results List */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {recommendedItems.map(({ item, matchPercentage, matchReasons }, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-white rounded-xl border-2 border-[#1F2621] p-5 shadow-[4px_4px_0px_0px_#1F2621] relative flex flex-col justify-between hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#1F2621] transition-all group"
                    >
                      {/* Top Match Ribbon */}
                      <div className="absolute top-4 right-4 bg-[#1A5C37] text-white px-2.5 py-1 rounded-lg text-[9px] font-extrabold font-mono flex items-center space-x-1 border border-[#1F2621]">
                        <Sparkles className="h-3 w-3 text-[#E88C7D]" />
                        <span>{matchPercentage}% Match</span>
                      </div>

                      {/* Content details */}
                      <div className="space-y-4 flex-1">
                        {/* Dynamic juice bar */}
                        <div 
                          className="h-2.5 w-12 rounded-full mb-2" 
                          style={{ backgroundColor: item.color }}
                        />

                        <div>
                          <h4 className="text-base font-extrabold text-[#1F2621] leading-snug group-hover:text-[#1A5C37] transition-colors">
                            {item.name}
                          </h4>
                          <span className="text-[10px] font-extrabold text-gray-400 font-mono block mt-0.5 uppercase tracking-wider">
                            {item.category} Juice
                          </span>
                        </div>

                        <p className="text-xs text-[#1F2621]/85 leading-relaxed line-clamp-3 font-normal">
                          {item.description}
                        </p>

                        {/* Why it matches tags */}
                        <div className="space-y-1.5 pt-2">
                          {matchReasons.map((reason, rIdx) => (
                            <span 
                              key={rIdx} 
                              className="inline-flex items-center space-x-1 text-[9px] font-extrabold text-[#1A5C37] bg-[#FAF6EE] border border-[#1F2621]/20 px-2.5 py-1 rounded-md leading-none uppercase tracking-wide"
                            >
                              <Check className="h-2.5 w-2.5 text-[#1A5C37] stroke-[3]" />
                              <span>{reason}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Pricing and adding block */}
                      <div className="pt-4 mt-4 border-t-2 border-[#1F2621]/10 flex items-center justify-between">
                        <div className="space-y-0.5">
                          <span className="text-[9px] font-extrabold text-gray-400 font-mono uppercase tracking-widest block">
                            Price
                          </span>
                          <span className="text-lg font-black text-[#1F2621] block leading-none">
                            ₹{item.price}
                          </span>
                        </div>

                        <div className="flex items-center space-x-1.5">
                          {/* Info Button */}
                          <button
                            onClick={() => setQuizDetailItem(item)}
                            className="p-2.5 bg-white border-2 border-[#1F2621] text-[#1F2621] hover:bg-[#D5CEBE]/20 rounded-xl transition-all cursor-pointer"
                            title="Nutrition details"
                          >
                            <Info className="h-4 w-4" />
                          </button>

                          {/* Add to Cart button */}
                          <button
                            onClick={() => handleAddWithFeedback(item)}
                            className="bg-[#1A5C37] hover:bg-[#134428] text-white font-extrabold px-3 py-2.5 rounded-xl text-[10px] uppercase tracking-wider border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_#1F2621] transition-all flex items-center space-x-1 cursor-pointer"
                          >
                            <span>Add</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Dynamic fallback info if they want more choices */}
                <div className="text-center pt-4">
                  <p className="text-xs text-[#1F2621]/60">
                    Want to see everything? Scroll to our{' '}
                    <button
                      onClick={() => {
                        document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-[#1A5C37] font-extrabold underline hover:text-[#E88C7D]"
                    >
                      crafted catalog section
                    </button>{' '}
                    to browse all {MENU_ITEMS.length} items.
                  </p>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

           {/* Bottom Progress Tracker bar */}
           {step > 0 && step < 4 && (
             <div className="border-t-2 border-[#1F2621]/10 pt-4 mt-8 flex items-center justify-between">
               <div className="flex items-center space-x-2">
                 {[1, 2, 3].map((s) => (
                   <div
                     key={s}
                     className={`h-2.5 rounded-full border border-[#1F2621] transition-all duration-300 ${
                       s === step
                         ? 'w-8 bg-[#E88C7D]'
                         : s < step
                         ? 'w-2 bg-[#1A5C37]'
                         : 'w-2 bg-[#FAF6EE]'
                     }`}
                   />
                 ))}
               </div>
               <span className="text-[10px] font-extrabold text-[#1F2621]/60 font-mono">
                 {Math.round((step / 3) * 100)}% Complete
               </span>
             </div>
           )}

         </div>

       </div>

       {/* --- RECOMENDED ITEM DETAILED NUTRITION DIALOG --- */}
       <AnimatePresence>
         {quizDetailItem && (
           <div className="fixed inset-0 z-110 overflow-y-auto">
             {/* Backdrop */}
             <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setQuizDetailItem(null)}
               className="fixed inset-0 bg-black/60 backdrop-blur-xs"
             />

             <div className="flex min-h-full items-center justify-center p-4 text-center">
               <motion.div
                 initial={{ opacity: 0, scale: 0.95, y: 30 }}
                 animate={{ opacity: 1, scale: 1, y: 0 }}
                 exit={{ opacity: 0, scale: 0.95, y: 30 }}
                 className="w-full max-w-md overflow-hidden rounded-2xl bg-[#FAF6EE] border-3 border-[#1F2621] p-6 sm:p-8 text-left align-middle shadow-[8px_8px_0px_0px_#1F2621] relative z-20 space-y-5"
               >
                 
                 <div className="flex items-start justify-between border-b-2 border-[#1F2621]/10 pb-4">
                   <div className="space-y-1">
                     <span 
                       className="inline-block text-[9px] font-extrabold tracking-widest px-2.5 py-1 rounded-md uppercase text-white border border-[#1F2621]"
                       style={{ backgroundColor: quizDetailItem.color }}
                     >
                       {quizDetailItem.category} Focus
                     </span>
                     <h3 className="text-xl font-black text-[#1F2621] mt-1 font-display">
                       {quizDetailItem.name}
                     </h3>
                   </div>

                   <button
                     onClick={() => setQuizDetailItem(null)}
                     className="p-1.5 rounded-lg border border-[#1F2621]/20 hover:bg-[#D5CEBE]/20 text-[#1F2621] transition-all cursor-pointer"
                   >
                     <X className="h-4 w-4" />
                   </button>
                 </div>

                 <p className="text-[#1F2621]/80 text-xs sm:text-sm font-normal leading-relaxed">
                   {quizDetailItem.description}
                 </p>

                 {/* Recipe ingredients */}
                 <div className="space-y-2">
                   <h4 className="text-[10px] font-extrabold tracking-wider text-gray-400 uppercase">
                     Therapeutic Recipe
                   </h4>
                   <div className="flex flex-wrap gap-1.5">
                     {quizDetailItem.ingredients.map((ing) => (
                       <span
                         key={ing}
                         className="bg-white text-[#1F2621] text-[10px] font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-md flex items-center gap-1 border-2 border-[#1F2621] shadow-[1px_1px_0px_0px_#1F2621]"
                       >
                         <Check className="h-3 w-3 text-[#1A5C37]" />
                         <span>{ing}</span>
                       </span>
                     ))}
                   </div>
                 </div>

                 {/* Calories or nutrition index */}
                 <div className="bg-white p-4 rounded-xl border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] flex justify-between items-center text-xs">
                   <div>
                     <span className="text-[9px] font-extrabold text-gray-400 block uppercase">
                       Est. Calorie Value
                     </span>
                     <span className="text-sm font-black text-[#1F2621]">
                       {quizDetailItem.calories ? `${quizDetailItem.calories} Kcal` : '110 Kcal'}
                     </span>
                   </div>
                   <div>
                     <span className="text-[9px] font-extrabold text-[#1A5C37] block uppercase">
                       Pristine Extraction
                     </span>
                     <span className="text-xs font-extrabold text-[#1A5C37] uppercase">
                       No Added Sugar
                     </span>
                   </div>
                 </div>

                 {/* Note */}
                 <div className="bg-[#1A5C37]/10 p-3.5 rounded-xl border border-[#1F2621]/15 flex items-start gap-2.5">
                   <Leaf className="h-4 w-4 text-[#1A5C37] shrink-0 mt-0.5" />
                   <p className="text-[#1F2621]/80 text-[10px] sm:text-[11px] leading-relaxed">
                     Freshly pressed on order at our Kasturibaipet studio. Cold-press extraction preserves all the fresh vitamins, minerals, and raw enzymes to keep your juice as nutritious and refreshing as possible.
                   </p>
                 </div>

                 {/* Action */}
                 <button
                   onClick={() => {
                     handleAddWithFeedback(quizDetailItem);
                     setQuizDetailItem(null);
                   }}
                   className="w-full bg-[#1A5C37] hover:bg-[#134428] text-white font-extrabold py-3.5 px-4 rounded-xl border-2 border-[#1F2621] shadow-[4px_4px_0px_0px_#1F2621] transition-all cursor-pointer"
                 >
                   <ShoppingBag className="h-4 w-4" />
                   <span>Add to Bag (₹{quizDetailItem.price})</span>
                 </button>

               </motion.div>
             </div>
           </div>
         )}
       </AnimatePresence>

       {/* Local Success Notification Toast */}
       <AnimatePresence>
         {addedItemName && (
           <motion.div
             initial={{ opacity: 0, y: 50, scale: 0.9 }}
             animate={{ opacity: 1, y: 0, scale: 1 }}
             exit={{ opacity: 0, y: 50, scale: 0.9 }}
             className="fixed bottom-6 right-6 z-120 bg-[#1F2621] text-white px-5 py-3.5 rounded-xl flex items-center space-x-2.5 shadow-[4px_4px_0px_0px_#E88C7D] border-2 border-[#1F2621] max-w-xs text-xs font-bold font-sans cursor-pointer"
             onClick={onCartClick}
           >
             <div className="bg-[#E88C7D] text-[#1F2621] p-1 rounded-lg shrink-0 border border-[#1F2621]">
               <Check className="h-3.5 w-3.5 stroke-[3]" />
             </div>
             <span>{addedItemName} added to Bag! Click to view.</span>
           </motion.div>
         )}
       </AnimatePresence>

    </section>
  );
}
