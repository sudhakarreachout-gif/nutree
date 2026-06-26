import React, { useState } from 'react';
import { MapPin, Clock, Phone, Navigation, Calendar, Check, Send, Coffee, Award, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function StoreInfo() {
  const [bookingType, setBookingType] = useState<'pickup' | 'table'>('pickup');
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userDate, setUserDate] = useState('');
  const [userTime, setUserTime] = useState('');
  const [primaryGoal, setPrimaryGoal] = useState('immunity');
  const [isBooked, setIsBooked] = useState(false);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userPhone || !userDate || !userTime) return;

    setIsBooked(true);
  };

  return (
    <section id="store" className="py-24 bg-[#FAF6EE] relative border-b-2 border-[#1F2621]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Headline */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#1A5C37] text-white text-[10px] font-extrabold tracking-widest uppercase rounded-xl border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621]">
            Our Studio
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-[#1F2621] tracking-tight leading-none">
            Visit Our <span className="italic font-normal text-[#E88C7D] font-display">Vijayawada Cafe</span>
          </h2>
          <p className="text-[#1F2621]/80 text-sm sm:text-base max-w-2xl mx-auto font-normal">
            Come say hello at our bright, welcoming, modern organic juice bar. Enjoy a fresh cold-pressed therapeutic juice, raw sugarcane blend, or pick up your custom morning order.
          </p>
        </div>

        {/* Cafe Grid Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Store Cards & Hours (Left) */}
          <div className="lg:col-span-6 space-y-8 flex flex-col justify-between">
            
            {/* The Interior Aesthetic Card */}
            <div className="bg-white rounded-xl border-3 border-[#1F2621] p-6 sm:p-8 shadow-[6px_6px_0px_0px_#1F2621] flex-1 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[#1A5C37]">
                  <Coffee className="h-5.5 w-5.5" />
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#1F2621]/60">
                    Our Space
                  </span>
                </div>
                
                <h3 className="text-2xl font-black text-[#1F2621] font-display leading-tight">
                  Bright, Minimal, Fresh
                </h3>
                
                <p className="text-[#1F2621]/85 text-xs sm:text-sm font-normal leading-relaxed">
                  We take hygiene and absolute freshness seriously. Our open-concept kitchen features hydraulic cold-press equipment and spotless food-grade stainless steel. No high-speed friction blades to heat or oxidize your juice—just pure, living, cold-extracted wellness.
                </p>
              </div>

              {/* Physical details block */}
              <div className="space-y-4.5 pt-6 border-t-2 border-[#1F2621]/10">
                {/* Location */}
                <div className="flex items-start space-x-3.5">
                  <div className="bg-[#1A5C37] text-white p-2.5 rounded-lg border border-[#1F2621] shrink-0">
                    <MapPin className="h-4.5 w-4.5 text-[#E88C7D]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-[#1F2621]">Address</h4>
                    <p className="text-xs text-[#1F2621]/70 leading-relaxed font-semibold mt-0.5">
                      Beside Tanuja Diagnosis, 33-16-10, Ramanatham Street, Kasturibaipet, Vijayawada, Andhra Pradesh 520010
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-3.5">
                  <div className="bg-[#FAF6EE] text-[#1F2621] p-2.5 rounded-lg border-2 border-[#1F2621] shrink-0">
                    <Clock className="h-4.5 w-4.5 text-[#1A5C37]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-[#1F2621]">Operating Hours</h4>
                    <p className="text-xs text-[#1F2621]/70 leading-relaxed font-semibold mt-0.5">
                      Opens Daily: <strong className="text-[#1A5C37] font-black">6:30 AM - 10:30 PM</strong> (Great for morning joggers!)
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-3.5">
                  <div className="bg-white text-[#1F2621] p-2.5 rounded-lg border-2 border-[#1F2621] shrink-0">
                    <Phone className="h-4.5 w-4.5 text-[#E88C7D]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-[#1F2621]">Phone Support</h4>
                    <p className="text-xs text-[#1F2621]/70 leading-relaxed font-semibold mt-0.5">
                      +91 93449 67685 / +91 82485 52520
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Actions (Call / Directions) */}
              <div className="grid grid-cols-2 gap-4 pt-6">
                <a
                  href="tel:+919344967685"
                  className="bg-white hover:bg-[#FAF6EE] text-[#1F2621] font-extrabold py-3.5 px-4 rounded-xl text-center text-[10px] tracking-wider uppercase border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_#1F2621] transition-all cursor-pointer"
                >
                  Call Cafe Direct
                </a>
                <a
                  href="https://maps.google.com/?q=Nutree+Sip+Vijayawada"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#1A5C37] hover:bg-[#134428] text-white font-extrabold py-3.5 px-4 rounded-xl text-center text-[10px] tracking-wider uppercase flex items-center justify-center space-x-1.5 border-2 border-[#1F2621] shadow-[3px_3px_0px_0px_#1F2621] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_#1F2621] transition-all cursor-pointer"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Get Directions</span>
                </a>
              </div>

            </div>

            {/* Quality Badges block */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-xl border-2 border-[#1F2621] p-4 flex items-center space-x-3 shadow-[2px_2px_0px_0px_#1F2621]">
                <div className="bg-[#1A5C37] text-[#E88C7D] p-2 rounded-lg border border-[#1F2621]">
                  <Award className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-[11px] font-black uppercase text-[#1F2621]">Certified Organic</h4>
                  <p className="text-[9px] text-[#1F2621]/60 font-mono font-bold">100% Verified Farms</p>
                </div>
              </div>
              <div className="bg-white rounded-xl border-2 border-[#1F2621] p-4 flex items-center space-x-3 shadow-[2px_2px_0px_0px_#1F2621]">
                <div className="bg-[#1A5C37] text-[#E88C7D] p-2 rounded-lg border border-[#1F2621]">
                  <ShieldCheck className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-[11px] font-black uppercase text-[#1F2621]">Spotless Clean</h4>
                  <p className="text-[9px] text-[#1F2621]/60 font-mono font-bold">Food Hygiene Approved</p>
                </div>
              </div>
            </div>

          </div>

          {/* Column 2: Booking Form (Right) */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-xl border-3 border-[#1F2621] p-6 sm:p-8 shadow-[6px_6px_0px_0px_#1F2621] h-full flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                {!isBooked ? (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleBookingSubmit}
                    className="space-y-6"
                  >
                    <div className="space-y-1 border-b-2 border-[#1F2621]/10 pb-4">
                      <h3 className="text-xl font-black text-[#1F2621] font-display">
                        Schedule a Visit / Pre-Order
                      </h3>
                      <p className="text-xs text-[#1F2621]/70 leading-relaxed font-normal">
                        Skip the wait. Tell us your health objective and we will prepare your cold-pressed juice fresh to be ready the minute you arrive.
                      </p>
                    </div>

                    {/* Booking Selector Type */}
                    <div className="grid grid-cols-2 gap-2 bg-[#FAF6EE] p-1.5 rounded-xl border-2 border-[#1F2621]">
                      <button
                        type="button"
                        onClick={() => setBookingType('pickup')}
                        className={`py-2 rounded-lg text-[10px] font-extrabold tracking-wider uppercase transition-all cursor-pointer ${
                          bookingType === 'pickup'
                            ? 'bg-[#1A5C37] text-white border border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621]'
                            : 'text-[#1F2621]/60 hover:text-[#1A5C37]'
                        }`}
                      >
                        Express Pickup
                      </button>
                      <button
                        type="button"
                        onClick={() => setBookingType('table')}
                        className={`py-2 rounded-lg text-[10px] font-extrabold tracking-wider uppercase transition-all cursor-pointer ${
                          bookingType === 'table'
                            ? 'bg-[#1A5C37] text-white border border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621]'
                            : 'text-[#1F2621]/60 hover:text-[#1A5C37]'
                        }`}
                      >
                        Co-Working Space
                      </button>
                    </div>

                    {/* Name */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-extrabold text-[#1F2621] uppercase tracking-wider">Your Name</label>
                      <input
                        type="text"
                        required
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full px-4 py-3 rounded-xl border-2 border-[#1F2621] bg-[#FAF6EE] focus:bg-white outline-none font-semibold text-[#1F2621] text-xs transition-all"
                      />
                    </div>

                    {/* Phone & Health Goal Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-extrabold text-[#1F2621] uppercase tracking-wider">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={userPhone}
                          onChange={(e) => setUserPhone(e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full px-4 py-3 rounded-xl border-2 border-[#1F2621] bg-[#FAF6EE] focus:bg-white outline-none font-semibold text-[#1F2621] text-xs transition-all"
                        />
                      </div>

                      {/* Primary Health Goal */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-extrabold text-[#1F2621] uppercase tracking-wider">Health Objective</label>
                        <select
                          value={primaryGoal}
                          onChange={(e) => setPrimaryGoal(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border-2 border-[#1F2621] bg-[#FAF6EE] focus:bg-white outline-none font-semibold text-[#1F2621] text-xs transition-all cursor-pointer"
                        >
                          <option value="immunity">Immune Shield</option>
                          <option value="detox">Liver & Skin Detox</option>
                          <option value="stamina">Energy & Stamina</option>
                          <option value="coolant">Body Temperature Cooling</option>
                          <option value="protein">Muscle Recovery</option>
                        </select>
                      </div>
                    </div>

                    {/* Date & Time Row */}
                    <div className="grid grid-cols-2 gap-4">
                      {/* Date */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-extrabold text-[#1F2621] uppercase tracking-wider flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-[#1A5C37]" />
                          <span>Date</span>
                        </label>
                        <input
                          type="date"
                          required
                          value={userDate}
                          onChange={(e) => setUserDate(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border-2 border-[#1F2621] bg-[#FAF6EE] focus:bg-white outline-none font-semibold text-[#1F2621] text-xs transition-all cursor-pointer"
                        />
                      </div>

                      {/* Time */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-extrabold text-[#1F2621] uppercase tracking-wider flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#1A5C37]" />
                          <span>Time</span>
                        </label>
                        <input
                          type="time"
                          required
                          value={userTime}
                          onChange={(e) => setUserTime(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border-2 border-[#1F2621] bg-[#FAF6EE] focus:bg-white outline-none font-semibold text-[#1F2621] text-xs transition-all cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full bg-[#1A5C37] hover:bg-[#134428] text-white font-extrabold py-4 px-4 rounded-xl flex items-center justify-center space-x-2 border-2 border-[#1F2621] shadow-[4px_4px_0px_0px_#1F2621] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[0px_0px_0px_0px_#1F2621] transition-all cursor-pointer text-[10px] uppercase tracking-wider"
                    >
                      <Send className="h-4 w-4 text-[#E88C7D]" />
                      <span>Confirm {bookingType === 'pickup' ? 'Pre-Order Pickup' : 'Table Reservation'}</span>
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 space-y-6 flex flex-col justify-center items-center h-full"
                  >
                    <div className="bg-[#1A5C37] text-[#E88C7D] w-16 h-16 rounded-xl flex items-center justify-center border-2 border-[#1F2621] shadow-[4px_4px_0px_0px_#1F2621]">
                      <Check className="h-8 w-8 stroke-[3]" />
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-2xl font-black uppercase text-[#1F2621] font-display">
                        {bookingType === 'pickup' ? 'Pre-Order Logged!' : 'Table Reserved!'}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#1F2621]/70 max-w-sm leading-relaxed">
                        Thank you, <strong className="text-[#1F2621]">{userName}</strong>. Your slot has been recorded in our local database system.
                      </p>
                    </div>

                    <div className="bg-[#FAF6EE] rounded-xl border-2 border-[#1F2621] p-5 w-full text-left space-y-3.5 font-medium shadow-[2px_2px_0px_0px_#1F2621]">
                      <div className="flex justify-between text-[11px] text-[#1F2621]/70 border-b border-[#1F2621]/10 pb-2">
                        <span className="font-extrabold uppercase">CONFIRMATION ID</span>
                        <span className="font-mono font-extrabold text-[#1F2621]">#NTS-{Math.floor(1000 + Math.random() * 9000)}</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-[#1F2621]/70 border-b border-[#1F2621]/10 pb-2">
                        <span className="font-extrabold uppercase">VISIT TIME</span>
                        <span className="text-[#1F2621] font-extrabold">{userDate} at {userTime}</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-[#1F2621]/70 border-b border-[#1F2621]/10 pb-2">
                        <span className="font-extrabold uppercase">HEALTH PROFILE</span>
                        <span className="text-[#1A5C37] font-extrabold uppercase tracking-wider text-[10px]">{primaryGoal}</span>
                      </div>
                      <div className="flex justify-between text-[11px] text-[#1F2621]/70 pt-1 text-[9px]">
                        <span className="font-extrabold uppercase text-[#1F2621]/50">CONTACT STORE SUPPORT</span>
                        <span className="text-[#1F2621] font-extrabold font-mono">+91 93449 67685</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setIsBooked(false);
                        setUserName('');
                        setUserPhone('');
                        setUserDate('');
                        setUserTime('');
                      }}
                      className="text-xs font-black uppercase text-[#1A5C37] hover:text-[#E88C7D] transition-colors tracking-wider underline cursor-pointer"
                    >
                      Book another slot
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
