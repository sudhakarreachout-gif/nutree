import React, { useState, useMemo } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, Ticket, Sparkles, Check, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [coupon, setCoupon] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percent: number; value: number } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  // Totals calculations
  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }, [cartItems]);

  const discountAmount = useMemo(() => {
    if (!appliedDiscount) return 0;
    if (appliedDiscount.percent > 0) {
      return Math.round(subtotal * (appliedDiscount.percent / 100));
    }
    return appliedDiscount.value;
  }, [subtotal, appliedDiscount]);

  const total = useMemo(() => {
    return Math.max(0, subtotal - discountAmount);
  }, [subtotal, discountAmount]);

  // Handle Coupon
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');

    const formattedCode = coupon.trim().toUpperCase();
    if (formattedCode === 'NUTREEGOLD') {
      setAppliedDiscount({ code: 'NUTREEGOLD', percent: 15, value: 0 });
    } else if (formattedCode === 'FRESHSIP') {
      setAppliedDiscount({ code: 'FRESHSIP', percent: 0, value: 50 });
    } else {
      setCouponError('Invalid coupon code. Try NUTREEGOLD or FRESHSIP');
    }
    setCoupon('');
  };

  // Complete checkout
  const handlePlaceOrder = () => {
    if (cartItems.length === 0) return;
    setCheckoutComplete(true);
  };

  // Handle final receipt close
  const handleFinishCheckout = () => {
    setCheckoutComplete(false);
    setAppliedDiscount(null);
    onClearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 overflow-hidden">
          
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              if (!checkoutComplete) onClose();
            }}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Drawer container panel */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
            >
              
              {/* HEADER ROW */}
              <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="bg-emerald-50 text-emerald-600 p-2 rounded-xl">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900">Your Wellness Bag</h3>
                    <p className="text-[10px] text-gray-400 font-mono font-bold tracking-wider">
                      {cartItems.length} DISTINCT SIPS
                    </p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-5.5 w-5.5" />
                </button>
              </div>

              {/* DYNAMIC MIDDLE CONTENT PANEL (Wait/Checkout) */}
              <div className="flex-1 overflow-y-auto px-6 py-4">
                <AnimatePresence mode="wait">
                  
                  {/* CASE 1: CHECKOUT COMPLETE (STUNNING PHYSICAL RECEIPT MOCKUP) */}
                  {checkoutComplete ? (
                    <motion.div
                      key="receipt"
                      initial={{ opacity: 0, scale: 0.95, y: 15 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className="space-y-6 py-4 text-center flex flex-col items-center"
                    >
                      {/* Confetti simulation top banner */}
                      <div className="bg-emerald-50 text-emerald-600 w-16 h-16 rounded-full flex items-center justify-center animate-bounce shadow-lg shadow-emerald-100">
                        <CheckCircle className="h-8 w-8 stroke-[2.5]" />
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-xl font-black text-gray-900">Order Dispatched Fresh!</h4>
                        <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
                          Your cold-pressed order has been successfully logged! Our organic kitchen in Vijayawada is already extracting your sips.
                        </p>
                      </div>

                      {/* Pure CSS/HTML Receipt representation */}
                      <div className="w-full bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-5 text-left space-y-4 shadow-sm font-medium text-gray-800 text-xs relative">
                        {/* Side decorative punch notches */}
                        <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 bg-white rounded-full border-r border-slate-200" />
                        <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-white rounded-full border-l border-slate-200" />

                        <div className="text-center pb-3 border-b border-dashed border-slate-200 space-y-1">
                          <span className="font-mono text-[10px] text-gray-400 tracking-widest uppercase block">
                            NuTree Sip Vijayawada
                          </span>
                          <span className="font-mono text-xs font-black text-gray-900 uppercase">
                            OFFICIAL TAX RECEIPT
                          </span>
                        </div>

                        {/* Order breakdown */}
                        <div className="space-y-2 pb-3 border-b border-dashed border-slate-200">
                          {cartItems.map((item) => (
                            <div key={item.id} className="flex justify-between items-start text-[11px]">
                              <span className="text-gray-600">
                                {item.quantity}x {item.name}
                              </span>
                              <span className="font-mono font-bold text-gray-800 shrink-0">
                                ₹{item.price * item.quantity}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Pricing sub-breakdown */}
                        <div className="space-y-1.5 text-[11px]">
                          <div className="flex justify-between text-gray-500">
                            <span>SUBTOTAL</span>
                            <span className="font-mono">₹{subtotal}</span>
                          </div>
                          {appliedDiscount && (
                            <div className="flex justify-between text-emerald-600 font-bold">
                              <span>COUPON SAVED ({appliedDiscount.code})</span>
                              <span className="font-mono">-₹{discountAmount}</span>
                            </div>
                          )}
                          <div className="flex justify-between text-gray-500">
                            <span>ESTIMATED TAX (GST 5%)</span>
                            <span className="font-mono">INCLUDED</span>
                          </div>
                        </div>

                        {/* Grand Total */}
                        <div className="flex justify-between border-t border-dashed border-slate-200 pt-3 text-sm font-black text-gray-900 font-mono">
                          <span>TOTAL CHARGED</span>
                          <span className="text-emerald-700 text-base">₹{total}</span>
                        </div>

                        {/* Info details footer */}
                        <div className="text-[10px] text-gray-400 font-mono font-bold text-center space-y-1 pt-2 border-t border-slate-200/50">
                          <span>RECEIPT #NTS-{Math.floor(100000 + Math.random() * 900000)}</span>
                          <span className="block">ESTIMATED PICKUP: 15 MINS</span>
                        </div>
                      </div>

                      <button
                        onClick={handleFinishCheckout}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs tracking-wider uppercase transition-colors"
                      >
                        Finish & Clear Bag
                      </button>

                    </motion.div>
                  ) : cartItems.length === 0 ? (
                    
                    // CASE 2: EMPTY BAG
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="h-full flex flex-col items-center justify-center py-20 text-center space-y-4"
                    >
                      <div className="bg-emerald-50 text-emerald-600 w-16 h-16 rounded-full flex items-center justify-center shadow-xs">
                        <ShoppingBag className="h-7 w-7 text-emerald-500" />
                      </div>
                      <h4 className="text-base font-bold text-gray-700">Your wellness bag is empty</h4>
                      <p className="text-xs text-gray-400 max-w-[200px]">
                        Add items from our catalog or enter the Smoothie Lab to blend your personalized sips.
                      </p>
                      <button
                        onClick={onClose}
                        className="text-xs font-bold text-emerald-600 hover:underline"
                      >
                        Go find some juices
                      </button>
                    </motion.div>
                  ) : (
                    
                    // CASE 3: CART ITEMS LIST
                    <motion.div key="list" className="space-y-6">
                      
                      {/* Products loop */}
                      <div className="divide-y divide-gray-100 space-y-4">
                        {cartItems.map((item) => (
                          <div key={item.id} className="pt-4 flex items-start space-x-3.5 group">
                            
                            {/* Color bar representation */}
                            <div 
                              className="w-3.5 h-14 rounded-full shrink-0 border border-black/5"
                              style={{ backgroundColor: item.color || '#10b981' }}
                            />

                            {/* Info */}
                            <div className="flex-1 space-y-1">
                              <h4 className="font-bold text-sm text-gray-900 leading-tight">
                                {item.name}
                              </h4>
                              <p className="text-[10px] text-gray-400 font-medium line-clamp-2">
                                {item.description}
                              </p>
                              {item.selectedIngredients && (
                                <div className="flex flex-wrap gap-1 pt-1.5">
                                  {item.selectedIngredients.map((ing) => (
                                    <span key={ing} className="bg-emerald-50 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded-sm">
                                      {ing}
                                    </span>
                                  ))}
                                </div>
                              )}

                              {/* Price calculations details */}
                              <div className="flex items-center justify-between pt-2">
                                <span className="font-mono text-xs font-black text-gray-800">
                                  ₹{item.price} <span className="text-[10px] text-gray-400 font-normal">ea.</span>
                                </span>

                                {/* Incrementor / Decrementor controls */}
                                <div className="flex items-center space-x-2 bg-gray-50 border border-gray-100 rounded-lg px-2 py-0.5">
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, -1)}
                                    className="p-1 text-gray-400 hover:text-emerald-600"
                                  >
                                    <Minus className="h-3 w-3 stroke-[2.5]" />
                                  </button>
                                  <span className="font-mono font-bold text-xs text-gray-800 px-1">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, 1)}
                                    className="p-1 text-gray-400 hover:text-emerald-600"
                                  >
                                    <Plus className="h-3 w-3 stroke-[2.5]" />
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* Trash action */}
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="p-1 text-gray-300 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <Trash2 className="h-4.5 w-4.5" />
                            </button>

                          </div>
                        ))}
                      </div>

                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

              {/* FOOTER TOTALS & CHECKOUT PANEL (Wait state only) */}
              {!checkoutComplete && cartItems.length > 0 && (
                <div className="px-6 py-6 border-t border-gray-100 bg-gray-50/60 space-y-6">
                  
                  {/* Coupon application form */}
                  <form onSubmit={handleApplyCoupon} className="space-y-2">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Coupon (e.g. NUTREEGOLD, FRESHSIP)"
                          value={coupon}
                          onChange={(e) => setCoupon(e.target.value)}
                          className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-emerald-500 outline-hidden font-semibold text-gray-800 text-xs transition-all"
                        />
                      </div>
                      <button
                        type="submit"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs uppercase"
                      >
                        Apply
                      </button>
                    </div>

                    {couponError && (
                      <p className="text-[10px] font-semibold text-rose-600 pl-1">{couponError}</p>
                    )}

                    {appliedDiscount && (
                      <div className="bg-emerald-100/50 border border-emerald-200 text-emerald-800 rounded-lg p-2 flex items-center justify-between text-[10px] font-bold">
                        <span className="flex items-center gap-1">
                          <Sparkles className="h-3.5 w-3.5 text-emerald-600 fill-emerald-600" />
                          <span>SAVED WITH CODE: {appliedDiscount.code}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setAppliedDiscount(null)}
                          className="text-gray-400 hover:text-emerald-700 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </form>

                  {/* Pricing Breakdown lists */}
                  <div className="space-y-2 border-b border-gray-100 pb-4 text-xs font-semibold text-gray-500">
                    <div className="flex justify-between">
                      <span>Bag Subtotal</span>
                      <span className="font-mono text-gray-800">₹{subtotal}</span>
                    </div>
                    {appliedDiscount && (
                      <div className="flex justify-between text-emerald-600">
                        <span>Coupon Discount Applied</span>
                        <span className="font-mono">-₹{discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[10px] text-gray-400">
                      <span>Taxes & GST (5%)</span>
                      <span>Included</span>
                    </div>
                  </div>

                  {/* Grand total & checkout trigger */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-end font-bold">
                      <span className="text-xs text-gray-400 uppercase tracking-wider font-mono">
                        Final Net Total
                      </span>
                      <span className="text-3xl font-black text-gray-900 font-mono">
                        ₹{total}
                      </span>
                    </div>

                    <button
                      onClick={handlePlaceOrder}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-4 rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-emerald-100 hover:shadow-xl transition-all"
                    >
                      <Check className="h-5 w-5 stroke-[2.5]" />
                      <span>Place Organic Order Now</span>
                    </button>
                  </div>

                </div>
              )}

            </motion.div>
          </div>

        </div>
      )}
    </AnimatePresence>
  );
}
