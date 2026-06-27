import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="w-full min-h-screen bg-brandBg flex items-center pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Headline and CTAs (Approx 40% / 5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-center items-start text-left z-10">
          <h1 className="font-playfair font-black text-[clamp(2.5rem,5vw,5rem)] leading-[1.1] text-brandTextPrimary mb-6 opacity-0 animate-fade-in-up [animation-fill-mode:forwards] [animation-delay:200ms]">
            Where Taste Has <br />
            No Definition
          </h1>
          
          <p className="font-dmsans font-normal text-[1.05rem] text-brandTextSecondary leading-relaxed mb-8 max-w-md opacity-0 animate-fade-in-up [animation-fill-mode:forwards] [animation-delay:400ms]">
            A modern dining experience where bold flavors, carefully crafted dishes, and a refined ambience come together to create unforgettable moments.
          </p>
          
          <div className="flex flex-wrap gap-4 opacity-0 animate-fade-in-up [animation-fill-mode:forwards] [animation-delay:600ms]">
            <Link
              to="/menu"
              className="px-7 py-3.5 bg-brandAccent hover:bg-brandHighlight text-white font-dmsans font-semibold text-[0.9rem] rounded-full shadow-lg shadow-brandAccent/20 hover:shadow-brandHighlight/30 transform hover:scale-[1.03] transition-all duration-300 ease-out"
            >
              Explore Our Menu
            </Link>
            <Link
              to="/contact"
              className="px-7 py-3.5 border-2 border-white/20 hover:border-white/60 bg-transparent hover:bg-white/5 text-white font-dmsans font-semibold text-[0.9rem] rounded-full transform hover:scale-[1.03] transition-all duration-300 ease-out"
            >
              Make a Reservation
            </Link>
          </div>
        </div>

        {/* Right Column: Visual Showcase (Approx 55% / 7 cols) */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end items-center relative opacity-0 animate-fade-in-right [animation-fill-mode:forwards] [animation-delay:300ms]">
          {/* Ambient light glow behind the image */}
          <div className="absolute w-[85%] h-[85%] rounded-full bg-brandAccent/15 blur-[120px] -z-10 pointer-events-none"></div>
          
          {/* Asymmetric Dominant Image with float animation */}
          <div className="relative w-full max-w-[550px] lg:max-w-none aspect-[4/3] lg:h-[520px] rounded-[24px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-white/5 animate-subtle-float">
            <img
              src="https://img.freepik.com/free-photo/delicious-indian-food-tray_23-2148723505.jpg?t=st=1768403986~exp=1768407586~hmac=dd820226b695eceb01e1666594f6efe707ab311c7e1295c2fa5581a0f111c8ce"
              alt="UndefinedTaste Signature Platters"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            {/* Elegant dark overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-brandBg/60 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;
