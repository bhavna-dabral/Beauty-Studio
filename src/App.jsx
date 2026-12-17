import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  Sparkles,
  Calendar,
  MapPin,
  Phone,
  Clock,
  Star,
  Camera,
  Menu,
  X,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Heart,
  ShieldCheck,
  Crown,
  Gem,
  Flower2,
  Quote,
  ArrowUpRight,
  Wand2
} from 'lucide-react';

// Replace with any client's WhatsApp number later
const WHATSAPP_NUMBER = "919800000000";

const CATEGORIES = ["All", "Bridal Makeup", "Engagement & Party", "Hair Care", "Skin & Spa"];

const SERVICES = [
  {
    id: 1,
    category: "Bridal Makeup",
    name: "HD Royal Bridal Makeup",
    price: "₹14,999",
    duration: "3 hrs",
    image: "/images/bridal.jpg",
    fallback: "https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=700&q=80",
    desc: "Flawless, sweat-proof HD bridal base with custom draping, lashes, and designer hairstyling."
  },
  {
    id: 2,
    category: "Bridal Makeup",
    name: "Airbrush Bridal Glam",
    price: "₹18,999",
    duration: "3.5 hrs",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80",
    desc: "Feather-light, waterproof airbrush finish crafted for 12+ hour wedding ceremonies."
  },
  {
    id: 3,
    category: "Engagement & Party",
    name: "Engagement Soft Glam",
    price: "₹4,999",
    duration: "90 mins",
    image: "/images/engagement.jpg",
    fallback: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=700&q=80",
    desc: "Luminous dew-skin makeup, sculpted eyes, and soft waves tailored to your engagement outfit."
  },
  {
    id: 4,
    category: "Engagement & Party",
    name: "Reception / Party Makeup",
    price: "₹3,499",
    duration: "75 mins",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=80",
    desc: "Camera-ready shimmer or matte glam look with hairstyling and saree/dupatta setting."
  },
  {
    id: 5,
    category: "Hair Care",
    name: "Keratin Smoothening",
    price: "₹4,499",
    duration: "2.5 hrs",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=80",
    desc: "Frizz-free, mirror-shine hair treatment using gentle formaldehyde-free formulas."
  },
  {
    id: 6,
    category: "Skin & Spa",
    name: "Hydra-Glow Luxury Facial",
    price: "₹2,499",
    duration: "75 mins",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80",
    desc: "Deep pore cleansing, gentle exfoliation, and botanical serum infusion for instant radiance."
  }
];

const GALLERY = [
  {
    url: "/images/bridal.jpg",
    fallback: "https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=700&q=80",
    label: "Marriage Bridal Look",
    tag: "Bridal"
  },
  {
    url: "/images/engagement.jpg",
    fallback: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80",
    label: "Engagement Soft Glam",
    tag: "Engagement"
  },
  {
    url: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=700&q=80",
    label: "Party & Cocktail Glam",
    tag: "Party"
  },
  {
    url: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=80",
    label: "Editorial Eye Glam",
    tag: "Makeup"
  },
  {
    url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=80",
    label: "Bridal Hair Styling",
    tag: "Hair"
  },
  {
    url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=700&q=80",
    label: "Salon Blowout & Waves",
    tag: "Hair"
  },
  {
    url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80",
    label: "Pre-Bridal Glow Ritual",
    tag: "Skin Spa"
  },
  {
    url: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=700&q=80",
    label: "Luxury Studio Prep",
    tag: "Studio"
  }
];

const MARQUEE_ITEMS = [
  "HD & Airbrush Bridal",
  "Engagement Soft Glam",
  "Luxury Hair Rituals",
  "Party & Reception Looks",
  "MAC • Huda • NARS",
  "Pre-Bridal Glow Suites"
];

const TRUST_HIGHLIGHTS = [
  {
    icon: Crown,
    title: "Bridal Specialists",
    desc: "Certified makeup artists with 8+ years of wedding & party glam experience."
  },
  {
    icon: ShieldCheck,
    title: "100% Hygienic",
    desc: "Sanitized brushes, single-use sponges & spotless luxury suites."
  },
  {
    icon: Gem,
    title: "Luxury Products",
    desc: "Authentic MAC, Huda Beauty, NARS & skin-safe international brands."
  },
  {
    icon: Heart,
    title: "Tailored Looks",
    desc: "Every bridal and party look is customized to your skin tone & outfit."
  }
];

