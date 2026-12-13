import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingBag,
  Search,
  Sun,
  Moon,
  Heart,
  Star,
  Plus,
  Minus,
  Trash2,
  X,
  Check,
  Sparkles,
  ArrowRight,
  Menu,
  CheckCircle2,
  Calculator,
  StickyNote,
  ListTodo,
  Layers,
  Send,
  ChevronLeft,
  ChevronRight,
  Eye,
  ShieldCheck,
  Zap,
  Award,
  Globe,
  Compass,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

// ==========================================
// DATA & CONSTANTS
// ==========================================

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80';

const FALLBACK_IMAGES = {
  product: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
  portfolio: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
};

const PRODUCTS_DATA = [
  {
    id: 1,
    title: 'Aurelia Executive Timepiece',
    category: 'Luxury Goods',
    price: 1250,
    rating: 4.9,
    reviews: 128,
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80',
    description:
      'Precision Swiss automatic movement housed in brushed aerospace titanium with 18k gold bezel inlays and sapphire crystal.',
    features: ['Swiss Automatic Movement', '100m Water Resistance', 'Sapphire Crystal Glass', '5-Year Global Warranty']
  },
  {
    id: 2,
    title: 'Solstice Aviator Gold Frames',
    category: 'Luxury Goods',
    price: 460,
    rating: 4.8,
    reviews: 174,
    badge: 'Limited Edition',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
    description:
      'Hand-finished Japanese beta-titanium frames plated in 18k champagne gold with polarized Zeiss anti-reflective lenses.',
    features: ['18k Champagne Gold Plating', 'Polarized Zeiss Lenses', 'Japanese Beta-Titanium', 'Bespoke Leather Case']
  },
  {
    id: 3,
    title: 'Maison Noir Structured Tote',
    category: 'Luxury Goods',
    price: 1680,
    rating: 5.0,
    reviews: 92,
    badge: 'Atelier Craft',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
    description:
      'Full-grain French calfskin leather bag sculpted with brushed brass hardware, suede lining, and concealed executive compartments.',
    features: ['Full-Grain French Calfskin', '24k Gold-Plated Hardware', 'Suede Interior Lining', 'Serialized Atelier Plaque']
  },
  {
    id: 4,
    title: 'Nebula Pro Acoustic Studio',
    category: 'Tech & Audio',
    price: 540,
    rating: 4.8,
    reviews: 215,
    badge: 'New Arrival',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    description:
      'Reference-grade wireless planar magnetic headphones with adaptive noise cancellation and hand-stitched lambskin ear cushions.',
    features: ['Planar Magnetic Drivers', '45-Hour Battery Life', 'Lossless Spatial Audio', 'Handcrafted Lambskin']
  },
  {
    id: 5,
    title: 'Lumina Brand Identity Suite',
    category: 'Design Services',
    price: 890,
    rating: 5.0,
    reviews: 94,
    badge: 'Studio Pick',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
    description:
      'Complete luxury visual identity package including bespoke typography guidelines, vector monograms, color systems, and pitch deck templates.',
    features: ['Custom Logo & Monogram', '60-Page Brand Book', 'Social Media Kit', 'Source Figma & Vector Files']
  },
  {
    id: 6,
    title: 'Nocturne Oud & Amber Elixir',
    category: 'Luxury Goods',
    price: 340,
    rating: 4.9,
    reviews: 163,
    badge: 'Signature Scent',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=80',
    description:
      'Small-batch extrait de parfum blending aged Cambodian oud, warm ambergris, saffron threads, and smoked Madagascar vanilla.',
    features: ['30% Pure Parfum Extrait', 'Hand-Cut Flacon Bottle', '90-Day Maceration', 'Complimentary Engraving']
  },
  {
    id: 7,
    title: 'Full-Stack Enterprise Web App',
    category: 'Development',
    price: 2400,
    rating: 4.9,
    reviews: 67,
    badge: 'Enterprise',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    description:
      'End-to-end scalable React & cloud architecture engineered for ultra-fast load times, bank-grade security, and seamless conversion.',
    features: ['React & Next Architecture', 'API & Database Setup', '99.9% Uptime SLA', 'SEO & Core Web Vitals']
  },
  {
    id: 8,
    title: 'Mobile Flagship & UI Architecture',
    category: 'Design Services',
    price: 1350,
    rating: 4.9,
    reviews: 88,
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
    description:
      'Bespoke iOS and web application interface system featuring 250+ accessible components, fluid motion specs, and interactive prototypes.',
    features: ['250+ Figma Components', 'iOS & Web Responsive Kit', 'Design Token JSON', 'Interactive Prototypes']
  }
];

