import { useState, useRef } from "react";

function Menu() {
  const [activeCategory, setActiveCategory] = useState("all");
  const detailsRef = useRef(null);

  const categories = [
    {
      id: "starters",
      title: "Starters",
      image: "https://img.freepik.com/free-photo/chicken-bbq_1203-8932.jpg?t=st=1768473282~exp=1768476882~hmac=71d9d989125a0e8fccd295316e98838dc7dd76b06352bc9c08dcf956a532f0e4",
      desc: "Delicate bites to awaken your palate."
    },
    {
      id: "mains",
      title: "Main Course",
      image: "https://img.freepik.com/free-photo/freshly-baked-naan-bread-rustic-wood-bowl-generated-by-ai_188544-11765.jpg?t=st=1768473986~exp=1768477586~hmac=dffb4c77ea10411b426e9b9eadcec75d25b418f97b5799484620d64b80974206",
      desc: "Rich, aromatic, and deeply satisfying signature dishes."
    },
    {
      id: "desserts",
      title: "Desserts",
      image: "https://media.istockphoto.com/id/515853026/photo/traditional-rasmalai-or-ras-malai-indian-dessert-bengali-sweet.jpg?s=612x612&w=0&k=20&c=LYftdDAkIa8lVyfmwt8iK-OPSQr2KCcJcYpPhbFtFBk=",
      desc: "Exquisite sweet creations curated by our master pastry chef."
    },
    {
      id: "beverages",
      title: "Beverages",
      image: "https://img.freepik.com/free-photo/high-angle-mix-alcoholic-drinks_23-2148673763.jpg?t=st=1768473881~exp=1768477481~hmac=35981edbb513c5cc3af0a4bbf572baf4a22b005b3417976752e7031a581e87e6",
      desc: "Artisanal mocktails and curated refreshments."
    }
  ];

  const dishes = [
    // Starters
    {
      id: 1,
      category: "starters",
      name: "Tandoori Paneer Tikka",
      price: "$14",
      desc: "Cottage cheese marinated in hand-ground spices and yogurt, roasted to perfection in our traditional clay oven.",
      tag: "Chef's Special"
    },
    {
      id: 2,
      category: "starters",
      name: "Crispy Lotus Stem",
      price: "$12",
      desc: "Glazed crunchy lotus root chips tossed in a fiery sweet-chili and scallion reduction.",
      tag: "Vegan Option"
    },
    {
      id: 3,
      category: "starters",
      name: "Smoked Chicken BBQ Wings",
      price: "$16",
      desc: "Tender hickory wings glazed with our signature wild forest amber honey and dark pepper reduction.",
      tag: "Popular"
    },
    // Mains
    {
      id: 4,
      category: "mains",
      name: "Signature Butter Chicken",
      price: "$24",
      desc: "Charred tandoori chicken strips simmered in an ultra-velvety, rich tomato cashew butter gravy.",
      tag: "House Special"
    },
    {
      id: 5,
      category: "mains",
      name: "Royal Lamb Biryani",
      price: "$28",
      desc: "Fragrant long-grain basmati rice, tender lamb shank, caramelized red onions, fresh mint, and rare saffron.",
      tag: "Award Winning"
    },
    {
      id: 6,
      category: "mains",
      name: "Paneer Kofta Lababdar",
      price: "$22",
      desc: "Melt-in-your-mouth paneer dumplings stuffed with dry fruits, served in an aromatic cashew-tomato sauce.",
      tag: "Vegetarian"
    },
    // Desserts
    {
      id: 7,
      category: "desserts",
      name: "Saffron Gold Rasmalai",
      price: "$10",
      desc: "Delicate chenna patties soaked in thick cardamom milk, topped with 24k gold leaf and toasted pistachios.",
      tag: "Must Try"
    },
    {
      id: 8,
      category: "desserts",
      name: "Amber Honey Kulfi",
      price: "$8",
      desc: "Traditional slow-reduced dense ice cream infused with organic forest honey, green cardamom, and almonds.",
      tag: "Signature"
    },
    {
      id: 9,
      category: "desserts",
      name: "Molten Chocolate Lava Cake",
      price: "$12",
      desc: "Warm dark chocolate cake with a molten center, served with fresh Madagascar vanilla bean gelato.",
      tag: "Classic"
    },
    // Beverages
    {
      id: 10,
      category: "beverages",
      name: "Spiced Mango Lassi",
      price: "$7",
      desc: "Creamy yogurt drink churned with sweet Alphonso pulp, rosewater, and a pinch of ground cardamom.",
      tag: "Refreshing"
    },
    {
      id: 11,
      category: "beverages",
      name: "Active Charcoal Mint Cooler",
      price: "$6",
      desc: "A stunning detox blend of crushed fresh mint, lime zest, activated coconut charcoal, and cold-pressed ginger.",
      tag: "House Crafted"
    },
    {
      id: 12,
      category: "beverages",
      name: "Royal Saffron Chai",
      price: "$5",
      desc: "Aromatic black tea brewed with fresh ginger, crushed green cardamoms, cloves, and premium saffron threads.",
      tag: "Traditional"
    }
  ];

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    setTimeout(() => {
      detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const filteredDishes = activeCategory === "all" 
    ? dishes 
    : dishes.filter(dish => dish.category === activeCategory);

  return (
    <div className="w-full min-h-screen bg-brandBg pt-28 pb-20 text-[#f4f4f9]">
      
      {/* Header section with rich typography */}
      <div className="max-w-4xl mx-auto text-center px-6 mb-16 animate-fade-in-up">
        <span className="text-brandHighlight font-dmsans font-semibold text-xs sm:text-sm uppercase tracking-[0.25em] mb-4 block">
          A Culinary Odyssey
        </span>
        <h1 className="font-playfair font-black text-[3.2rem] sm:text-[4rem] text-brandTextPrimary mb-6 leading-none">
          Our Menu
        </h1>
        <p className="font-dmsans text-[1.1rem] text-brandTextSecondary leading-relaxed max-w-2xl mx-auto">
          Discover our carefully curated selection of dishes, each crafted with passion, premium ingredients, and a touch of modern culinary magic.
        </p>
      </div>

      {/* Grid of Main Category Cards (Original Redesign) */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 animate-fade-in-up [animation-delay:200ms]">
        {categories.map((cat) => (
          <div 
            key={cat.id}
            onClick={() => handleCategoryClick(cat.id)}
            className={`relative rounded-2xl overflow-hidden shadow-xl cursor-pointer group border transition-all duration-500 ${
              activeCategory === cat.id 
                ? "border-brandHighlight scale-[1.02] shadow-brandHighlight/15" 
                : "border-white/5 hover:border-white/20"
            }`}
          >
            {/* Image section with zoom on hover */}
            <div className="h-48 overflow-hidden relative">
              <img 
                src={cat.image} 
                alt={cat.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition duration-500"></div>
            </div>
            
            {/* Text details */}
            <div className="p-5 bg-brandSurface">
              <h3 className="font-playfair text-xl font-bold text-brandTextPrimary group-hover:text-brandHighlight transition-colors duration-300">
                {cat.title}
              </h3>
              <p className="font-dmsans text-xs text-brandTextSecondary mt-2 leading-relaxed">
                {cat.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Tabs in Pill Bar */}
      <div ref={detailsRef} className="max-w-7xl mx-auto px-6 sm:px-12 mb-12 flex justify-center scroll-mt-28">
        <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-brandSurface/80 border border-white/5 rounded-full backdrop-blur-md">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-5 py-2 rounded-full font-dmsans text-xs sm:text-sm font-semibold transition-all duration-300 ${
              activeCategory === "all"
                ? "bg-brandAccent text-white shadow-md shadow-brandAccent/20"
                : "text-brandTextSecondary hover:text-brandTextPrimary hover:bg-white/5"
            }`}
          >
            All Creations
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full font-dmsans text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-brandAccent text-white shadow-md shadow-brandAccent/20"
                  : "text-brandTextSecondary hover:text-brandTextPrimary hover:bg-white/5"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Detailed Dishes Grid (Glassmorphism Cards) */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDishes.map((dish) => (
          <div 
            key={dish.id} 
            className="flex flex-col sm:flex-row justify-between p-6 bg-brandSurface/60 border border-white/5 rounded-2xl hover:border-brandHighlight/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 group backdrop-blur-sm"
          >
            <div className="flex-1 text-left sm:pr-6">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <h4 className="font-playfair text-xl font-bold text-brandTextPrimary group-hover:text-brandHighlight transition-colors duration-300">
                  {dish.name}
                </h4>
                {dish.tag && (
                  <span className="px-2 py-0.5 bg-brandAccent/10 text-brandHighlight text-[9px] font-bold uppercase tracking-wider rounded-md border border-brandHighlight/20">
                    {dish.tag}
                  </span>
                )}
              </div>
              <p className="font-dmsans text-sm text-brandTextSecondary leading-relaxed">
                {dish.desc}
              </p>
            </div>
            
            <div className="mt-4 sm:mt-0 flex sm:flex-col justify-between items-end sm:justify-start">
              <span className="font-playfair text-xl font-bold text-brandAmber bg-brandAmber/5 border border-brandAmber/10 px-3 py-1 rounded-lg">
                {dish.price}
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Menu;