const PACKAGES = [
  {
    name: "Engagement & Pre-Bridal",
    price: "₹8,999",
    tag: "Most Popular",
    icon: Flower2,
    features: [
      "Engagement Soft Glam Makeup & Hair",
      "Full Body Polishing & D-Tan",
      "Hydra-Glow Luxury Facial",
      "Rica Waxing (Full Arms, Legs, Underarms)",
      "Deep Conditioning Hair Spa"
    ]
  },
  {
    name: "Royal Bridal Package",
    price: "₹19,999",
    tag: "Signature Luxury",
    icon: Crown,
    features: [
      "HD / Airbrush Bridal Makeup",
      "Pre-Bridal Skincare Prep Session",
      "Designer Hair Styling & Floral Setting",
      "Saree / Lehenga Draping & Lashes",
      "Complimentary Party Look for 1 Family Member"
    ]
  }
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Bridal Client",
    text: "My wedding makeup stayed flawless for 12+ hours! Everyone kept asking who did my hair and base. Truly the calmest, cleanest studio."
  },
  {
    name: "Ananya Verma",
    role: "Engagement Glam",
    text: "I wanted a soft, natural glow for my engagement and they nailed it. Booking on WhatsApp took literally 30 seconds."
  },
  {
    name: "Neha Agarwal",
    role: "Reception & Party Look",
    text: "Booked party makeup for my sister's wedding and got so many compliments. The eyeshadow blending and draping were perfection!"
  }
];

const NAV_LINKS = [
  ["Home", "#home"],
  ["Services", "#services"],
  ["Packages", "#packages"],
  ["Lookbook", "#gallery"],
  ["Reviews", "#reviews"],
  ["Book", "#book"]
];

const GoldDivider = () => (
  <div className="flex items-center justify-center gap-3 my-3 opacity-90">
    <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#C99B6D]" />
    <Sparkles className="w-4 h-4 text-[#C99B6D]" />
    <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#C99B6D]" />
  </div>
);

