import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag, Plus, Minus, Check, Gift, ShieldAlert, ArrowRight } from 'lucide-react';

interface CartSidebarProps {
  cart: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onCheckoutSuccess?: (orderData: {
    customer: { name: string; phone: string; email: string; address: string };
    items: CartItem[];
    total: number;
    shippingFee: number;
    paymentStatus: 'pending' | 'paid' | 'failed';
    orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  }) => void;
}

export default function CartSidebar({ cart, onClose, onUpdateQuantity, onRemoveItem, onClearCart, onCheckoutSuccess }: CartSidebarProps) {
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  
  // Checkout form details
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'momo'>('cod');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discount = discountApplied ? subtotal * 0.1 : 0;
  const finalTotal = subtotal - discount;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'IMMORTAL10') {
      setDiscountApplied(true);
      setDiscountAmount(10);
    } else {
      alert('Invalid promo code. Try "IMMORTAL10" for 10% off!');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      if (onCheckoutSuccess) {
        onCheckoutSuccess({
          customer: {
            name: fullName,
            phone: phone,
            email: `${fullName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
            address: address,
          },
          items: cart,
          total: finalTotal,
          shippingFee: 0,
          paymentStatus: paymentMethod === 'momo' ? 'paid' : 'pending',
          orderStatus: 'pending',
        });
      }
      setCheckoutStep('success');
    }, 1500);
  };

  const formattedValue = (val: number) => {
    return new Intl.NumberFormat('en-GH', {
      style: 'currency',
      currency: 'GHS',
      minimumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs transition-opacity duration-300">
      {/* Click outside to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Cart Drawer */}
      <div 
        id="cart-drawer"
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl relative transition-transform duration-300 transform translate-x-0"
      >
        {/* Drawer Header */}
        <div className="p-6 bg-charcoal text-white flex items-center justify-between border-b border-gray-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-blue-500" />
            <h3 className="text-lg font-display font-bold">Your Shopping Cart</h3>
            <span className="bg-blue-600 text-[11px] font-bold px-2 py-0.5 rounded-full">
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>
          <button 
            id="close-cart-btn"
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Stages */}
        <div className="flex-1 overflow-y-auto p-6">
          {checkoutStep === 'success' ? (
            <div className="text-center py-12 space-y-6 flex flex-col items-center justify-center h-full">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                <Check className="w-10 h-10 stroke-[3]" />
              </div>
              <h4 className="text-2xl font-display font-bold text-gray-900">Order Placed Successfully!</h4>
              <p className="text-sm text-gray-600">
                Congratulations <strong className="text-gray-800">{fullName}</strong>! We’ve logged your purchase. Our sales desk will call or WhatsApp you at <strong className="text-blue-600">{phone}</strong> within 15 minutes to arrange same-day delivery in Accra.
              </p>
              
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 w-full text-left text-xs space-y-1.5">
                <div className="flex justify-between text-gray-400">
                  <span>Customer:</span>
                  <span className="font-semibold text-gray-800">{fullName}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping Address:</span>
                  <span className="font-semibold text-gray-800 truncate max-w-[200px]">{address}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Total Paid:</span>
                  <span className="font-bold text-blue-600">{formattedValue(finalTotal)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Payment Method:</span>
                  <span className="font-semibold text-gray-800 capitalize">
                    {paymentMethod === 'cod' ? 'Cash on Delivery (Accra)' : 'Mobile Money (MTN/Vodafone)'}
                  </span>
                </div>
              </div>

              <div className="w-full pt-4">
                <button
                  onClick={() => {
                    onClearCart();
                    onClose();
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : checkoutStep === 'checkout' ? (
            /* CHECKOUT SHIPPING & PAYMENT FORM */
            <form onSubmit={handleCheckoutSubmit} className="space-y-5">
              <div>
                <h4 className="text-lg font-display font-bold text-gray-900 mb-1">Accra Delivery Details</h4>
                <p className="text-xs text-gray-400">We offer instant dispatch delivery within Accra districts.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="E.g. Michael Kojo Annan"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-xs bg-gray-50 focus:outline-none focus:border-blue-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">WhatsApp / Active Mobile No.</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+233 54 795 6875"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-xs bg-gray-50 focus:outline-none focus:border-blue-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Delivery Address / Landmark (Accra)</label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="E.g. Spintex Road, opposite Shell signpost, Accra"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-xs bg-gray-50 focus:outline-none focus:border-blue-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Payment Option</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-3 border rounded-xl text-xs font-semibold text-center transition-all flex flex-col items-center gap-1 ${
                        paymentMethod === 'cod'
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-gray-100 text-gray-600 hover:border-gray-200'
                      }`}
                    >
                      <span className="text-lg">💵</span>
                      <span>Cash On Delivery</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('momo')}
                      className={`p-3 border rounded-xl text-xs font-semibold text-center transition-all flex flex-col items-center gap-1 ${
                        paymentMethod === 'momo'
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-gray-100 text-gray-600 hover:border-gray-200'
                      }`}
                    >
                      <span className="text-lg">📱</span>
                      <span>Mobile Money</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Invoice Summary */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-2 mt-4 text-xs">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formattedValue(subtotal)}</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>10% Promo Code discount:</span>
                    <span>-{formattedValue(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-gray-200 pt-2 font-bold text-gray-900 text-sm">
                  <span>Grand Total:</span>
                  <span className="text-blue-600">{formattedValue(finalTotal)}</span>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="px-4 py-3.5 border border-gray-200 hover:border-gray-300 rounded-xl text-xs font-bold text-gray-600 hover:text-black transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-50 transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="w-4.5 h-4.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Confirm & Buy Now <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : cart.length === 0 ? (
            /* EMPTY CART */
            <div className="text-center py-20 space-y-4 flex flex-col items-center justify-center h-full">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-base font-bold text-gray-800">Your shopping cart is empty</h4>
                <p className="text-xs text-gray-400 mt-1 max-w-[240px] mx-auto">
                  Browse our high-end smartphones, premium laptops, and accessories to find something special!
                </p>
              </div>
              <button 
                onClick={onClose}
                className="mt-2 text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-4 py-2 rounded-xl"
              >
                Start Browsing
              </button>
            </div>
          ) : (
            /* LIST OF ITEMS */
            <div className="space-y-6">
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex gap-3 pb-4 border-b border-gray-100 items-start">
                    <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-xl p-2 shrink-0 flex items-center justify-center">
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h5 className="text-xs font-bold text-gray-900 truncate">{item.product.name}</h5>
                      <span className="text-[10px] text-gray-400 block mt-0.5">
                        {item.selectedStorage || item.selectedColor ? (
                          <>
                            {item.selectedStorage && `${item.selectedStorage}`}
                            {item.selectedStorage && item.selectedColor && ' • '}
                            {item.selectedColor && `${item.selectedColor}`}
                          </>
                        ) : 'Certified Genuine'}
                      </span>
                      
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-extrabold text-blue-600">
                          {formattedValue(item.product.price)}
                        </span>
                        
                        {/* Adjust Quantity */}
                        <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50 p-0.5">
                          <button 
                            onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                            className="p-1 hover:bg-white rounded text-gray-500 hover:text-black"
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-gray-800">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 hover:bg-white rounded text-gray-500 hover:text-black"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => onRemoveItem(item.product.id)}
                      className="p-1 text-gray-400 hover:text-red-500 rounded transition-colors self-start"
                      title="Remove product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="border-t border-b border-gray-100 py-4 space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter Promo Code (Try IMMORTAL10)"
                    className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-xs bg-gray-50 uppercase focus:outline-none focus:border-blue-600"
                  />
                  <button 
                    type="submit"
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-4 rounded-xl transition-colors shrink-0"
                  >
                    Apply
                  </button>
                </div>
                {discountApplied ? (
                  <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                    <Gift className="w-3.5 h-3.5" /> Promo Code IMMORTAL10 applied! 10% discount subtracted.
                  </p>
                ) : (
                  <p className="text-[10px] text-gray-400">
                    💡 Use code <strong className="text-blue-600">IMMORTAL10</strong> to instantly claim 10% off items!
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer Summary (only if in checkoutStage 'cart') */}
        {checkoutStep === 'cart' && cart.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50 space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal:</span>
                <span className="font-semibold text-gray-800">{formattedValue(subtotal)}</span>
              </div>
              {discountApplied && (
                <div className="flex justify-between text-emerald-600">
                  <span>10% Discount:</span>
                  <span>-{formattedValue(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-500">
                <span>Delivery in Accra:</span>
                <span className="text-emerald-600 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-base font-bold text-gray-900 border-t border-gray-200 pt-2">
                <span>Grand Total:</span>
                <span className="text-blue-600 font-display font-extrabold">{formattedValue(finalTotal)}</span>
              </div>
            </div>

            <button
              onClick={() => setCheckoutStep('checkout')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl text-xs transition-all shadow-lg hover:shadow-blue-200 flex items-center justify-center gap-1.5 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Checkout Now <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-center text-gray-400 flex items-center justify-center gap-1">
              🔒 SSL Secured • Cash or MoMo on Delivery
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