const PORTFOLIO_PROJECTS = [
  {
    id: 101,
    title: 'Vanguard Private Wealth Portal',
    client: 'Vanguard Zurich AG',
    category: 'FinTech & Luxury UI',
    year: '2026',
    metrics: '+184% Client Engagement',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    summary:
      'Redesigned a high-net-worth portfolio management dashboard with real-time asset telemetry, encrypted concierge messaging, and bespoke dark mode aesthetics.',
    tags: ['React', 'Tailwind CSS', 'Data Visualization', 'Security']
  },
  {
    id: 102,
    title: 'Elysium Architectural Residences',
    client: 'Elysium Developments',
    category: 'Architectural Flagship',
    year: '2026',
    metrics: '$42M Penthouse Pre-Sales',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    summary:
      'Interactive digital flagship showcasing panoramic penthouse floorplans, sunlight simulations, and private viewing booking workflows.',
    tags: ['Interactive UI', 'Luxury Real Estate', 'Motion Design']
  },
  {
    id: 103,
    title: 'Chronos Horology Atelier',
    client: 'Maison Chronos Geneva',
    category: 'E-Commerce Flagship',
    year: '2025',
    metrics: '3.4x Conversion Lift',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
    summary:
      'Bespoke watch configurator and collector vault allowing connoisseurs to customize dial materials, straps, and movement engravings in real time.',
    tags: ['Configurator', 'E-Commerce', 'Brand Storytelling']
  },
  {
    id: 104,
    title: 'Aurelia Editorial Brand Identity',
    client: 'Aurelia Milan',
    category: 'Brand Identity & Print',
    year: '2026',
    metrics: 'Global Design Award',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1000&q=80',
    summary:
      'Comprehensive tactile identity, custom serif logotype, embossed packaging collateral, and digital lookbook for a Milanese luxury house.',
    tags: ['Brand Identity', 'Art Direction', 'Packaging']
  }
];

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Alexander Vance',
    role: 'Managing Director, Vance Capital',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
    quote:
      'Lumina Studio transformed our digital flagship into an effortless luxury experience. Every micro-interaction feels intentional, authoritative, and remarkably fast.',
    rating: 5
  },
  {
    id: 2,
    name: 'Sophia Al-Mansoor',
    role: 'Founder, Maison Noor',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    quote:
      'From brand identity to our custom storefront, their attention to detail is unmatched. Our average order value rose by 62% within the first month of launch.',
    rating: 5
  },
  {
    id: 3,
    name: 'Marcus Sterling',
    role: 'VP of Product, Aether Audio',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    quote:
      'Rarely do you find a team that blends editorial-grade visual taste with rock-solid React engineering. Lumina delivered beyond every benchmark.',
    rating: 5
  }
];

const CURRENCY_RATES = {
  USD: { symbol: '$', rate: 1, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP (£)' },
  AED: { symbol: 'AED ', rate: 3.67, label: 'AED' },
  PKR: { symbol: 'Rs ', rate: 278.5, label: 'PKR (Rs)' }
};

// ==========================================
// REUSABLE SAFE LUXURY IMAGE COMPONENT
// ==========================================

const SafeImage = ({ src, alt, fallback = FALLBACK_IMAGES.product, className = '' }) => {
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <img
      src={imgSrc || fallback}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (imgSrc !== fallback) {
          setImgSrc(fallback);
        }
      }}
      className={className}
    />
  );
};

// ==========================================
// MAIN APPLICATION COMPONENT
// ==========================================