const RotatingStamp = () => (
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
    className="hidden sm:flex absolute -top-6 -left-6 z-20 w-22 h-22 rounded-full bg-[#FAF5EE]/95 backdrop-blur border border-[#C99B6D]/60 shadow-xl items-center justify-center pointer-events-none"
  >
    <svg viewBox="0 0 100 100" className="w-full h-full p-1.5">
      <defs>
        <path
          id="stampCircle"
          d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
        />
      </defs>
      <text fill="#8A5E3B" fontSize="9.2" fontWeight="700" letterSpacing="2.4">
        <textPath href="#stampCircle">
          • LUXURY BRIDAL STUDIO • EST 2018
        </textPath>
      </text>
    </svg>
    <Crown className="w-4 h-4 text-[#B07A4B] absolute" />
  </motion.div>
);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [booking, setBooking] = useState({
    name: "",
    phone: "",
    service: "HD Royal Bridal Makeup",
    date: "",
    time: ""
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  const filteredServices =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  const openWhatsApp = (text) => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  const handleBookService = (serviceName, price) => {
    openWhatsApp(
      `Hello Aurelia Beauty! ✨\nI would like to book:\n• Service: ${serviceName} (${price})\nPlease share available slots.`
    );
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    openWhatsApp(
      `Hello Aurelia Beauty! ✨\nNew Appointment Request:\n• Name: ${booking.name}\n• Phone: ${booking.phone}\n• Service: ${booking.service}\n• Preferred Date: ${booking.date}\n• Preferred Time: ${booking.time}`
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF5EE] text-[#261B18] overflow-x-hidden selection:bg-[#C99B6D]/30">
      {/* Top Gold Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#C99B6D] via-[#F0D5B2] to-[#B07A4B] origin-left z-[60]"
      />

      {/* Fixed Wrapper for Top Bar + Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50">
        {/* Minimal Luxury Top Bar */}
        <div className="bg-[#231916] text-[#EADCCB] text-[10px] sm:text-[11px] uppercase tracking-[0.2em] py-1.5 px-4 text-center flex items-center justify-center gap-2 font-medium">
          <Sparkles className="w-3 h-3 text-[#D4A373] animate-pulse shrink-0" />
          <span className="truncate">20% Off First Visit • Bridal & Engagement Bookings Open for 2026–27</span>
        </div>

        {/* Navbar */}
        <header className="bg-[#FAF5EE]/95 backdrop-blur-lg border-b border-[#E5D4C5]/80 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between">
            <a href="#home" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.5 }}
                className="w-8 h-8 rounded-full bg-gradient-to-br from-[#231916] to-[#4A352D] text-[#D4A373] flex items-center justify-center shadow-md"
              >
                <Sparkles className="w-4 h-4" />
              </motion.div>
              <div>
                <span className="font-serif text-lg sm:text-xl font-bold tracking-[0.06em] block leading-none text-[#231916]">
                  AURELIA
                </span>
                <span className="text-[8px] uppercase tracking-[0.32em] text-[#9E7351] font-semibold mt-0.5 block">
                  Beauty Studio
                </span>
              </div>
            </a>

            <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-xs uppercase tracking-[0.16em] font-semibold text-[#5A443C]">
              {NAV_LINKS.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="hover:text-[#231916] transition relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 after:bg-[#C99B6D] hover:after:w-full after:transition-all"
                >
                  {label}
                </a>
              ))}
            </nav>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => openWhatsApp("Hello Aurelia Beauty! I want to book an appointment.")}
              className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-[#231916] to-[#3E2E28] text-[#FAF5EE] text-xs uppercase tracking-[0.14em] font-semibold px-5 py-2.5 rounded-full shadow-lg transition cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#D4A373]" />
              Book Now
            </motion.button>

            <button
              className="md:hidden p-2 text-[#231916]"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle menu"
            >
              {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          <AnimatePresence>
            {mobileMenu && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden bg-[#FAF5EE] border-b border-[#E5D4C5] px-6 py-4 space-y-2 overflow-hidden"
              >
                {NAV_LINKS.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setMobileMenu(false)}
                    className="block py-2 text-xs uppercase tracking-widest font-semibold border-b border-[#ECE0D4]"
                  >
                    {label}
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>

      {/* Editorial Luxury Hero with Softly Blurred Makeup Background */}
      <section
        id="home"
        className="relative overflow-hidden min-h-screen flex items-center pt-28 pb-12 sm:pt-30 sm:pb-14 px-4 sm:px-6 lg:px-10"
      >
        {/* Softly Blurred Makeup Brushes & Kit Background */}
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center scale-105 blur-[5px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1800&q=80')"
          }}
        />
        {/* Clean Warm Cream Gradient Overlay */}
        <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#FAF5EE]/90 via-[#FAF5EE]/72 to-[#FAF5EE]/50" />

        {/* All Hero Content on z-10 */}
        <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-5 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 border border-[#D8C1AB] bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8A5E3B] shadow-sm">
              <Wand2 className="w-3.5 h-3.5 text-[#C99B6D]" />
              <span>Luxury Bridal & Glam Lounge</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.06] tracking-tight text-[#231916]">
              Timeless <span className="italic font-medium text-[#A46B39]">Bridal</span> &amp; Party Artistry.
            </h1>

            <p className="text-[#4A3831] text-sm sm:text-[15px] max-w-md mx-auto lg:mx-0 leading-relaxed">
              Curated HD &amp; airbrush bridal makeovers, soft dewy engagement glam, and luxury hair
              rituals crafted for unforgettable celebrations.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-1">
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href="#book"
                className="bg-gradient-to-r from-[#231916] via-[#3A2B26] to-[#231916] text-[#FAF5EE] text-xs uppercase tracking-[0.16em] font-semibold px-7 py-3.5 rounded-full flex items-center justify-center gap-2 shadow-xl transition"
              >
                Book Your Slot <ArrowRight className="w-4 h-4 text-[#D4A373]" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href="#gallery"
                className="border border-[#BFA38B] bg-white/90 hover:bg-white text-[#231916] text-xs uppercase tracking-[0.16em] font-semibold px-7 py-3.5 rounded-full transition shadow-sm"
              >
                View Lookbook
              </motion.a>
            </div>

            {/* Clean Divider Stats */}
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#D6C0AA] max-w-md mx-auto lg:mx-0">
              <div>
                <p className="font-serif text-2xl font-bold text-[#231916]">4.9★</p>
                <p className="text-[10px] uppercase tracking-wider text-[#6E513F] font-semibold">Google Rating</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#231916]">1.5k+</p>
                <p className="text-[10px] uppercase tracking-wider text-[#6E513F] font-semibold">Happy Brides</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-[#231916]">8+</p>
                <p className="text-[10px] uppercase tracking-wider text-[#6E513F] font-semibold">Years Exp.</p>
              </div>
            </div>
          </motion.div>

          {/* Right Arch Editorial Trio with Rotating Stamp */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85 }}
            className="lg:col-span-7 relative grid grid-cols-1 sm:grid-cols-3 gap-4 items-end"
          >
            <RotatingStamp />

            {/* Arch 1 */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35 }}
              onClick={() => handleBookService("HD Royal Bridal Makeup", "₹14,999")}
              className="group relative rounded-t-[999px] rounded-b-3xl overflow-hidden shadow-2xl aspect-[3/4] cursor-pointer bg-[#231916] ring-1 ring-[#C99B6D]/40"
            >
              <img
                src="/images/bridal.jpg"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&q=80";
                }}
                alt="Marriage Bridal Look"
                className="w-full h-full object-cover object-top group-hover:scale-108 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A110E]/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white flex items-end justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.22em] text-[#E4B88A] font-semibold block">
                    01 • Bridal
                  </span>
                  <h3 className="font-serif text-base font-bold leading-snug">Royal Bridal</h3>
                </div>
                <span className="w-7 h-7 rounded-full bg-white/15 backdrop-blur border border-white/25 flex items-center justify-center group-hover:bg-[#D4A373] group-hover:text-[#231916] transition">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>

            {/* Arch 2 */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35 }}
              onClick={() => handleBookService("Engagement Soft Glam", "₹4,999")}
              className="group relative rounded-t-[999px] rounded-b-3xl overflow-hidden shadow-2xl aspect-[3/4.35] cursor-pointer bg-[#231916] sm:mb-3 ring-2 ring-[#C99B6D]/60"
            >
              <img
                src="/images/engagement.jpg"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80";
                }}
                alt="Engagement Look"
                className="w-full h-full object-cover object-top group-hover:scale-108 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A110E]/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white flex items-end justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.22em] text-[#E4B88A] font-semibold block">
                    02 • Engagement
                  </span>
                  <h3 className="font-serif text-base font-bold leading-snug">Soft Glam</h3>
                </div>
                <span className="w-7 h-7 rounded-full bg-white/15 backdrop-blur border border-white/25 flex items-center justify-center group-hover:bg-[#D4A373] group-hover:text-[#231916] transition">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>

            {/* Arch 3 */}
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35 }}
              onClick={() => handleBookService("Reception / Party Makeup", "₹3,499")}
              className="group relative rounded-t-[999px] rounded-b-3xl overflow-hidden shadow-2xl aspect-[3/4] cursor-pointer bg-[#231916] ring-1 ring-[#C99B6D]/40"
            >
              <img
                src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80"
                alt="Party Glam Makeup"
                className="w-full h-full object-cover object-center group-hover:scale-108 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A110E]/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white flex items-end justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.22em] text-[#E4B88A] font-semibold block">
                    03 • Party
                  </span>
                  <h3 className="font-serif text-base font-bold leading-snug">Party Glam</h3>
                </div>
                <span className="w-7 h-7 rounded-full bg-white/15 backdrop-blur border border-white/25 flex items-center justify-center group-hover:bg-[#D4A373] group-hover:text-[#231916] transition">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Smooth Infinite Luxury Marquee Strip */}
      <div className="bg-[#231916] text-[#E8D5C4] py-3.5 border-y border-[#3F2E28] overflow-hidden flex">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 24 }}
          className="flex shrink-0 items-center gap-10 whitespace-nowrap"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <span key={idx} className="inline-flex items-center gap-10 text-xs uppercase tracking-[0.28em] font-medium">
              <span>{text}</span>
              <Sparkles className="w-3.5 h-3.5 text-[#C99B6D]" />
            </span>
          ))}
        </motion.div>
      </div>

      {/* Why Choose Us Strip */}
      <section className="py-12 sm:py-16 bg-[#F4ECE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {TRUST_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                whileHover={{ y: -5 }}
                transition={{ delay: idx * 0.08 }}
                className="bg-white/85 backdrop-blur border border-[#E5D4C5] rounded-2xl p-5 text-center space-y-2.5 shadow-sm hover:shadow-lg transition"
              >
                <div className="w-11 h-11 mx-auto rounded-full bg-gradient-to-br from-[#231916] to-[#4A352D] flex items-center justify-center text-[#D4A373] shadow-md">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-[#231916]">{item.title}</h3>
                <p className="text-xs text-[#695249] leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Services Menu (Compact so cards fit cleanly on screen) */}
      <section id="services" className="scroll-mt-24 py-12 sm:py-16 bg-white border-b border-[#EFE3D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#A8784D] font-semibold">
              Curated Beauty Menu
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-1 text-[#231916]">
              Our Signature Services
            </h2>
            <GoldDivider />
          </div>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                  activeCategory === cat
                    ? "text-white"
                    : "bg-[#FAF5EE] text-[#695249] hover:bg-[#EFE3D6]"
                }`}
              >
                {activeCategory === cat && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    className="absolute inset-0 bg-[#231916] rounded-full shadow-md"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-[#FAF5EE] border border-[#E6D6C7] rounded-3xl overflow-hidden flex flex-col justify-between hover:shadow-xl transition duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={item.image}
                      onError={(e) => {
                        if (item.fallback) {
                          e.target.onerror = null;
                          e.target.src = item.fallback;
                        }
                      }}
                      alt={item.name}
                      className="w-full h-full object-cover object-top group-hover:scale-108 transition duration-700"
                    />
                    <span className="absolute top-3 left-3 bg-[#231916]/85 backdrop-blur text-[#F5EBE0] text-[10px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    <span className="absolute top-3 right-3 bg-white/95 text-[#231916] text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                      <Clock className="w-3 h-3 text-[#B07A4B]" />
                      {item.duration}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#231916]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#695249] mt-1.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E6D6C7] flex items-center justify-between">
                      <span className="font-serif text-xl font-bold text-[#231916]">
                        {item.price}
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleBookService(item.name, item.price)}
                        className="text-[11px] uppercase tracking-wider font-semibold bg-[#231916] hover:bg-[#B07A4B] text-white px-4 py-2 rounded-full transition cursor-pointer flex items-center gap-1.5"
                      >
                        Book Now <ArrowRight className="w-3 h-3" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Bridal Packages (Compact so both cards & buttons fit neatly on screen) */}
      <section id="packages" className="scroll-mt-24 relative py-12 sm:py-16 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80')"
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[#1B1310]/85 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-8 text-[#FAF5EE]">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4A373] font-semibold">
              Wedding Season Exclusives
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-1">
              Bridal &amp; Engagement Packages
            </h2>
            <GoldDivider />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {PACKAGES.map((pkg, idx) => {
              const PkgIcon = pkg.icon;
              return (
                <motion.div
                  key={pkg.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  whileHover={{ y: -5 }}
                  className={`relative overflow-hidden rounded-3xl p-6 sm:p-7 border transition backdrop-blur-md ${
                    idx === 1
                      ? "bg-[#2C201C]/90 text-[#FAF5EE] border-[#D4A373]/60 shadow-2xl"
                      : "bg-white/95 text-[#231916] border-white/40 shadow-2xl"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`inline-block text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 rounded-full ${
                        idx === 1 ? "bg-[#D4A373] text-[#231916]" : "bg-[#EFE3D6] text-[#6B4F45]"
                      }`}
                    >
                      {pkg.tag}
                    </span>
                    <PkgIcon className="w-6 h-6 text-[#D4A373]" />
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold">{pkg.name}</h3>
                  <p className="font-serif text-3xl font-bold mt-1 text-[#D4A373]">{pkg.price}</p>

                  <ul className="mt-4 space-y-2.5 text-sm">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#D4A373] shrink-0" />
                        <span className={idx === 1 ? "text-[#E8DDD5]" : "text-[#5A443C]"}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleBookService(pkg.name, pkg.price)}
                    className={`mt-6 w-full py-3 rounded-full text-xs uppercase tracking-[0.16em] font-bold transition cursor-pointer ${
                      idx === 1
                        ? "bg-gradient-to-r from-[#D4A373] to-[#C69260] text-[#231916] shadow-lg"
                        : "bg-[#231916] hover:bg-[#3A2B26] text-white"
                    }`}
                  >
                    Reserve Your Slot
                  </motion.button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8-Photo Studio Lookbook */}
      <section id="gallery" className="scroll-mt-24 py-12 sm:py-16 bg-[#F2E9DF]/80 border-b border-[#E5D4C5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-8">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#A8784D] font-semibold">
              Visual Portfolio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-1 text-[#231916]">
              Bridal &amp; Glam Lookbook
            </h2>
            <GoldDivider />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {GALLERY.map((img, idx) => (
              <motion.div
                key={img.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
                transition={{ delay: idx * 0.05 }}
                className="group relative rounded-3xl overflow-hidden aspect-[3/4] shadow-md bg-[#231916]"
              >
                <img
                  src={img.url}
                  onError={(e) => {
                    if (img.fallback) {
                      e.target.onerror = null;
                      e.target.src = img.fallback;
                    }
                  }}
                  alt={img.label}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-90 group-hover:opacity-100 transition" />
                <div className="absolute top-3 left-3">
                  <span className="bg-white/95 text-[#231916] text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                    {img.tag}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-1 group-hover:translate-y-0 transition">
                  <p className="text-white font-serif text-sm sm:text-base font-bold">
                    {img.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section id="reviews" className="scroll-mt-24 py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-8">
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#A8784D] font-semibold">
            Client Love
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-1 text-[#231916]">
            Words From Our Guests
          </h2>
          <GoldDivider />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              whileHover={{ y: -5 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-[#E6D6C7] rounded-3xl p-6 shadow-sm hover:shadow-lg transition relative"
            >
              <Quote className="w-7 h-7 text-[#E6D6C7] absolute top-5 right-5" />
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4A373] text-[#D4A373]" />
                ))}
              </div>
              <p className="text-sm text-[#5A443C] leading-relaxed italic">
                "{t.text}"
              </p>
              <div className="mt-4 pt-3 border-t border-[#EFE3D6]">
                <p className="font-serif font-bold text-[#231916]">{t.name}</p>
                <p className="text-[11px] uppercase tracking-wider text-[#A8784D] font-semibold">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Appointment Booking & Footer */}
      <footer id="book" className="scroll-mt-24 bg-gradient-to-b from-[#231916] to-[#17100E] text-[#FAF5EE] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#D4A373] font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Visit Aurelia Beauty
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Book Your Glow Today
            </h2>
            <p className="text-[#D4C5BE] text-sm max-w-md leading-relaxed">
              Reserve your slot online and receive instant confirmation on WhatsApp. Walk-ins are welcome based on availability.
            </p>

            <div className="space-y-3 pt-2 text-sm text-[#E8DDD5]">
              <p className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#D4A373]" />
                Civil Lines / Sanjay Place, Agra
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4A373]" />
                +91 98000 XXXXX
              </p>
              <p className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#D4A373]" />
                Tue – Sun: 10:00 AM – 8:30 PM
              </p>
              <p className="flex items-center gap-3">
                <Camera className="w-4 h-4 text-[#D4A373]" />
                @aurelia.beauty.studio
              </p>
            </div>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="bg-[#312420]/90 backdrop-blur border border-[#4D3B35] p-6 rounded-3xl space-y-4 shadow-2xl"
          >
            <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#D4A373]" />
              Quick Appointment Form
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={booking.name}
                onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF5EE] text-[#231916] text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
              />
              <input
                type="tel"
                required
                placeholder="Phone Number"
                value={booking.phone}
                onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF5EE] text-[#231916] text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
              />
            </div>

            <select
              value={booking.service}
              onChange={(e) => setBooking({ ...booking, service: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-[#FAF5EE] text-[#231916] text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
            >
              {SERVICES.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name} ({s.price})
                </option>
              ))}
            </select>

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="date"
                required
                value={booking.date}
                onChange={(e) => setBooking({ ...booking, date: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF5EE] text-[#231916] text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
              />
              <input
                type="time"
                required
                value={booking.time}
                onChange={(e) => setBooking({ ...booking, time: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#FAF5EE] text-[#231916] text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-[#D4A373] to-[#C69260] text-[#231916] text-xs uppercase tracking-[0.16em] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              Confirm on WhatsApp
            </motion.button>
          </form>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-10 pt-5 border-t border-[#43332D] text-center text-xs text-[#B5A39B]">
          © {new Date().getFullYear()} Aurelia Beauty Studio. Crafted for Local Beauty Brands.
        </div>
      </footer>

      {/* Animated Floating WhatsApp Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        onClick={() => openWhatsApp("Hello Aurelia Beauty! I want to inquire about your services.")}
        aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-50 bg-[#25D366] hover:bg-[#20BD5A] text-white p-4 rounded-full shadow-2xl cursor-pointer"
      >
        <MessageCircle className="w-6 h-6" />
      </motion.button>
    </div>
  );
}