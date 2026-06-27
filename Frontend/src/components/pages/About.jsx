function About() {
  return (
    <div className="w-full min-h-screen bg-brandBg flex items-center pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Story text and stats (Approx 50% / 6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-center items-start text-left z-10">
          <span className="text-brandHighlight font-dmsans font-semibold text-xs sm:text-sm uppercase tracking-[0.25em] mb-3 opacity-0 animate-fade-in-up [animation-fill-mode:forwards] [animation-delay:100ms]">
            Our Legacy & Philosophy
          </span>
          <h1 className="font-playfair font-black text-[2.8rem] sm:text-[3.6rem] leading-tight text-brandTextPrimary mb-6 opacity-0 animate-fade-in-up [animation-fill-mode:forwards] [animation-delay:200ms]">
            Our Story
          </h1>
          
          <div className="space-y-6 font-dmsans text-[1.02rem] text-brandTextSecondary leading-relaxed opacity-0 animate-fade-in-up [animation-fill-mode:forwards] [animation-delay:300ms]">
            <p>
              UndefinedTaste was created with a simple belief — great food
              doesn’t need a definition. It needs passion, creativity, and
              an experience that stays with you.
            </p>
            <p>
              Every dish we serve is thoughtfully crafted using fresh
              ingredients, bold flavors, and techniques inspired by both
              tradition and innovation. We believe dining is more than a meal — it’s a moment.
              From the ambience to the plating, every detail is designed
              to create a refined yet welcoming experience.
            </p>
            <p className="font-bold text-brandTextPrimary border-l-2 border-brandHighlight pl-4 py-1.5 italic bg-white/[0.02] rounded-r-md">
              At UndefinedTaste, every visit is an invitation to explore
              flavors beyond expectations. Join us and discover where taste
              has no definition.
            </p>
          </div>

          <h2 className="text-sm sm:text-base font-bold text-brandHighlight tracking-wide uppercase mt-8 opacity-0 animate-fade-in-up [animation-fill-mode:forwards] [animation-delay:400ms]">
            ★ Fresh ingredients • Signature recipes • Premium dining
          </h2>

          {/* Premium stats display */}
          <div className="grid grid-cols-3 gap-6 sm:gap-8 mt-8 w-full border-t border-white/5 pt-8 opacity-0 animate-fade-in-up [animation-fill-mode:forwards] [animation-delay:500ms]">
            <div>
              <div className="font-playfair text-2xl sm:text-3xl font-black text-brandHighlight">100%</div>
              <div className="font-dmsans text-[10px] sm:text-[11px] text-brandTextSecondary uppercase tracking-widest mt-1">Fresh Spices</div>
            </div>
            <div>
              <div className="font-playfair text-2xl sm:text-3xl font-black text-brandHighlight">Crafted</div>
              <div className="font-dmsans text-[10px] sm:text-[11px] text-brandTextSecondary uppercase tracking-widest mt-1">Signature Recipes</div>
            </div>
            <div>
              <div className="font-playfair text-2xl sm:text-3xl font-black text-brandHighlight">Premium</div>
              <div className="font-dmsans text-[10px] sm:text-[11px] text-brandTextSecondary uppercase tracking-widest mt-1">Dining Room</div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Showcase (Approx 50% / 6 cols) */}
        <div className="lg:col-span-6 flex justify-center items-center relative opacity-0 animate-fade-in-right [animation-fill-mode:forwards] [animation-delay:300ms]">
          {/* Subtle warm amber ambient glow behind the image */}
          <div className="absolute w-[85%] h-[85%] rounded-full bg-brandAmber/10 blur-[100px] -z-10 pointer-events-none"></div>
          
          <div className="relative w-full max-w-[480px] aspect-[4/5] rounded-[24px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-white/5 animate-subtle-float">
            <img
              src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800"
              alt="Hand-crafted Chicken Biryani dish"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            {/* Elegant dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brandBg/60 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default About;
