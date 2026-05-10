import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Minus, Plus, X, MessageCircle, Trash2, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart  } = useCart();
  const navigate = useNavigate();
  const [checkoutMethod, setCheckoutMethod] = useState('whatsapp');
  const [formData, setFormData] = useState({ name: '', address: '', note: '' });

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const WHATSAPP_NUMBER = "2348159748050";

  const handleMinus = (id, currentQty) => {
    if (currentQty > 1) updateQuantity(id, -1);
    else removeFromCart(id);
  };

  const handleWhatsAppSubmit = () => {
    if (cartItems.length === 0) return;

    let message = `*New Order Request*%0A%0A`;

    if (checkoutMethod === 'form') {
      message += `*Customer Details:*%0AName: ${formData.name}%0AAddress: ${formData.address}%0ANote: ${formData.note}%0A%0A`;
    }

    message += `*Items:*%0A`;

    cartItems.forEach(item => {
      message += `- ${item.name} (x${item.quantity}): ₦${(item.price * item.quantity).toLocaleString()}%0A`;
    });

    message += `%0A*Subtotal:* ₦${subtotal.toLocaleString()}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      '_blank'
    );

    // clear everything
    clearCart();

    // clear form
    setFormData({
      name: '',
      address: '',
      note: ''
    });

    // close cart page
    navigate('/shop');
  };

  return (
    <div className="relative min-h-screen bg-[#FAF3F3] font-sans flex justify-end overflow-hidden">
      <div className="hidden lg:block flex-1" onClick={() => navigate(-1)} />

      <div className="w-full max-w-90 bg-[#FAF3F3] h-screen shadow-xl flex flex-col border-l border-gray-100">
        {/* Header */}
        <div className="flex justify-between items-center p-4">
          <div>
            <h1 className="text-xl font-serif font-bold text-[#4A040E]">Your Bag</h1>
            <p className="text-[9px] tracking-widest text-gray-400 font-bold uppercase">{cartItems.length} {cartItems.length === 1 ? 'Item' : 'Items'}</p>
          </div>
          <button onClick={() => navigate(-1)} className="text-gray-400"><X size={18} /></button>
        </div>

        <hr className="border-gray-200/60 mx-4" />

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto px-4 py-2">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="w-16 h-16 bg-[#F9E6E6] rounded-full flex items-center justify-center mb-4">
                <ShoppingBag size={24} className="text-[#4A040E]" />
              </div>
              <h2 className="font-serif text-xl text-[#1a1a1a] font-bold">Your bag is empty</h2>
              <p className="text-xs text-gray-500 mt-1 mb-3">Add a few favourites to begin.</p>
              <button 
                onClick={() => navigate('/shop')} 
                className="bg-[#41040D] text-white px-8 py-3 rounded-full text-sm font-bold shadow-lg hover:bg-[#2d0208] transition-all active:scale-95"
              >
                Browse the collection
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-2.5 shadow-sm border border-[#F9E6E6] flex gap-3">
                  <div className="w-14 h-14 bg-[#F9E6E6] rounded-lg overflow-hidden shrink-0">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif font-bold text-[#4A040E] text-[11px] leading-tight">{item.name}</h3>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-300"><Trash2 size={14} /></button>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 bg-[#FAF3F3] rounded-full px-2 py-0.5">
                        <button onClick={() => handleMinus(item.id, item.quantity)}><Minus size={10} /></button>
                        <span className="text-[10px] font-bold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)}><Plus size={10} /></button>
                      </div>
                      <span className="font-bold text-[#4A040E] text-[11px]">₦{item.price.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Checkout Section - Only visible if items exist */}
        {cartItems.length > 0 && (
          <div className="p-4 bg-[#FAF3F3] border-t border-gray-100 space-y-3">
            {checkoutMethod === 'form' ? (
              <div className="space-y-2 animate-in slide-in-from-bottom-2 duration-300">
                <div className="flex bg-[#F2D7D7] rounded-full p-1 shadow-inner">
                  <button onClick={() => setCheckoutMethod('whatsapp')} className="flex-1 py-1.5 text-gray-500 text-[9px] font-bold uppercase tracking-widest">WhatsApp</button>
                  <button className="flex-1 py-1.5 bg-white rounded-full text-[#4A040E] text-[9px] font-bold uppercase tracking-widest shadow-sm">Form Order</button>
                </div>
                <div className="space-y-1.5">
                  <input type="text" placeholder="Full name" className="w-full bg-white/50 border border-[#F9E6E6] rounded-xl px-3 py-2 text-[11px] outline-none" onChange={(e) => setFormData({...formData, name: e.target.value})} />
                  <input type="text" placeholder="Delivery address" className="w-full bg-white/50 border border-[#F9E6E6] rounded-xl px-3 py-2 text-[11px] outline-none" onChange={(e) => setFormData({...formData, address: e.target.value})} />
                  <textarea placeholder="Note (optional)" className="w-full bg-white/50 border border-[#F9E6E6] rounded-xl px-3 py-2 text-[11px] h-14 resize-none outline-none" onChange={(e) => setFormData({...formData, note: e.target.value})} />
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center px-1">
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Subtotal</span>
                  <span className="text-xl font-serif font-bold text-[#4A040E]">₦{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex bg-[#F2D7D7] rounded-full p-1 shadow-inner">
                  <button className="flex-1 py-1.5 bg-white rounded-full text-[#4A040E] text-[9px] font-bold uppercase tracking-widest shadow-sm">WhatsApp</button>
                  <button onClick={() => setCheckoutMethod('form')} className="flex-1 py-1.5 text-gray-500 text-[9px] font-bold uppercase tracking-widest">Form Order</button>
                </div>
              </>
            )}

            <button 
              onClick={handleWhatsAppSubmit}
              className="w-full bg-[#25D366] text-white py-3 rounded-full flex items-center justify-center gap-2 text-xs font-bold shadow-md active:scale-95 transition-all"
            >
              <MessageCircle size={16} fill="currentColor" />
              {checkoutMethod === 'form' ? 'Submit Order' : 'Order via WhatsApp'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;