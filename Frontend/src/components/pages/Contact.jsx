import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    guests: "2",
    date: "",
    time: "",
    notes: "",
    paymentOption: "payAtRestaurant", // "payAtRestaurant" or "payAdvance"
    cardNumber: "",
    cardExpiry: "",
    cardCvc: ""
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [txnId, setTxnId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate payment transaction network latency
    setTimeout(() => {
      setIsSubmitting(false);
      setTxnId(`TXN-UT-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmitted(true);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="w-full min-h-screen bg-brandBg flex items-center pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Glassmorphic Reservation Form (Approx 7 cols) */}
        <div className="lg:col-span-7 z-10 opacity-0 animate-fade-in-up [animation-fill-mode:forwards] [animation-delay:200ms]">
          <div className="p-8 sm:p-10 bg-brandSurface/80 border border-white/5 rounded-3xl backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            
            {!submitted ? (
              <form onSubmit={handleSubmit} className="text-left">
                <span className="text-brandHighlight font-dmsans font-semibold text-xs sm:text-sm uppercase tracking-[0.25em] mb-2 block">
                  Exclusive Seating
                </span>
                <h2 className="font-playfair font-black text-3xl sm:text-4xl text-brandTextPrimary mb-6 leading-none">
                  Make a Reservation
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  {/* Name */}
                  <div className="flex flex-col">
                    <label className="font-dmsans text-[11px] text-brandTextSecondary uppercase tracking-wider mb-2 font-medium">
                      Full Name
                    </label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Preetam Gowda"
                      className="px-4 py-3 bg-brandBg/60 border border-white/10 rounded-xl focus:border-brandHighlight/50 focus:outline-none text-brandTextPrimary font-dmsans text-sm transition-all duration-300"
                    />
                  </div>
                  
                  {/* Email */}
                  <div className="flex flex-col">
                    <label className="font-dmsans text-[11px] text-brandTextSecondary uppercase tracking-wider mb-2 font-medium">
                      Email Address
                    </label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="preetam@example.com"
                      className="px-4 py-3 bg-brandBg/60 border border-white/10 rounded-xl focus:border-brandHighlight/50 focus:outline-none text-brandTextPrimary font-dmsans text-sm transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
                  {/* Number of Guests */}
                  <div className="flex flex-col">
                    <label className="font-dmsans text-[11px] text-brandTextSecondary uppercase tracking-wider mb-2 font-medium">
                      Number of Guests
                    </label>
                    <select 
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="px-4 py-3 bg-brandBg/60 border border-white/10 rounded-xl focus:border-brandHighlight/50 focus:outline-none text-brandTextPrimary font-dmsans text-sm transition-all duration-300"
                    >
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="4">4 People</option>
                      <option value="6">6 People</option>
                      <option value="8">8+ People</option>
                    </select>
                  </div>
                  
                  {/* Date */}
                  <div className="flex flex-col">
                    <label className="font-dmsans text-[11px] text-brandTextSecondary uppercase tracking-wider mb-2 font-medium">
                      Select Date
                    </label>
                    <input 
                      type="date" 
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="px-4 py-3 bg-brandBg/60 border border-white/10 rounded-xl focus:border-brandHighlight/50 focus:outline-none text-brandTextPrimary font-dmsans text-sm transition-all duration-300"
                    />
                  </div>
                  
                  {/* Time */}
                  <div className="flex flex-col">
                    <label className="font-dmsans text-[11px] text-brandTextSecondary uppercase tracking-wider mb-2 font-medium">
                      Select Time
                    </label>
                    <input 
                      type="time" 
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="px-4 py-3 bg-brandBg/60 border border-white/10 rounded-xl focus:border-brandHighlight/50 focus:outline-none text-brandTextPrimary font-dmsans text-sm transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Special Notes */}
                <div className="flex flex-col mb-6">
                  <label className="font-dmsans text-[11px] text-brandTextSecondary uppercase tracking-wider mb-2 font-medium">
                    Special Requests / Dietary Restrictions
                  </label>
                  <textarea 
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="2"
                    placeholder="E.g., Window table, celebrate birthday, allergen warnings..."
                    className="px-4 py-3 bg-brandBg/60 border border-white/10 rounded-xl focus:border-brandHighlight/50 focus:outline-none text-brandTextPrimary font-dmsans text-sm transition-all duration-300 resize-none"
                  />
                </div>

                {/* Advance Reservation Payment Option */}
                <div className="flex flex-col mb-6">
                  <label className="font-dmsans text-[11px] text-brandTextSecondary uppercase tracking-wider mb-3 font-medium">
                    Select Reservation Payment Option
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Pay at Dine In */}
                    <label className={`flex flex-col p-4 rounded-xl border cursor-pointer transition duration-300 relative bg-brandBg/40 ${
                      formData.paymentOption === "payAtRestaurant"
                        ? "border-brandHighlight/60 shadow-md shadow-brandHighlight/5"
                        : "border-white/10 hover:border-white/20"
                    }`}>
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="paymentOption"
                          value="payAtRestaurant"
                          checked={formData.paymentOption === "payAtRestaurant"}
                          onChange={handleChange}
                          className="accent-brandHighlight h-4 w-4"
                        />
                        <span className="font-dmsans font-bold text-sm text-brandTextPrimary">Pay at Dine-in</span>
                      </div>
                      <span className="font-dmsans text-xs text-brandTextSecondary mt-2 leading-relaxed pl-7">
                        Secure reservation with no deposit. Pay full balance at the restaurant.
                      </span>
                    </label>

                    {/* Pay Advance Deposit */}
                    <label className={`flex flex-col p-4 rounded-xl border cursor-pointer transition duration-300 relative bg-brandBg/40 ${
                      formData.paymentOption === "payAdvance"
                        ? "border-brandHighlight/60 shadow-md shadow-brandHighlight/5"
                        : "border-white/10 hover:border-white/20"
                    }`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="paymentOption"
                            value="payAdvance"
                            checked={formData.paymentOption === "payAdvance"}
                            onChange={handleChange}
                            className="accent-brandHighlight h-4 w-4"
                          />
                          <span className="font-dmsans font-bold text-sm text-brandTextPrimary">Pay Advance Deposit</span>
                        </div>
                        <span className="font-playfair font-bold text-xs text-brandAmber bg-brandAmber/5 border border-brandAmber/10 px-2 py-0.5 rounded-md">
                          $20.00
                        </span>
                      </div>
                      <span className="font-dmsans text-xs text-brandTextSecondary mt-2 leading-relaxed pl-7">
                        Pay $20 deposit online now to secure priority seating. Applied to final bill.
                      </span>
                    </label>
                  </div>
                </div>

                {/* Secure Card Input Fields */}
                {formData.paymentOption === "payAdvance" && (
                  <div className="p-5 bg-brandBg/60 border border-brandHighlight/25 rounded-2xl mb-8 animate-fade-in-up [animation-fill-mode:forwards]">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-brandHighlight text-sm">💳</span>
                      <h4 className="font-dmsans font-bold text-xs uppercase tracking-wider text-brandTextPrimary">Secure Checkout (Simulated)</h4>
                    </div>

                    <div className="flex flex-col mb-4">
                      <label className="font-dmsans text-[10px] text-brandTextSecondary uppercase tracking-wider mb-2">Card Number</label>
                      <input
                        type="text"
                        name="cardNumber"
                        required={formData.paymentOption === "payAdvance"}
                        value={formData.cardNumber}
                        onChange={handleChange}
                        placeholder="4111 2222 3333 4444"
                        className="px-4 py-2.5 bg-brandBg border border-white/10 rounded-lg focus:border-brandHighlight/40 focus:outline-none text-brandTextPrimary font-dmsans text-xs transition duration-300"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col">
                        <label className="font-dmsans text-[10px] text-brandTextSecondary uppercase tracking-wider mb-2">Expiry Date</label>
                        <input
                          type="text"
                          name="cardExpiry"
                          required={formData.paymentOption === "payAdvance"}
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          placeholder="MM/YY"
                          className="px-4 py-2.5 bg-brandBg border border-white/10 rounded-lg focus:border-brandHighlight/40 focus:outline-none text-brandTextPrimary font-dmsans text-xs transition duration-300"
                        />
                      </div>
                      <div className="flex flex-col">
                        <label className="font-dmsans text-[10px] text-brandTextSecondary uppercase tracking-wider mb-2">CVC</label>
                        <input
                          type="password"
                          name="cardCvc"
                          maxLength="3"
                          required={formData.paymentOption === "payAdvance"}
                          value={formData.cardCvc}
                          onChange={handleChange}
                          placeholder="123"
                          className="px-4 py-2.5 bg-brandBg border border-white/10 rounded-lg focus:border-brandHighlight/40 focus:outline-none text-brandTextPrimary font-dmsans text-xs transition duration-300"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-brandAccent hover:bg-brandHighlight disabled:bg-brandAccent/60 text-white font-dmsans font-bold text-sm uppercase tracking-widest rounded-xl shadow-lg shadow-brandAccent/20 hover:shadow-brandHighlight/30 transform hover:scale-[1.01] transition-all duration-300 ease-out flex justify-center items-center"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      {formData.paymentOption === "payAdvance" ? "Securing Payment..." : "Confirming Details..."}
                    </span>
                  ) : (
                    formData.paymentOption === "payAdvance" ? "Pay Deposit & Confirm Table" : "Confirm Reservation Table"
                  )}
                </button>
              </form>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-brandHighlight/10 border border-brandHighlight/35 rounded-full flex items-center justify-center mx-auto mb-6 text-brandHighlight text-3xl">
                  ✓
                </div>
                <h3 className="font-playfair font-black text-3xl text-brandTextPrimary mb-3">
                  Reservation Confirmed!
                </h3>
                <p className="font-dmsans text-brandTextSecondary text-[1.02rem] leading-relaxed max-w-md mx-auto mb-8">
                  Thank you, <strong className="text-brandTextPrimary">{formData.name}</strong>. Your exclusive table for <strong className="text-brandTextPrimary">{formData.guests} guests</strong> has been reserved for <strong className="text-brandTextPrimary">{formData.date}</strong> at <strong className="text-brandTextPrimary">{formData.time}</strong>.
                </p>
                
                <div className="p-5 bg-brandBg/60 border border-white/5 rounded-2xl max-w-sm mx-auto text-left space-y-2 mb-8 text-xs font-dmsans">
                  <div className="flex justify-between"><span className="text-brandTextSecondary">Reservation ID:</span> <span className="font-bold text-brandHighlight">#UT-{Math.floor(1000 + Math.random() * 9000)}</span></div>
                  <div className="flex justify-between"><span className="text-brandTextSecondary">Guests:</span> <span className="font-bold text-brandTextPrimary">{formData.guests} Persons</span></div>
                  <div className="flex justify-between"><span className="text-brandTextSecondary">Date & Time:</span> <span className="font-bold text-brandTextPrimary">{formData.date} @ {formData.time}</span></div>
                  
                  {/* Payment Receipt details */}
                  <div className="flex justify-between border-t border-white/5 pt-2 mt-2">
                    <span className="text-brandTextSecondary">Payment Option:</span> 
                    <span className="font-bold text-brandTextPrimary">
                      {formData.paymentOption === "payAdvance" ? "Paid Advance Deposit" : "Pay at Restaurant"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brandTextSecondary">Deposit Amount:</span> 
                    <span className="font-bold text-brandAmber">
                      {formData.paymentOption === "payAdvance" ? "$20.00" : "$0.00"}
                    </span>
                  </div>
                  {formData.paymentOption === "payAdvance" && (
                    <div className="flex justify-between">
                      <span className="text-brandTextSecondary">Transaction ID:</span> 
                      <span className="font-bold text-brandHighlight text-[10px]">{txnId}</span>
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-brandTextPrimary font-dmsans font-semibold text-xs sm:text-sm rounded-full transition-all duration-300"
                >
                  Book Another Table
                </button>
              </div>
            )}

          </div>
        </div>

        {/* Right Column: Restaurant Coordinates & Map representation (Approx 5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-center items-start text-left opacity-0 animate-fade-in-right [animation-fill-mode:forwards] [animation-delay:300ms]">
          <span className="text-brandHighlight font-dmsans font-semibold text-xs sm:text-sm uppercase tracking-[0.25em] mb-3">
            Hours & Location
          </span>
          <h2 className="font-playfair font-black text-3xl sm:text-4xl text-brandTextPrimary mb-8 leading-none">
            Find Us
          </h2>

          <div className="space-y-8 font-dmsans text-[1.02rem] text-brandTextSecondary">
            {/* Address */}
            <div className="flex items-start gap-4">
              <span className="text-brandHighlight text-xl mt-1">📍</span>
              <div>
                <h4 className="font-bold text-brandTextPrimary text-sm uppercase tracking-wider mb-1">Our Address</h4>
                <p className="leading-relaxed">10, Gourmet Boulevard, Royal Plaza, Bangalore, India</p>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start gap-4">
              <span className="text-brandHighlight text-xl mt-1">🕒</span>
              <div>
                <h4 className="font-bold text-brandTextPrimary text-sm uppercase tracking-wider mb-1">Opening Hours</h4>
                <p className="leading-relaxed">
                  Mon – Fri: 5:00 PM – 11:00 PM <br />
                  Sat – Sun: 12:00 PM – 12:00 AM
                </p>
              </div>
            </div>

            {/* Contact Details */}
            <div className="flex items-start gap-4">
              <span className="text-brandHighlight text-xl mt-1">✉</span>
              <div>
                <h4 className="font-bold text-brandTextPrimary text-sm uppercase tracking-wider mb-1">Inquiries</h4>
                <p className="leading-relaxed">
                  reservations@undefinedtaste.com <br />
                  +91 98765 43210
                </p>
              </div>
            </div>
          </div>

          {/* Premium Ambient Visual Banner instead of placeholder map */}
          <div className="w-full h-44 rounded-2xl overflow-hidden mt-8 border border-white/5 shadow-2xl relative group">
            <img 
              src="https://img.freepik.com/free-photo/upscale-restaurant-lounge-interior_23-2150754245.jpg" 
              alt="UndefinedTaste Interior dining room" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brandBg via-brandBg/20 to-transparent flex items-end p-4">
              <span className="font-playfair font-bold text-xs text-white/90">Preview UndefinedTaste Lounge Room</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Contact;
