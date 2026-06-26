import React from 'react';
import { ArrowRight, Leaf, ShieldAlert, Zap, Flame, Compass, Sparkles, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onExploreMenu: () => void;
  onEnterLab: () => void;
}

export default function Hero({ onExploreMenu, onEnterLab }: HeroProps) {
  // We can cycle colors in the mock bottle to make it feel vibrant and active!
  const bottleVariants = {
    animate: {
      background: [
        'linear-gradient(to top, #A23E2E, #E88C7D)', // Clay Pink / Warm Plum
        'linear-gradient(to top, #D48C3E, #F5A65B)', // Saffron Orange / Gold
        'linear-gradient(to top, #1A5C37, #8BBF9F)', // Spinach / Matcha Green
        'linear-gradient(to top, #4A2840, #9E6287)', // Dragonfruit / Wild Berry
      ],
      transition: {
        duration: 10,
        repeat: Infinity,
        repeatType: "mirror" as const,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-[#FAF6EE] pt-12 pb-24 sm:pb-32 border-b-2 border-[#1F2621]">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          {/* Left Column - Editorial Showcase */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-[#1A5C37] text-white px-4 py-2 border-2 border-[#1F2621] rounded-xl text-[10px] font-extrabold tracking-widest uppercase shadow-[3px_3px_0px_0px_#1F2621]"
            >
              <Leaf className="h-4 w-4 text-[#E88C7D] shrink-0" />
              <span>Vijayawada's Micro Cold-Pressery</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6.5xl font-black text-[#1F2621] tracking-tight leading-[0.95]"
            >
              Raw, vibrant <br />
              <span className="italic font-normal text-[#E88C7D] font-display">living juices</span> <br className="hidden sm:inline" />
              pressed for your body.
            </motion.h1>

            {/* Subtitle / Philosophy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base md:text-lg text-[#1F2621]/80 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed"
            >
              We craft cold-pressed botanical extractions beside Tanuja Diagnosis in Kasturibaipet. Zero Added Sugar, zero pasteurization, and zero shortcuts. Only pure living enzymes, enzymes, and active nutrition to brighten your day.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={onExploreMenu}
                className="w-full sm:w-auto craft-button-solid font-black px-8 py-4.5 rounded-xl flex items-center justify-center space-x-2.5 cursor-pointer text-xs uppercase tracking-wider"
              >
                <span>View Daily Menu</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={onEnterLab}
                className="w-full sm:w-auto craft-button-outline font-black px-8 py-4.5 rounded-xl flex items-center justify-center space-x-2.5 cursor-pointer text-xs uppercase tracking-wider bg-white"
              >
                <Compass className="h-4.5 w-4.5 text-[#1A5C37]" />
                <span>Custom Blend Lab</span>
              </button>
            </motion.div>

            {/* Micro Quiz Callout */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-xs text-[#1F2621]/70 flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2"
            >
              <span className="font-medium">Confused by the botanical options?</span>
              <button 
                onClick={() => document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-[#E88C7D] hover:text-[#1A5C37] font-extrabold underline flex items-center space-x-1 cursor-pointer transition-colors"
              >
                <span>Try the 60s Taste Finder Quiz</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>

            {/* Bullet Highlights Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t-2 border-[#1F2621]/15 max-w-lg mx-auto lg:mx-0 text-left"
            >
              <div className="flex items-center space-x-2">
                <div className="bg-[#1A5C37]/10 p-2 rounded-lg text-[#1A5C37] border border-[#1F2621]/10">
                  <Leaf className="h-4 w-4" />
                </div>
                <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#1F2621]">100% Raw Ingredients</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-[#F5A65B]/10 p-2 rounded-lg text-[#F5A65B] border border-[#1F2621]/10">
                  <ShieldAlert className="h-4 w-4" />
                </div>
                <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#1F2621]">No Added Sugar or Water</span>
              </div>
              <div className="flex items-center space-x-2 col-span-2 sm:col-span-1">
                <div className="bg-[#E88C7D]/10 p-2 rounded-lg text-[#E88C7D] border border-[#1F2621]/10">
                  <Zap className="h-4 w-4" />
                </div>
                <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#1F2621]">Max Bioavailability</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column - Hand-Crafted Art Collage */}
          <div className="lg:col-span-5 flex justify-center items-center relative py-6">
            
            {/* Stamp-like round badge */}
            <div className="absolute top-0 right-4 sm:-right-8 w-24 h-24 rounded-full border-2 border-dashed border-[#1F2621]/30 flex flex-col items-center justify-center rotate-12 bg-[#FAF6EE] p-2 text-center pointer-events-none">
              <span className="text-[7px] font-black font-mono uppercase tracking-widest text-[#1F2621]/50">ESTD. 2024</span>
              <span className="text-[10px] font-display font-black text-[#1A5C37]">PRESSED DAILY</span>
              <span className="text-[8px] font-bold text-[#FAF6EE] bg-[#1A5C37] px-1 rounded-sm mt-0.5">VIJAYAWADA</span>
            </div>

            <div className="relative w-80 h-[430px] flex justify-center items-center">
              
              {/* Floating Leaf 1 */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [2, 10, 2] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -top-4 left-2 bg-[#FAF6EE] border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] px-3.5 py-2 rounded-xl flex items-center space-x-2 z-30"
              >
                <div className="bg-[#1A5C37] text-white p-1 rounded-md">
                   <Leaf className="h-3 w-3" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wide text-[#1F2621]">Fresh Moringa</span>
              </motion.div>

              {/* Floating Ingredient 2 */}
              <motion.div
                animate={{ y: [0, 8, 0], rotate: [-2, -8, -2] }}
                transition={{ duration: 6, repeat: Infinity, delay: 1 }}
                className="absolute bottom-16 -left-2 sm:-left-10 bg-[#FAF6EE] border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] px-3.5 py-2 rounded-xl flex items-center space-x-2 z-30"
              >
                <div className="bg-[#F5A65B] text-white p-1 rounded-md">
                  <Flame className="h-3 w-3" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wide text-[#1F2621]">Raw Ginger</span>
              </motion.div>

              {/* Floating Ingredient 3 */}
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [1, 6, 1] }}
                transition={{ duration: 5.5, repeat: Infinity, delay: 2 }}
                className="absolute top-28 -right-2 sm:-right-12 bg-[#FAF6EE] border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] px-3.5 py-2 rounded-xl flex items-center space-x-2 z-30"
              >
                <div className="bg-[#E88C7D] text-[#1F2621] p-1 rounded-md">
                  <Zap className="h-3 w-3 text-white" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wide text-[#1F2621]">Raw Beetroot</span>
              </motion.div>

              {/* The Master Bottle Visual Mockup */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', duration: 1.2 }}
                className="w-56 h-[380px] bg-white border-2 border-[#1F2621] rounded-2xl p-2.5 shadow-[6px_6px_0px_0px_#1F2621] relative flex flex-col justify-between overflow-hidden group hover:scale-[1.02] transition-transform duration-300 z-10"
              >
                {/* Bottle Cap */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-4 w-16 bg-neutral-800 rounded-b-md shadow-inner z-20 border-b border-white/20" />

                {/* Main Liquid Area - Cycling Colors */}
                <motion.div
                  variants={bottleVariants}
                  animate="animate"
                  className="w-full h-full rounded-xl overflow-hidden relative shadow-inner flex flex-col justify-end"
                >
                  {/* Glass reflections */}
                  <div className="absolute inset-y-0 left-2 w-1.5 bg-white/20 z-10" />
                  <div className="absolute inset-y-0 right-2 w-1 bg-black/10 z-10" />

                  {/* Bottle Label */}
                  <div className="mx-2.5 my-5 bg-white border-2 border-[#1F2621] rounded-lg p-3 text-center shadow-md relative z-10">
                    <span className="text-[8px] tracking-widest text-[#1A5C37] font-black uppercase font-mono block">
                      NUTREE SIP
                    </span>
                    <h3 className="text-sm font-black text-[#1F2621] leading-none mt-1 uppercase font-display italic">
                      Pressed Raw
                    </h3>
                    <p className="text-[7px] text-[#1F2621]/60 font-bold mt-1.5 font-mono tracking-widest uppercase">
                      VIJAYAWADA • AP
                    </p>
                    <div className="mt-2 h-0.5 w-6 bg-[#1F2621] mx-auto rounded-full" />
                  </div>
                </motion.div>
              </motion.div>

              {/* Liquid Level Indicator Accent */}
              <div className="absolute bottom-2 right-1/4 translate-x-1/2 text-[9px] font-mono font-bold text-[#1F2621] bg-white px-2 py-0.5 rounded-md border-2 border-[#1F2621] z-10 shadow-[2px_2px_0px_0px_#1F2621]">
                500 ML
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