export default function App() {
  // Theme & Navigation State
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');

  // Storefront & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [wishlist, setWishlist] = useState([1, 3]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Shopping Cart State
  const [cart, setCart] = useState([
    { ...PRODUCTS_DATA[0], quantity: 1 },
    { ...PRODUCTS_DATA[3], quantity: 1 }
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Productivity Hub State
  const [activeHubTab, setActiveHubTab] = useState('tasks');
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review Q4 Luxury Brand Guidelines', completed: true, tag: 'Design' },
    { id: 2, text: 'Finalize Aurelia Timepiece VIP Launch', completed: false, tag: 'Priority' },
    { id: 3, text: 'Audit React Storefront Performance Metrics', completed: false, tag: 'Dev' }
  ]);
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskTag, setNewTaskTag] = useState('Priority');

  const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'Executive Vision 2026',
      content: 'Focus on tactile minimalism, deep midnight navy palettes (#0A0F1E), and warm brushed gold highlights (#D4AF37).',
      updatedAt: 'Today, 10:30 AM'
    },
    {
      id: 2,
      title: 'Client Concierge Protocol',
      content: 'All enterprise orders include complimentary onboarding, priority Slack channel, and dedicated design architect.',
      updatedAt: 'Yesterday'
    }
  ]);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');

  // Currency & Discount Calculator State
  const [calcAmount, setCalcAmount] = useState('1250');
  const [calcDiscount, setCalcDiscount] = useState('15');
  const [calcCurrency, setCalcCurrency] = useState('USD');

  // Portfolio & Testimonials State
  const [selectedProject, setSelectedProject] = useState(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Contact / Newsletter Form State
  const [contactForm, setContactForm] = useState({ name: '', email: '', service: 'Luxury Brand & Web', message: '' });
  const [contactStatus, setContactStatus] = useState({ type: '', text: '' });

  // Toast Notification State
  const [toast, setToast] = useState(null);

  const triggerToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Smooth Scroll Navigation
  const scrollToSection = (id) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filtered Products
  const categories = ['All', 'Luxury Goods', 'Design Services', 'Tech & Audio', 'Development'];

  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Cart Handlers
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    triggerToast(`Added "${product.title}" to your bag`);
  };

  const updateCartQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    triggerToast('Item removed from bag');
  };

  const totalCartItems = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((acc, item) => acc + item.price * item.quantity, 0), [cart]);

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      setCart([]);
      setCheckoutSuccess(false);
      setCartOpen(false);
      triggerToast('Order confirmed! Thank you for choosing Lumina Studio.');
    }, 2000);
  };

  // Wishlist Handler
  const toggleWishlist = (id, title) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        triggerToast(`Removed "${title}" from wishlist`);
        return prev.filter((item) => item !== id);
      } else {
        triggerToast(`Saved "${title}" to wishlist`);
        return [...prev, id];
      }
    });
  };

  // Task Handlers
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    setTasks((prev) => [
      { id: Date.now(), text: newTaskText.trim(), completed: false, tag: newTaskTag },
      ...prev
    ]);
    setNewTaskText('');
    triggerToast('Task added to planner');
  };

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Note Handlers
  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteBody.trim()) return;
    setNotes((prev) => [
      {
        id: Date.now(),
        title: noteTitle.trim(),
        content: noteBody.trim(),
        updatedAt: 'Just now'
      },
      ...prev
    ]);
    setNoteTitle('');
    setNoteBody('');
    triggerToast('Executive note saved');
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  // Calculator Results
  const calcResults = useMemo(() => {
    const base = parseFloat(calcAmount) || 0;
    const discountPct = Math.min(100, Math.max(0, parseFloat(calcDiscount) || 0));
    const rateObj = CURRENCY_RATES[calcCurrency];
    const discountedUSD = base * (1 - discountPct / 100);
    const savedUSD = base - discountedUSD;

    return {
      convertedTotal: (discountedUSD * rateObj.rate).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }),
      convertedSaved: (savedUSD * rateObj.rate).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }),
      symbol: rateObj.symbol
    };
  }, [calcAmount, calcDiscount, calcCurrency]);

  // Contact Form Handler
  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.includes('@') || !contactForm.message.trim()) {
      setContactStatus({
        type: 'error',
        text: 'Please provide your name, a valid email address, and project details.'
      });
      return;
    }
    setContactStatus({
      type: 'success',
      text: `Thank you, ${contactForm.name}. Our concierge director will respond within 4 business hours.`
    });
    setContactForm({ name: '', email: '', service: 'Luxury Brand & Web', message: '' });
    triggerToast('Inquiry dispatched to Lumina Concierge');
  };

  // Theme Utility Classes
  const bgMain = darkMode ? 'bg-[#070B19] text-slate-100' : 'bg-[#F8F7F4] text-slate-900';
  const cardSurface = darkMode
    ? 'bg-[#0E162E]/90 border-amber-500/20 text-slate-100 shadow-2xl shadow-black/40'
    : 'bg-white border-slate-200/90 text-slate-900 shadow-xl shadow-slate-200/60';
  const mutedText = darkMode ? 'text-slate-400' : 'text-slate-600';
  const inputStyle = darkMode
    ? 'bg-[#080D1F] border-slate-700/80 text-slate-100 placeholder-slate-500 focus:border-amber-400'
    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-amber-600';

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans selection:bg-amber-400 selection:text-slate-950 ${bgMain}`}>
      {/* ==========================================
          FLOATING TOAST NOTIFICATION
      ========================================== */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl bg-[#0D152C] border border-amber-400/50 text-amber-100 shadow-2xl animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* ==========================================
          1. STICKY GLASSMORPHIC NAVBAR
      ========================================== */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors duration-300 ${
          darkMode
            ? 'bg-[#070B19]/85 border-amber-500/15'
            : 'bg-[#F8F7F4]/85 border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            {/* Brand Logo */}
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-3 text-left group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-300 via-amber-500 to-yellow-700 p-[1px] shadow-lg shadow-amber-500/20">
                <div className="w-full h-full rounded-[11px] bg-[#0A1024] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform" />
                </div>
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500 bg-clip-text text-transparent">
                  LUMINA
                </span>
                <span className={`block text-[10px] uppercase tracking-[0.28em] ${mutedText}`}>
                  Studio & Atelier
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
              {[
                { id: 'home', label: 'Overview' },
                { id: 'showcase', label: 'Collection & Services' },
                { id: 'hub', label: 'Productivity Hub' },
                { id: 'portfolio', label: 'Portfolio' },
                { id: 'contact', label: 'Concierge' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors py-1 border-b-2 ${
                    activeNav === item.id
                      ? 'border-amber-400 text-amber-400'
                      : `border-transparent hover:text-amber-400 ${mutedText}`
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Search, Theme Toggle, Cart & Mobile Toggle */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* Compact Search Input */}
              <div className="relative hidden md:block w-52 xl:w-64">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-400/80" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (activeNav !== 'showcase') {
                      const el = document.getElementById('showcase');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  placeholder="Search catalog..."
                  className={`w-full pl-10 pr-4 py-2 text-xs rounded-full border outline-none transition-all ${inputStyle}`}
                />
              </div>

              {/* Theme Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle color theme"
                className={`p-2.5 rounded-full border transition-all hover:scale-105 ${
                  darkMode
                    ? 'bg-[#0F172A] border-amber-500/25 text-amber-300 hover:border-amber-400'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-amber-500'
                }`}
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Shopping Cart Drawer Trigger */}
              <button
                onClick={() => setCartOpen(true)}
                aria-label="Open shopping bag"
                className="relative flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-semibold text-xs shadow-lg shadow-amber-500/25 hover:brightness-110 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Bag</span>
                <span className="inline-flex items-center justify-center w-5 h-5 text-[11px] font-bold rounded-full bg-slate-950 text-amber-400">
                  {totalCartItems}
                </span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
                className={`lg:hidden p-2.5 rounded-xl border ${
                  darkMode ? 'border-slate-800 text-slate-200' : 'border-slate-300 text-slate-800'
                }`}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden px-4 pt-3 pb-6 border-t space-y-3 ${
              darkMode ? 'bg-[#080D1F] border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products & services..."
                className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border outline-none ${inputStyle}`}
              />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {[
                { id: 'home', label: 'Overview' },
                { id: 'showcase', label: 'Storefront' },
                { id: 'hub', label: 'Workspace Hub' },
                { id: 'portfolio', label: 'Portfolio' },
                { id: 'contact', label: 'Concierge' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    darkMode ? 'bg-slate-900/80 hover:bg-amber-500/20 text-slate-200' : 'bg-slate-100 hover:bg-amber-100 text-slate-800'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* ==========================================
          2. HERO SECTION WITH SERIF TYPOGRAPHY & STATS
      ========================================== */}
      <section id="home" className="relative overflow-hidden pt-14 pb-20 lg:pt-24 lg:pb-28">
        {/* Ambient Decorative Glows */}
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-gradient-to-tr from-amber-500/15 via-blue-600/10 to-transparent blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300 text-xs font-semibold tracking-wider uppercase">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>2026 Flagship Digital Ecosystem</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight">
                Where Timeless Luxury Meets{' '}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-600 bg-clip-text text-transparent">
                  Intelligent Craft.
                </span>
              </h1>

              <p className={`text-base sm:text-lg max-w-2xl leading-relaxed ${mutedText}`}>
                Experience an all-in-one digital destination combining bespoke luxury goods, enterprise React engineering, and an integrated executive productivity suite—crafted with deep navy poise and 18k gold precision.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => scrollToSection('showcase')}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-600 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/25 hover:scale-[1.02] transition-all"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => scrollToSection('hub')}
                  className={`inline-flex items-center gap-2.5 px-7 py-4 rounded-xl border font-semibold text-sm transition-all ${
                    darkMode
                      ? 'border-amber-400/30 bg-[#0E162E] text-amber-200 hover:border-amber-400'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-amber-600'
                  }`}
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Open Executive Hub</span>
                </button>
              </div>

              {/* Interactive Stats Bar */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-amber-500/15">
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-amber-400">99.9%</p>
                  <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>Client Satisfaction</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-amber-400">140+</p>
                  <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>Global Flagships</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-amber-400">$2.8B</p>
                  <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>Client Value Created</p>
                </div>
              </div>
            </div>

            {/* Right Interactive Showcase Card */}
            <div className="lg:col-span-5">
              <div className={`relative rounded-3xl p-5 sm:p-7 border ${cardSurface}`}>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
                    Atelier Flagship Space
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    Zürich • Dubai • Global
                  </span>
                </div>

                <div className="group relative rounded-2xl overflow-hidden h-72 sm:h-80 border border-amber-500/25 mb-6">
                  <SafeImage
                    src={HERO_IMAGE}
                    alt="Lumina Studio Luxury Interior & Architectural Workspace"
                    fallback={FALLBACK_IMAGES.portfolio}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Luxury Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B19] via-[#070B19]/35 to-transparent" />

                  {/* Floating Glassmorphic Stat Badges */}
                  <div className="absolute top-4 left-4 px-3.5 py-2 rounded-xl bg-[#070B19]/75 backdrop-blur-md border border-amber-400/30 text-xs text-amber-200 font-semibold flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Bespoke Craftsmanship</span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#070B19]/80 backdrop-blur-md border border-amber-500/25 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-amber-400 font-semibold">
                        Featured Release
                      </p>
                      <h3 className="font-serif text-lg font-bold text-white">
                        Aurelia Executive Timepiece
                      </h3>
                    </div>
                    <span className="font-serif text-lg font-bold text-amber-300 shrink-0">
                      $1,250
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className={`text-xs block ${mutedText}`}>Atelier Valuation</span>
                    <span className="font-serif text-2xl font-bold text-amber-400">$1,250.00</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQuickViewProduct(PRODUCTS_DATA[0])}
                      className={`p-3 rounded-xl border transition-colors ${
                        darkMode ? 'border-slate-700 hover:border-amber-400 text-slate-200' : 'border-slate-300 hover:border-amber-600'
                      }`}
                      title="Quick Inspect"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => addToCart(PRODUCTS_DATA[0])}
                      className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors"
                    >
                      Acquire Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          3. MULTI-CATEGORY PRODUCT & SERVICE SHOWCASE
      ========================================== */}
      <section id="showcase" className="py-20 border-t border-amber-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header & Filters */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
                Curated Storefront
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-2">
                Products & Bespoke Services
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                      : darkMode
                      ? 'bg-[#0E162E] text-slate-300 border border-slate-800 hover:border-amber-400/50'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-amber-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Search & Wishlist Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 text-xs sm:text-sm">
            <p className={mutedText}>
              Showing <span className="font-bold text-amber-400">{filteredProducts.length}</span> curated offerings
              {searchQuery && (
                <span>
                  {' '}
                  matching "<span className="underline">{searchQuery}</span>"
                </span>
              )}
            </p>
            <div className="flex items-center gap-4">
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-amber-400 hover:underline font-medium"
                >
                  Clear Search
                </button>
              )}
              <span className="inline-flex items-center gap-1.5 text-amber-400 font-medium">
                <Heart className="w-4 h-4 fill-amber-400" />
                {wishlist.length} Saved in Wishlist
              </span>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className={`rounded-3xl p-12 text-center border ${cardSurface}`}>
              <p className="font-serif text-xl font-semibold">No offerings match your current filter.</p>
              <p className={`text-sm mt-2 ${mutedText}`}>Try clearing your search or selecting "All" categories.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-5 px-6 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const isWishlisted = wishlist.includes(product.id);
                return (
                  <div
                    key={product.id}
                    className={`group rounded-3xl border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${cardSurface}`}
                  >
                    <div>
                      {/* High-Res Photography Header with Hover Zoom & Luxury Overlay */}
                      <div className="relative h-56 overflow-hidden border-b border-amber-500/20 bg-[#070B19]">
                        <SafeImage
                          src={product.image}
                          alt={product.title}
                          fallback={FALLBACK_IMAGES.product}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                        {/* Subtle Dark Vignette for Sharp Badge & Text Contrast */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070B19]/90 via-[#070B19]/20 to-[#070B19]/45" />

                        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#070B19]/85 backdrop-blur-md text-amber-300 border border-amber-400/40 shadow-md">
                          {product.badge}
                        </span>

                        <button
                          onClick={() => toggleWishlist(product.id, product.title)}
                          aria-label="Toggle Wishlist"
                          className="absolute top-3.5 right-3.5 p-2.5 rounded-full bg-[#070B19]/80 backdrop-blur-md border border-slate-700/80 hover:border-amber-400 transition-colors shadow-md"
                        >
                          <Heart
                            className={`w-4 h-4 transition-colors ${
                              isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-200'
                            }`}
                          />
                        </button>

                        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs">
                          <span className="text-amber-300 font-semibold uppercase tracking-wider drop-shadow">
                            {product.category}
                          </span>
                          <span className="flex items-center gap-1 font-semibold text-white bg-[#070B19]/75 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            {product.rating}
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5">
                        <h3 className="font-serif text-lg font-bold mb-1.5 group-hover:text-amber-400 transition-colors">
                          {product.title}
                        </h3>
                        <p className={`text-xs sm:text-sm line-clamp-2 leading-relaxed ${mutedText}`}>
                          {product.description}
                        </p>
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="px-5 pb-5 pt-3 flex items-center justify-between gap-2 border-t border-amber-500/10">
                      <div>
                        <span className={`text-[10px] uppercase tracking-wider block ${mutedText}`}>Price</span>
                        <span className="font-serif text-lg font-bold text-amber-400">
                          ${product.price.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setQuickViewProduct(product)}
                          className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                            darkMode
                              ? 'border-slate-700 hover:border-amber-400 text-slate-200'
                              : 'border-slate-300 hover:border-amber-600 text-slate-800'
                          }`}
                        >
                          Details
                        </button>
                        <button
                          onClick={() => addToCart(product)}
                          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-bold text-xs shadow-md hover:brightness-110 transition-all"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ==========================================
          4. INTERACTIVE PRODUCTIVITY & UTILITY HUB
      ========================================== */}
      <section id="hub" className="py-20 border-t border-amber-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
              All-in-One Workspace
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-2">
              Executive Productivity & Utility Hub
            </h2>
            <p className={`text-sm sm:text-base mt-3 ${mutedText}`}>
              Manage daily milestones, capture strategic notes, and calculate multi-currency luxury valuations without leaving the studio.
            </p>
          </div>

          {/* Hub Navigation Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {[
              { id: 'tasks', label: 'Task Planner', icon: ListTodo },
              { id: 'notes', label: 'Quick Notes', icon: StickyNote },
              { id: 'calculator', label: 'Currency & Margin Calc', icon: Calculator }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveHubTab(tab.id)}
                  className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl text-sm font-semibold transition-all ${
                    activeHubTab === tab.id
                      ? 'bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/20'
                      : darkMode
                      ? 'bg-[#0E162E] text-slate-300 border border-slate-800 hover:border-amber-400/40'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-amber-500'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Hub Workspace Panel */}
          <div className={`max-w-4xl mx-auto rounded-3xl p-6 sm:p-10 border ${cardSurface}`}>
            {/* TAB 1: TASK MANAGER */}
            {activeHubTab === 'tasks' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-bold">Executive Action Items</h3>
                    <p className={`text-xs sm:text-sm ${mutedText}`}>
                      {tasks.filter((t) => t.completed).length} of {tasks.length} objectives completed
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/15 text-amber-400 border border-amber-400/30">
                    Live Sync
                  </span>
                </div>

                {/* Add Task Form */}
                <form onSubmit={handleAddTask} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    placeholder="Add a new deliverable or milestone..."
                    className={`flex-1 px-4 py-3 rounded-xl border text-sm outline-none ${inputStyle}`}
                  />
                  <select
                    value={newTaskTag}
                    onChange={(e) => setNewTaskTag(e.target.value)}
                    className={`px-4 py-3 rounded-xl border text-sm outline-none ${inputStyle}`}
                  >
                    <option value="Priority">Priority</option>
                    <option value="Design">Design</option>
                    <option value="Dev">Engineering</option>
                    <option value="Client">Client VIP</option>
                  </select>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors"
                  >
                    Add Task
                  </button>
                </form>

                {/* Task List */}
                <div className="space-y-3">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className={`flex items-center justify-between gap-4 p-4 rounded-2xl border transition-all ${
                        darkMode
                          ? 'bg-[#080D1F]/90 border-slate-800 hover:border-amber-500/30'
                          : 'bg-slate-50 border-slate-200 hover:border-amber-400'
                      }`}
                    >
                      <button
                        onClick={() => toggleTask(task.id)}
                        className="flex items-center gap-3.5 text-left flex-1"
                      >
                        <div
                          className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-colors ${
                            task.completed
                              ? 'bg-amber-400 border-amber-400 text-slate-950'
                              : 'border-slate-500'
                          }`}
                        >
                          {task.completed && <Check className="w-4 h-4 stroke-[3]" />}
                        </div>
                        <span
                          className={`text-sm sm:text-base font-medium ${
                            task.completed ? 'line-through opacity-50' : ''
                          }`}
                        >
                          {task.text}
                        </span>
                      </button>

                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-amber-500/15 text-amber-400">
                          {task.tag}
                        </span>
                        <button
                          onClick={() => deleteTask(task.id)}
                          aria-label="Delete task"
                          className="text-slate-400 hover:text-rose-400 transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: QUICK NOTES */}
            {activeHubTab === 'notes' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-bold">Atelier Scratchpad</h3>
                  <p className={`text-xs sm:text-sm ${mutedText}`}>
                    Capture creative briefs, client preferences, and instant memos.
                  </p>
                </div>

                <form onSubmit={handleAddNote} className="space-y-3">
                  <input
                    type="text"
                    value={noteTitle}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    placeholder="Note headline..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm font-semibold outline-none ${inputStyle}`}
                  />
                  <textarea
                    rows={3}
                    value={noteBody}
                    onChange={(e) => setNoteBody(e.target.value)}
                    placeholder="Write your strategic note or creative direction..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none resize-none ${inputStyle}`}
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors"
                  >
                    Save Note
                  </button>
                </form>

                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  {notes.map((note) => (
                    <div
                      key={note.id}
                      className={`p-5 rounded-2xl border flex flex-col justify-between gap-4 ${
                        darkMode ? 'bg-[#080D1F] border-slate-800' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-serif font-bold text-lg text-amber-400">{note.title}</h4>
                          <button
                            onClick={() => deleteNote(note.id)}
                            className="text-slate-400 hover:text-rose-400 p-1"
                            aria-label="Delete note"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className={`text-sm mt-2 leading-relaxed ${mutedText}`}>{note.content}</p>
                      </div>
                      <span className="text-[11px] uppercase tracking-wider opacity-60">{note.updatedAt}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: CURRENCY & DISCOUNT CALCULATOR */}
            {activeHubTab === 'calculator' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-bold">Global Valuation & Discount Calculator</h3>
                  <p className={`text-xs sm:text-sm ${mutedText}`}>
                    Instantly convert USD pricing across major currencies and preview VIP member privileges.
                  </p>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-amber-400">
                      Base Amount (USD)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={calcAmount}
                      onChange={(e) => setCalcAmount(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-base font-bold outline-none ${inputStyle}`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-amber-400">
                      VIP Privilege Discount (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={calcDiscount}
                      onChange={(e) => setCalcDiscount(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-base font-bold outline-none ${inputStyle}`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-amber-400">
                      Target Currency
                    </label>
                    <select
                      value={calcCurrency}
                      onChange={(e) => setCalcCurrency(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-base font-bold outline-none ${inputStyle}`}
                    >
                      {Object.entries(CURRENCY_RATES).map(([code, info]) => (
                        <option key={code} value={code}>
                          {info.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="rounded-2xl p-6 bg-gradient-to-r from-[#070B19] via-[#121D3D] to-[#070B19] border border-amber-400/30 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-slate-400">Net Payable Valuation</span>
                    <p className="font-serif text-3xl sm:text-4xl font-bold text-amber-400 mt-1">
                      {calcResults.symbol}
                      {calcResults.convertedTotal}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <span className="text-xs uppercase tracking-widest text-emerald-400">Total VIP Savings</span>
                    <p className="font-serif text-xl sm:text-2xl font-bold text-emerald-300 mt-1">
                      {calcResults.symbol}
                      {calcResults.convertedSaved}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ==========================================
          5. PORTFOLIO / FEATURED PROJECTS GALLERY
      ========================================== */}
      <section id="portfolio" className="py-20 border-t border-amber-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
                Selected Works
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-2">
                Flagship Case Studies
              </h2>
            </div>
            <p className={`text-sm max-w-md ${mutedText}`}>
              Click any case study to inspect architectural specifications and measurable commercial outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {PORTFOLIO_PROJECTS.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`cursor-pointer group rounded-3xl border overflow-hidden transition-all duration-300 hover:-translate-y-1.5 ${cardSurface}`}
              >
                <div className="relative h-64 overflow-hidden border-b border-amber-500/20 bg-[#070B19]">
                  <SafeImage
                    src={project.image}
                    alt={project.title}
                    fallback={FALLBACK_IMAGES.portfolio}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B19] via-[#070B19]/40 to-black/30" />

                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                    <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-[#070B19]/80 backdrop-blur-md text-amber-300 border border-amber-400/35">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-black/60 backdrop-blur-md text-white/90">
                      {project.year}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xs uppercase tracking-widest text-amber-300 font-bold">
                      {project.metrics}
                    </p>
                    <h3 className="font-serif text-2xl font-bold text-white mt-1 group-hover:text-amber-300 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className={`text-sm line-clamp-2 leading-relaxed ${mutedText}`}>{project.summary}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-medium ${
                            darkMode ? 'bg-slate-900 text-slate-300' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
                      Inspect <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          6. TESTIMONIALS & CONCIERGE CONTACT FORM
      ========================================== */}
      <section id="contact" className="py-20 border-t border-amber-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Left: Interactive Testimonials Carousel */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
                  Endorsements
                </span>
                <h2 className="font-serif text-3xl font-bold mt-2">Trusted by Visionaries</h2>
              </div>

              <div className={`rounded-3xl p-7 border relative ${cardSurface}`}>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(TESTIMONIALS[testimonialIndex].rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="font-serif text-lg italic leading-relaxed mb-6">
                  "{TESTIMONIALS[testimonialIndex].quote}"
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-amber-500/15">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-amber-400/60 shrink-0 shadow-md">
                      <SafeImage
                        src={TESTIMONIALS[testimonialIndex].avatar}
                        alt={TESTIMONIALS[testimonialIndex].name}
                        fallback={FALLBACK_IMAGES.avatar}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-amber-400">
                        {TESTIMONIALS[testimonialIndex].name}
                      </p>
                      <p className={`text-xs ${mutedText}`}>{TESTIMONIALS[testimonialIndex].role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        setTestimonialIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))
                      }
                      aria-label="Previous testimonial"
                      className={`p-2 rounded-xl border ${
                        darkMode ? 'border-slate-700 hover:border-amber-400' : 'border-slate-300 hover:border-amber-600'
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        setTestimonialIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1))
                      }
                      aria-label="Next testimonial"
                      className={`p-2 rounded-xl border ${
                        darkMode ? 'border-slate-700 hover:border-amber-400' : 'border-slate-300 hover:border-amber-600'
                      }`}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Direct Studio Coordinates */}
              <div className={`rounded-3xl p-6 border space-y-3 text-sm ${cardSurface}`}>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-amber-400" />
                  <span>concierge@luminastudio.io</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>+41 44 580 29 10 • Private Line</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span>Bahnhofstrasse 42, 8001 Zürich • Dubai • Karachi</span>
                </div>
              </div>
            </div>

            {/* Right: Private Concierge & Inquiry Form */}
            <div className="lg:col-span-7">
              <div className={`rounded-3xl p-7 sm:p-10 border ${cardSurface}`}>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
                  Private Commission
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-2">
                  Initiate a Bespoke Consultation
                </h3>
                <p className={`text-sm mt-2 mb-6 ${mutedText}`}>
                  Whether commissioning an enterprise web ecosystem or acquiring a limited timepiece, our directors respond within 4 hours.
                </p>

                {contactStatus.text && (
                  <div
                    className={`mb-6 p-4 rounded-2xl text-sm flex items-start gap-3 border ${
                      contactStatus.type === 'success'
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                        : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{contactStatus.text}</span>
                  </div>
                )}

                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="e.g., Zayd Al-Harbi"
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none ${inputStyle}`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                        Executive Email
                      </label>
                      <input
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="name@enterprise.com"
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none ${inputStyle}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Area of Interest
                    </label>
                    <select
                      value={contactForm.service}
                      onChange={(e) => setContactForm({ ...contactForm, service: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none ${inputStyle}`}
                    >
                      <option value="Luxury Brand & Web">Luxury Brand & Web Ecosystem</option>
                      <option value="Full-Stack React App">Full-Stack React Application</option>
                      <option value="Private Horology & Goods">Private Horology & Limited Goods</option>
                      <option value="UI/UX Design System">Enterprise UI/UX Design System</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Project Brief or Inquiry
                    </label>
                    <textarea
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Share your objectives, timeline, or bespoke requirements..."
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none resize-none ${inputStyle}`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-600 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 hover:brightness-110 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Dispatch Inquiry</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          7. FOOTER
      ========================================== */}
      <footer className="border-t border-amber-500/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="font-serif text-lg font-bold tracking-wide text-amber-400">
              LUMINA STUDIO
            </span>
          </div>

          <div className={`flex flex-wrap justify-center gap-6 text-xs font-medium ${mutedText}`}>
            <button onClick={() => scrollToSection('home')} className="hover:text-amber-400">
              Overview
            </button>
            <button onClick={() => scrollToSection('showcase')} className="hover:text-amber-400">
              Storefront
            </button>
            <button onClick={() => scrollToSection('hub')} className="hover:text-amber-400">
              Productivity Hub
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="hover:text-amber-400">
              Portfolio
            </button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-amber-400">
              Concierge
            </button>
          </div>

          <p className={`text-xs ${mutedText}`}>
            © 2026 Lumina Studio & Atelier. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ==========================================
          MODAL 1: PRODUCT QUICK-VIEW MODAL
      ========================================== */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className={`max-w-xl w-full rounded-3xl overflow-hidden border relative ${cardSurface}`}>
            <button
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#070B19]/80 backdrop-blur-md border border-white/15 text-slate-200 hover:text-amber-400"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-60 w-full overflow-hidden border-b border-amber-500/20 bg-[#070B19]">
              <SafeImage
                src={quickViewProduct.image}
                alt={quickViewProduct.title}
                fallback={FALLBACK_IMAGES.product}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E162E] via-transparent to-black/30" />
              <span className="absolute bottom-4 left-6 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#070B19]/85 text-amber-300 border border-amber-400/40">
                {quickViewProduct.badge}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    {quickViewProduct.category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold mt-1">{quickViewProduct.title}</h3>
                </div>
                <p className="font-serif text-2xl font-bold text-amber-400">
                  ${quickViewProduct.price.toLocaleString()}
                </p>
              </div>

              <p className={`text-sm leading-relaxed mb-5 ${mutedText}`}>{quickViewProduct.description}</p>

              <div className="space-y-2 mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Included Specifications
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {quickViewProduct.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-xs font-medium">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={() => setQuickViewProduct(null)}
                  className="px-5 py-3 rounded-xl border border-slate-700 text-xs font-semibold"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    addToCart(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-bold text-xs"
                >
                  Add to Shopping Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          MODAL 2: PORTFOLIO CASE STUDY MODAL
      ========================================== */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className={`max-w-xl w-full rounded-3xl overflow-hidden border relative ${cardSurface}`}>
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#070B19]/80 backdrop-blur-md border border-white/15 text-slate-200 hover:text-amber-400"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-56 w-full overflow-hidden border-b border-amber-500/20 bg-[#070B19]">
              <SafeImage
                src={selectedProject.image}
                alt={selectedProject.title}
                fallback={FALLBACK_IMAGES.portfolio}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E162E] via-black/25 to-transparent" />
            </div>

            <div className="p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                {selectedProject.client} • {selectedProject.year}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-1">{selectedProject.title}</h3>

              <div className="my-5 p-4 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider font-semibold">Verified Impact</span>
                <span className="font-serif text-lg font-bold text-amber-400">{selectedProject.metrics}</span>
              </div>

              <p className={`text-sm leading-relaxed mb-6 ${mutedText}`}>{selectedProject.summary}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => {
                  setSelectedProject(null);
                  scrollToSection('contact');
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-bold text-sm"
              >
                Commission Similar Architecture
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==========================================
          MODAL 2: PORTFOLIO CASE STUDY MODAL
      ========================================== */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className={`max-w-xl w-full rounded-3xl p-6 sm:p-8 border relative ${cardSurface}`}>
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-800/70 text-slate-200 hover:text-amber-400"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              {selectedProject.client} • {selectedProject.year}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-1">{selectedProject.title}</h3>

            <div className="my-5 p-4 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-semibold">Verified Impact</span>
              <span className="font-serif text-lg font-bold text-amber-400">{selectedProject.metrics}</span>
            </div>

            <p className={`text-sm leading-relaxed mb-6 ${mutedText}`}>{selectedProject.summary}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              onClick={() => {
                setSelectedProject(null);
                scrollToSection('contact');
              }}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-bold text-sm"
            >
              Commission Similar Architecture
            </button>
          </div>
        </div>
      )}

      {/* ==========================================
          DRAWER: SLIDE-OVER SHOPPING CART
      ========================================== */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
          <div className={`w-full max-w-md h-full flex flex-col justify-between p-6 border-l ${cardSurface}`}>
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-amber-500/20">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                <h3 className="font-serif text-xl font-bold">Your Atelier Bag ({totalCartItems})</h3>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="p-2 rounded-full hover:bg-slate-800/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto py-5 space-y-4">
              {checkoutSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-2xl font-bold">Acquisition Confirmed</h4>
                  <p className={`text-sm ${mutedText}`}>
                    Preparing your encrypted receipt and priority dispatch dossier...
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6">
                  <ShoppingBag className="w-12 h-12 text-slate-600 mb-3" />
                  <p className="font-serif text-lg font-semibold">Your bag is currently empty</p>
                  <p className={`text-xs mt-1 ${mutedText}`}>
                    Explore our curated luxury goods and digital services to add items.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                      darkMode ? 'bg-[#080D1F] border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        fallback={FALLBACK_IMAGES.product}
                        className="w-12 h-12 rounded-xl object-cover border border-amber-500/25 shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="font-serif font-bold text-sm truncate">{item.title}</h4>
                        <span className="text-xs text-amber-400 font-semibold">
                          ${(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateCartQuantity(item.id, -1)}
                        className="p-1.5 rounded-lg border border-slate-700 hover:border-amber-400"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, 1)}
                        className="p-1.5 rounded-lg border border-slate-700 hover:border-amber-400"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-400 ml-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Checkout Summary Footer */}
            {cart.length > 0 && !checkoutSuccess && (
              <div className="pt-4 border-t border-amber-500/20 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className={mutedText}>Complimentary Insured Courier</span>
                    <span className="text-emerald-400 font-medium">Included</span>
                  </div>
                  <div className="flex justify-between text-base font-bold pt-1">
                    <span>Total Valuation</span>
                    <span className="font-serif text-xl text-amber-400">
                      ${cartSubtotal.toLocaleString()}.00
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-600 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 hover:brightness-110 transition-all"
                >
                  Complete Acquisition
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}