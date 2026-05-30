import { useState, useEffect, createContext, useContext } from "react";

// ─── Context ──────────────────────────────────────────────────────────────────
const ShopContext = createContext();
const useShop = () => useContext(ShopContext);

// ─── Data ─────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { id: 1, name: "Fashion",      icon: "👗", color: "#FFE4EC" },
  { id: 2, name: "Beauty",       icon: "💄", color: "#FFF0E0" },
  { id: 3, name: "Electronics",  icon: "📱", color: "#E8F0FF" },
  { id: 4, name: "Home",         icon: "🏠", color: "#E8FFE8" },
  { id: 5, name: "Grocery",      icon: "🛒", color: "#FFF8E0" },
  { id: 6, name: "Mobiles",      icon: "📲", color: "#F0E8FF" },
  { id: 7, name: "Kids",         icon: "🧸", color: "#FFE8F8" },
  { id: 8, name: "Footwear",     icon: "👟", color: "#E8FFFF" },
  { id: 9, name: "Accessories",  icon: "👜", color: "#FFF0F8" },
];

const PRODUCTS = [
  { id:1,  name:"Floral Kurti Set",      category:"Fashion",     price:599,  mrp:1299, rating:4.2, reviews:1842, img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=80", brand:"FabIndia" },
  { id:2,  name:"Men's Casual Shirt",    category:"Fashion",     price:449,  mrp:899,  rating:4.0, reviews:923,  img:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=80", brand:"Arrow" },
  { id:3,  name:"Wireless Earbuds",      category:"Electronics", price:1299, mrp:2999, rating:4.5, reviews:3210, img:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80", brand:"boAt" },
  { id:4,  name:"Matte Lipstick Set",    category:"Beauty",      price:299,  mrp:599,  rating:4.3, reviews:5420, img:"https://images.unsplash.com/photo-1586495777744-4e6232bf70e1?w=400&q=80", brand:"Lakme" },
  { id:5,  name:"Sports Running Shoes",  category:"Footwear",    price:899,  mrp:1999, rating:4.1, reviews:2100, img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80", brand:"Puma" },
  { id:6,  name:"Smart Watch",           category:"Electronics", price:1999, mrp:4999, rating:4.4, reviews:1567, img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", brand:"Noise" },
  { id:7,  name:"Backpack 30L",          category:"Accessories", price:799,  mrp:1599, rating:4.2, reviews:876,  img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80", brand:"Wildcraft" },
  { id:8,  name:"Cotton Bed Sheet",      category:"Home",        price:499,  mrp:999,  rating:4.0, reviews:2340, img:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80", brand:"Bombay Dyeing" },
  { id:9,  name:"Kids T-Shirt Pack",     category:"Kids",        price:349,  mrp:699,  rating:4.3, reviews:1123, img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", brand:"H&M Kids" },
  { id:10, name:"Face Serum 30ml",       category:"Beauty",      price:449,  mrp:899,  rating:4.6, reviews:7890, img:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80", brand:"Minimalist" },
  { id:11, name:"Slim Fit Jeans",        category:"Fashion",     price:699,  mrp:1499, rating:4.1, reviews:3421, img:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80", brand:"Levis" },
  { id:12, name:"Bluetooth Speaker",     category:"Electronics", price:1499, mrp:2999, rating:4.3, reviews:2034, img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80", brand:"JBL" },
];

const BANNERS = [
  { id:1, title:"Mega Fashion Sale",    sub:"Up to 70% off on Kurtis & more",  img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80" },
  { id:2, title:"Electronics Bonanza", sub:"Best deals on gadgets & more",     img:"https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=800&q=80" },
  { id:3, title:"Beauty Fest",         sub:"Premium brands at half price",     img:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80" },
];

// ─── Shared UI ────────────────────────────────────────────────────────────────
const Stars = ({ rating }) => (
  <span style={{ color:"#f5a623", fontSize:13 }}>
    {"★".repeat(Math.floor(rating))}{"☆".repeat(5-Math.floor(rating))}
  </span>
);

const Toast = ({ msg, onDone }) => {
  useEffect(() => { const t = setTimeout(onDone, 2200); return () => clearTimeout(t); }, []);
  return (
    <div style={{
      position:"fixed", bottom:88, left:"50%", transform:"translateX(-50%)",
      background:"#222", color:"#fff", padding:"10px 22px", borderRadius:30,
      fontSize:13, zIndex:9999, whiteSpace:"nowrap",
      boxShadow:"0 4px 20px rgba(0,0,0,0.3)", animation:"fadeUp .3s ease"
    }}>{msg}</div>
  );
};

// ─── Context Provider ─────────────────────────────────────────────────────────
function ShopProvider({ children }) {
  const [cart,            setCart]            = useState([]);
  const [wishlist,        setWishlist]        = useState([]);
  const [toast,           setToast]           = useState(null);
  const [page,            setPageRaw]         = useState("home");
  const [user,            setUser]            = useState(null);
  const [searchQ,         setSearchQ]         = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filterCat,       setFilterCat]       = useState("All");

  // Always scroll to top on page change
  const setPage = (p) => { setPageRaw(p); window.scrollTo({ top:0, behavior:"smooth" }); };

  const showToast = (msg) => setToast(msg);

  const addToCart = (product) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      return ex
        ? prev.map(i => i.id === product.id ? { ...i, qty: i.qty+1 } : i)
        : [...prev, { ...product, qty:1 }];
    });
    showToast("Added to cart! 🛒");
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, delta) =>
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty+delta) } : i));

  const toggleWishlist = (product) => {
    if (wishlist.find(i => i.id === product.id)) {
      setWishlist(prev => prev.filter(i => i.id !== product.id));
      showToast("Removed from wishlist");
    } else {
      setWishlist(prev => [...prev, product]);
      showToast("Added to wishlist ❤️");
    }
  };

  const isWishlisted = (id) => wishlist.some(i => i.id === id);
  const cartCount    = cart.reduce((s,i) => s + i.qty, 0);

  return (
    <ShopContext.Provider value={{
      cart, wishlist, page, setPage, user, setUser,
      searchQ, setSearchQ, selectedProduct, setSelectedProduct,
      filterCat, setFilterCat,
      addToCart, removeFromCart, updateQty,
      toggleWishlist, isWishlisted, cartCount,
    }}>
      {children}
      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
    </ShopContext.Provider>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const { page, setPage, cartCount, wishlist, searchQ, setSearchQ, user } = useShop();

  const navBtn = (label, icon, target) => (
    <button key={target} onClick={() => setPage(target)} style={{
      background: page === target ? "#F9E8F9" : "transparent",
      border:"none", cursor:"pointer", padding:"6px 12px", borderRadius:8,
      fontSize:13, color: page === target ? "#9F2089" : "#555",
      fontWeight: page === target ? 700 : 400,
    }}>{icon} {label}</button>
  );

  return (
    <header style={{
      position:"sticky", top:0, zIndex:200,
      background:"#fff", borderBottom:"1px solid #F0E0F0",
      boxShadow:"0 2px 12px rgba(159,32,137,0.08)",
    }}>
      {/* Main bar */}
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px", height:64, display:"flex", alignItems:"center", gap:16 }}>
        {/* Logo */}
        <div onClick={() => setPage("home")} style={{ cursor:"pointer", minWidth:110, fontFamily:"Georgia,serif", fontSize:22, fontWeight:700, color:"#9F2089" }}>
          Shop<span style={{ color:"#F43397" }}>Ease</span>
        </div>

        {/* Search */}
        <div style={{ flex:1, maxWidth:560, display:"flex", borderRadius:10, overflow:"hidden", border:"1.5px solid #E5E7EB" }}>
          <input
            value={searchQ}
            onChange={e => setSearchQ(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") setPage("products"); }}
            placeholder="Search for products, brands and more…"
            style={{ flex:1, border:"none", outline:"none", padding:"0 14px", fontSize:14, background:"#FAFAFA" }}
          />
          <button onClick={() => setPage("products")} style={{
            background:"#9F2089", color:"#fff", border:"none",
            padding:"0 18px", cursor:"pointer", fontSize:14, fontWeight:600,
          }}>Search</button>
        </div>

        {/* Right icons */}
        <div style={{ display:"flex", alignItems:"center", gap:6, marginLeft:"auto" }}>
          {navBtn("Home",     "🏠", "home")}
          {navBtn("Products", "🛍️", "products")}
          {navBtn("About",    "ℹ️",  "about")}
          {navBtn("Contact",  "📞", "contact")}

          {/* Wishlist */}
          <button onClick={() => setPage("wishlist")} style={{
            position:"relative", background:"transparent", border:"none",
            cursor:"pointer", fontSize:20, padding:"4px 8px",
          }}>
            ❤️
            {wishlist.length > 0 && <span style={{ position:"absolute", top:0, right:0, background:"#F43397", color:"#fff", borderRadius:"50%", fontSize:9, width:14, height:14, display:"flex", alignItems:"center", justifyContent:"center" }}>{wishlist.length}</span>}
          </button>

          {/* Cart */}
          <button onClick={() => setPage("cart")} style={{
            position:"relative", background:"transparent", border:"none",
            cursor:"pointer", fontSize:20, padding:"4px 8px",
          }}>
            🛒
            {cartCount > 0 && <span style={{ position:"absolute", top:0, right:0, background:"#9F2089", color:"#fff", borderRadius:"50%", fontSize:9, width:14, height:14, display:"flex", alignItems:"center", justifyContent:"center" }}>{cartCount}</span>}
          </button>

          {/* Login / Profile */}
          <button onClick={() => setPage(user ? "profile" : "login")} style={{
            background:"#9F2089", color:"#fff", border:"none", borderRadius:8,
            padding:"7px 14px", cursor:"pointer", fontSize:13, fontWeight:600,
          }}>{user ? `Hi, ${user.name.split(" ")[0]}` : "Login"}</button>
        </div>
      </div>

      {/* Category bar */}
      <div style={{ background:"#F9F1F9", borderTop:"1px solid #EDD9ED" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px", display:"flex", gap:2, overflowX:"auto" }}>
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => { setFilterCat(c.name); setPage("products"); }} style={{
              background:"none", border:"none", cursor:"pointer",
              padding:"8px 14px", fontSize:12.5, color:"#555", whiteSpace:"nowrap", fontWeight:500,
            }}>{c.icon} {c.name}</button>
          ))}
        </div>
      </div>
    </header>
  );
}

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, setPage, setSelectedProduct } = useShop();
  const [hovered, setHovered] = useState(false);
  const disc = Math.round((1 - product.price / product.mrp) * 100);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => { setSelectedProduct(product); setPage("detail"); }}
      style={{
        background:"#fff", borderRadius:16, overflow:"hidden",
        border:"1px solid #F0E0F0", cursor:"pointer",
        transform: hovered ? "translateY(-5px)" : "none",
        boxShadow: hovered ? "0 16px 40px rgba(159,32,137,0.14)" : "0 2px 8px rgba(0,0,0,0.06)",
        transition:"all 0.25s ease",
      }}
    >
      <div style={{ position:"relative", height:220, overflow:"hidden" }}>
        <img src={product.img} alt={product.name} style={{
          width:"100%", height:"100%", objectFit:"cover",
          transform: hovered ? "scale(1.06)" : "scale(1)", transition:"transform .3s ease",
        }} />
        <span style={{ position:"absolute", top:8, left:8, background:"#9F2089", color:"#fff", padding:"3px 8px", borderRadius:6, fontSize:11, fontWeight:700 }}>{disc}% off</span>
        <button
          onClick={e => { e.stopPropagation(); toggleWishlist(product); }}
          style={{ position:"absolute", top:8, right:8, background:"#fff", border:"none", borderRadius:"50%", width:32, height:32, cursor:"pointer", fontSize:15, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 2px 8px rgba(0,0,0,0.15)" }}
        >{isWishlisted(product.id) ? "❤️" : "🤍"}</button>
      </div>
      <div style={{ padding:"12px 14px 14px" }}>
        <p style={{ fontSize:11, color:"#9F2089", fontWeight:600, margin:"0 0 3px", textTransform:"uppercase" }}>{product.brand}</p>
        <p style={{ fontSize:14, color:"#222", fontWeight:500, margin:"0 0 6px", lineHeight:1.3 }}>{product.name}</p>
        <div style={{ display:"flex", alignItems:"center", gap:4, marginBottom:8 }}>
          <Stars rating={product.rating} />
          <span style={{ fontSize:11, color:"#888" }}>({product.reviews.toLocaleString()})</span>
        </div>
        <div style={{ display:"flex", alignItems:"baseline", gap:6, marginBottom:10 }}>
          <span style={{ fontSize:16, fontWeight:700, color:"#222" }}>₹{product.price}</span>
          <span style={{ fontSize:12, color:"#999", textDecoration:"line-through" }}>₹{product.mrp}</span>
        </div>
        <button
          onClick={e => { e.stopPropagation(); addToCart(product); }}
          style={{ width:"100%", background:"linear-gradient(90deg,#9F2089,#F43397)", color:"#fff", border:"none", borderRadius:10, height:38, fontSize:13, fontWeight:600, cursor:"pointer" }}
        >Add to Cart</button>
      </div>
    </div>
  );
}

// ─── Hero Slider ──────────────────────────────────────────────────────────────
function HeroSlider() {
  const { setPage } = useShop();
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i+1) % BANNERS.length), 4000);
    return () => clearInterval(t);
  }, []);
  const b = BANNERS[idx];

  return (
    <div style={{ borderRadius:20, overflow:"hidden", marginBottom:36, position:"relative", height:320 }}>
      <img src={b.img} alt={b.title} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
      <div style={{ position:"absolute", inset:0, background:"linear-gradient(to right,rgba(0,0,0,.72) 0%,rgba(0,0,0,.1) 100%)", display:"flex", flexDirection:"column", justifyContent:"center", padding:"0 52px" }}>
        <p style={{ color:"#F43397", fontSize:13, fontWeight:700, textTransform:"uppercase", letterSpacing:2, margin:"0 0 8px" }}>Special Offer</p>
        <h2 style={{ color:"#fff", fontSize:32, fontWeight:800, margin:"0 0 8px", lineHeight:1.2 }}>{b.title}</h2>
        <p style={{ color:"rgba(255,255,255,.85)", fontSize:15, margin:"0 0 20px" }}>{b.sub}</p>
        <button onClick={() => setPage("products")} style={{ background:"#F43397", color:"#fff", border:"none", borderRadius:10, padding:"11px 28px", fontSize:14, fontWeight:700, cursor:"pointer", width:"fit-content" }}>
          Shop Now →
        </button>
      </div>
      <div style={{ position:"absolute", bottom:14, left:"50%", transform:"translateX(-50%)", display:"flex", gap:6 }}>
        {BANNERS.map((_,i) => (
          <div key={i} onClick={() => setIdx(i)} style={{ width:i===idx?22:7, height:7, borderRadius:4, background:i===idx?"#F43397":"rgba(255,255,255,.6)", cursor:"pointer", transition:"all .3s" }} />
        ))}
      </div>
    </div>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage() {
  const { setPage, setFilterCat } = useShop();
  return (
    <div style={{ maxWidth:1280, margin:"0 auto", padding:"24px 24px 80px" }}>
      <HeroSlider />

      {/* Categories */}
      <section style={{ marginBottom:40 }}>
        <h2 style={{ fontSize:20, fontWeight:700, color:"#222", marginBottom:20 }}>Shop by Category</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(9,1fr)", gap:12 }}>
          {CATEGORIES.map(c => (
            <div key={c.id} onClick={() => { setFilterCat(c.name); setPage("products"); }}
              style={{ background:c.color, borderRadius:16, padding:"18px 8px", textAlign:"center", cursor:"pointer", border:"1px solid rgba(0,0,0,0.05)", transition:"transform .2s" }}
              onMouseEnter={e => e.currentTarget.style.transform="translateY(-3px)"}
              onMouseLeave={e => e.currentTarget.style.transform="none"}
            >
              <div style={{ fontSize:28, marginBottom:6 }}>{c.icon}</div>
              <p style={{ fontSize:11.5, fontWeight:600, color:"#333", margin:0 }}>{c.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Flash sale */}
      <div style={{ background:"linear-gradient(90deg,#9F2089,#F43397)", borderRadius:16, padding:"18px 28px", marginBottom:36, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div>
          <p style={{ color:"rgba(255,255,255,.8)", fontSize:12, margin:"0 0 4px", textTransform:"uppercase", letterSpacing:1 }}>Limited Time</p>
          <h3 style={{ color:"#fff", fontSize:22, fontWeight:800, margin:0 }}>⚡ Flash Sale — Extra 20% Off</h3>
        </div>
        <button onClick={() => setPage("products")} style={{ background:"#fff", color:"#9F2089", border:"none", borderRadius:10, padding:"10px 24px", fontSize:13, fontWeight:700, cursor:"pointer" }}>View Deals</button>
      </div>

      {/* Trending Products */}
      <section style={{ marginBottom:40 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
          <h2 style={{ fontSize:20, fontWeight:700, color:"#222", margin:0 }}>Trending Products</h2>
          <button onClick={() => setPage("products")} style={{ background:"none", border:"1.5px solid #9F2089", color:"#9F2089", borderRadius:8, padding:"6px 16px", fontSize:13, fontWeight:600, cursor:"pointer" }}>See All</button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
          {PRODUCTS.slice(0,8).map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Trust badges */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20, background:"#F9F1F9", borderRadius:20, padding:28 }}>
        {[
          { icon:"🚚", title:"Free Delivery",    sub:"On orders above ₹499" },
          { icon:"↩️", title:"Easy Returns",     sub:"7-day return policy" },
          { icon:"🔒", title:"Secure Payment",   sub:"100% safe checkout" },
          { icon:"✅", title:"Genuine Products", sub:"Verified sellers only" },
        ].map(t => (
          <div key={t.title} style={{ textAlign:"center" }}>
            <div style={{ fontSize:28, marginBottom:6 }}>{t.icon}</div>
            <p style={{ fontSize:13, fontWeight:700, color:"#222", margin:"0 0 2px" }}>{t.title}</p>
            <p style={{ fontSize:12, color:"#888", margin:0 }}>{t.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PRODUCTS PAGE ────────────────────────────────────────────────────────────
function ProductsPage() {
  const { searchQ, filterCat, setFilterCat } = useShop();
  const [sort, setSort]           = useState("popular");
  const [maxPrice, setMaxPrice]   = useState(5000);
  const [minRating, setMinRating] = useState(0);

  const filtered = PRODUCTS
    .filter(p => {
      const q = searchQ.toLowerCase();
      return (
        (!searchQ || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)) &&
        (filterCat === "All" || p.category === filterCat) &&
        p.price <= maxPrice &&
        p.rating >= minRating
      );
    })
    .sort((a,b) => {
      if (sort === "price_low")  return a.price - b.price;
      if (sort === "price_high") return b.price - a.price;
      if (sort === "rating")     return b.rating - a.rating;
      return b.reviews - a.reviews;
    });

  return (
    <div style={{ maxWidth:1280, margin:"0 auto", padding:"24px 24px 80px", display:"flex", gap:24 }}>
      {/* Sidebar */}
      <aside style={{ width:240, flexShrink:0 }}>
        <div style={{ background:"#fff", borderRadius:16, border:"1px solid #F0E0F0", padding:20, position:"sticky", top:148 }}>
          <h3 style={{ fontSize:15, fontWeight:700, color:"#222", margin:"0 0 16px" }}>Filters</h3>

          <p style={{ fontSize:11, fontWeight:700, color:"#9F2089", textTransform:"uppercase", margin:"0 0 8px", letterSpacing:.5 }}>Category</p>
          {["All", ...CATEGORIES.map(c => c.name)].map(cat => (
            <label key={cat} style={{ display:"flex", alignItems:"center", gap:8, padding:"4px 0", cursor:"pointer" }}>
              <input type="radio" name="cat" checked={filterCat===cat} onChange={() => setFilterCat(cat)} style={{ accentColor:"#9F2089" }} />
              <span style={{ fontSize:13, color:filterCat===cat?"#9F2089":"#555", fontWeight:filterCat===cat?700:400 }}>{cat}</span>
            </label>
          ))}

          <p style={{ fontSize:11, fontWeight:700, color:"#9F2089", textTransform:"uppercase", margin:"16px 0 8px", letterSpacing:.5 }}>Max Price</p>
          <input type="range" min={0} max={5000} step={100} value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} style={{ width:"100%", accentColor:"#9F2089" }} />
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"#888" }}><span>₹0</span><span>₹{maxPrice}</span></div>

          <p style={{ fontSize:11, fontWeight:700, color:"#9F2089", textTransform:"uppercase", margin:"16px 0 8px", letterSpacing:.5 }}>Min Rating</p>
          {[0,3,4].map(r => (
            <label key={r} style={{ display:"flex", alignItems:"center", gap:8, padding:"4px 0", cursor:"pointer" }}>
              <input type="radio" name="rating" checked={minRating===r} onChange={() => setMinRating(r)} style={{ accentColor:"#9F2089" }} />
              <span style={{ fontSize:13, color:"#555" }}>{r===0?"All":`${r}★ & above`}</span>
            </label>
          ))}
        </div>
      </aside>

      {/* Grid */}
      <div style={{ flex:1 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <p style={{ fontSize:14, color:"#888", margin:0 }}>Showing <strong>{filtered.length}</strong> products</p>
          <select value={sort} onChange={e => setSort(e.target.value)} style={{ border:"1.5px solid #E5E7EB", borderRadius:8, padding:"7px 12px", fontSize:13, color:"#333", outline:"none" }}>
            <option value="popular">Most Popular</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
        {filtered.length === 0
          ? <div style={{ textAlign:"center", padding:"60px 0", color:"#888" }}><div style={{ fontSize:48, marginBottom:12 }}>🔍</div><p>No products found. Try adjusting filters.</p></div>
          : <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
        }
      </div>
    </div>
  );
}

// ─── PRODUCT DETAIL PAGE ──────────────────────────────────────────────────────
function DetailPage() {
  const { selectedProduct:p, addToCart, toggleWishlist, isWishlisted, setPage } = useShop();
  if (!p) { setPage("products"); return null; }
  const disc = Math.round((1 - p.price / p.mrp) * 100);

  return (
    <div style={{ maxWidth:1280, margin:"0 auto", padding:"24px 24px 80px" }}>
      <button onClick={() => setPage("products")} style={{ background:"none", border:"none", cursor:"pointer", fontSize:13, color:"#9F2089", fontWeight:600, marginBottom:20, padding:0 }}>← Back to Products</button>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48 }}>
        {/* Image */}
        <div style={{ borderRadius:24, overflow:"hidden", height:480, background:"#F9F1F9" }}>
          <img src={p.img} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
        </div>

        {/* Info */}
        <div>
          <p style={{ color:"#9F2089", fontSize:13, fontWeight:700, textTransform:"uppercase", marginBottom:4 }}>{p.brand}</p>
          <h1 style={{ fontSize:26, fontWeight:800, color:"#222", marginBottom:12 }}>{p.name}</h1>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16 }}>
            <span style={{ background:"#9F2089", color:"#fff", padding:"3px 8px", borderRadius:6, fontSize:13, fontWeight:700 }}>{p.rating} ★</span>
            <span style={{ fontSize:13, color:"#888" }}>{p.reviews.toLocaleString()} ratings</span>
          </div>
          <div style={{ borderTop:"1px solid #F0E0F0", borderBottom:"1px solid #F0E0F0", padding:"16px 0", marginBottom:20 }}>
            <p style={{ fontSize:13, color:"#9F2089", fontWeight:700, margin:"0 0 6px" }}>{disc}% off — Limited time deal</p>
            <div style={{ display:"flex", alignItems:"baseline", gap:10 }}>
              <span style={{ fontSize:32, fontWeight:800, color:"#222" }}>₹{p.price}</span>
              <span style={{ fontSize:16, color:"#999", textDecoration:"line-through" }}>₹{p.mrp}</span>
            </div>
            <p style={{ fontSize:12, color:"#888", margin:"4px 0 0" }}>Inclusive of all taxes. Free delivery above ₹499.</p>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:24 }}>
            {["7-day Return","Genuine Product","Free Delivery"].map(f => (
              <div key={f} style={{ background:"#F9F1F9", borderRadius:10, padding:"10px 8px", textAlign:"center", fontSize:12, fontWeight:600, color:"#9F2089" }}>✓ {f}</div>
            ))}
          </div>

          <div style={{ display:"flex", gap:12, marginBottom:12 }}>
            <button onClick={() => { addToCart(p); setPage("cart"); }} style={{ flex:1, background:"linear-gradient(90deg,#9F2089,#F43397)", color:"#fff", border:"none", borderRadius:12, height:50, fontSize:15, fontWeight:700, cursor:"pointer" }}>Buy Now</button>
            <button onClick={() => addToCart(p)} style={{ flex:1, background:"#fff", color:"#9F2089", border:"2px solid #9F2089", borderRadius:12, height:50, fontSize:15, fontWeight:700, cursor:"pointer" }}>Add to Cart</button>
          </div>
          <button onClick={() => toggleWishlist(p)} style={{ width:"100%", background:isWishlisted(p.id)?"#FFF0F8":"#F9F9F9", color:isWishlisted(p.id)?"#F43397":"#888", border:"1.5px solid #E5E7EB", borderRadius:12, height:44, fontSize:14, fontWeight:600, cursor:"pointer" }}>
            {isWishlisted(p.id) ? "❤️ Wishlisted" : "🤍 Add to Wishlist"}
          </button>

          {/* Reviews */}
          <div style={{ marginTop:32 }}>
            <h3 style={{ fontSize:16, fontWeight:700, color:"#222", marginBottom:12 }}>Customer Reviews</h3>
            {[
              { name:"Priya S.", rating:5, txt:"Excellent quality! Exactly as described. Fast delivery." },
              { name:"Rahul M.", rating:4, txt:"Good product, worth the price. Packaging was great." },
            ].map((r,i) => (
              <div key={i} style={{ background:"#F9F1F9", borderRadius:12, padding:14, marginBottom:10 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                  <span style={{ fontWeight:700, fontSize:13 }}>{r.name}</span>
                  <Stars rating={r.rating} />
                </div>
                <p style={{ fontSize:13, color:"#555", margin:0 }}>{r.txt}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CART PAGE ────────────────────────────────────────────────────────────────
function CartPage() {
  const { cart, removeFromCart, updateQty, setPage } = useShop();
  const subtotal = cart.reduce((s,i) => s + i.price*i.qty, 0);
  const shipping  = subtotal >= 499 ? 0 : 49;
  const tax       = Math.round(subtotal * 0.05);
  const total     = subtotal + shipping + tax;

  if (cart.length === 0) return (
    <div style={{ maxWidth:500, margin:"80px auto", textAlign:"center", padding:"0 24px" }}>
      <div style={{ fontSize:64, marginBottom:16 }}>🛒</div>
      <h2 style={{ fontSize:22, fontWeight:700, color:"#222", marginBottom:8 }}>Your cart is empty</h2>
      <p style={{ color:"#888", marginBottom:24 }}>Add items to your cart to checkout</p>
      <button onClick={() => setPage("products")} style={{ background:"linear-gradient(90deg,#9F2089,#F43397)", color:"#fff", border:"none", borderRadius:12, padding:"12px 32px", fontSize:15, fontWeight:700, cursor:"pointer" }}>Shop Now</button>
    </div>
  );

  return (
    <div style={{ maxWidth:1280, margin:"0 auto", padding:"24px 24px 80px", display:"flex", gap:24, alignItems:"flex-start" }}>
      {/* Items */}
      <div style={{ flex:1 }}>
        <h2 style={{ fontSize:20, fontWeight:700, color:"#222", marginBottom:20 }}>Cart ({cart.length} items)</h2>
        {cart.map(item => (
          <div key={item.id} style={{ background:"#fff", borderRadius:16, border:"1px solid #F0E0F0", padding:20, display:"flex", gap:16, marginBottom:16 }}>
            <img src={item.img} alt={item.name} style={{ width:100, height:100, borderRadius:12, objectFit:"cover", flexShrink:0 }} />
            <div style={{ flex:1 }}>
              <p style={{ fontSize:11, color:"#9F2089", fontWeight:700, margin:"0 0 3px", textTransform:"uppercase" }}>{item.brand}</p>
              <p style={{ fontSize:14, fontWeight:600, color:"#222", margin:"0 0 6px" }}>{item.name}</p>
              <p style={{ fontSize:16, fontWeight:700, color:"#222", margin:"0 0 12px" }}>₹{item.price}</p>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <button onClick={() => updateQty(item.id,-1)} style={{ width:32, height:32, border:"1.5px solid #E5E7EB", borderRadius:8, background:"#fff", cursor:"pointer", fontSize:16, fontWeight:700 }}>−</button>
                <span style={{ fontSize:15, fontWeight:700, minWidth:24, textAlign:"center" }}>{item.qty}</span>
                <button onClick={() => updateQty(item.id,+1)} style={{ width:32, height:32, border:"1.5px solid #E5E7EB", borderRadius:8, background:"#fff", cursor:"pointer", fontSize:16, fontWeight:700 }}>+</button>
                <button onClick={() => removeFromCart(item.id)} style={{ marginLeft:12, background:"none", border:"none", cursor:"pointer", fontSize:12, color:"#F43397", fontWeight:600 }}>Remove</button>
              </div>
            </div>
            <div><p style={{ fontSize:16, fontWeight:800, color:"#222" }}>₹{item.price*item.qty}</p></div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div style={{ width:320, background:"#fff", borderRadius:16, border:"1px solid #F0E0F0", padding:24, position:"sticky", top:148 }}>
        <h3 style={{ fontSize:16, fontWeight:700, color:"#222", marginBottom:16 }}>Order Summary</h3>
        {[
          { label:"Subtotal", val:`₹${subtotal}` },
          { label:"Shipping", val: shipping===0 ? "FREE" : `₹${shipping}` },
          { label:"Tax (5%)", val:`₹${tax}` },
        ].map(r => (
          <div key={r.label} style={{ display:"flex", justifyContent:"space-between", marginBottom:10, fontSize:14, color:"#555" }}>
            <span>{r.label}</span>
            <span style={{ fontWeight:600, color:r.val==="FREE"?"#2ecc71":"#222" }}>{r.val}</span>
          </div>
        ))}
        <div style={{ borderTop:"1.5px solid #F0E0F0", marginTop:12, paddingTop:12, display:"flex", justifyContent:"space-between" }}>
          <span style={{ fontWeight:700, fontSize:16 }}>Total</span>
          <span style={{ fontWeight:800, fontSize:18, color:"#9F2089" }}>₹{total}</span>
        </div>
        {shipping > 0 && <p style={{ fontSize:11, color:"#F43397", marginTop:8 }}>Add ₹{499-subtotal} more for free shipping!</p>}
        <button style={{ width:"100%", background:"linear-gradient(90deg,#9F2089,#F43397)", color:"#fff", border:"none", borderRadius:12, height:50, fontSize:15, fontWeight:700, cursor:"pointer", marginTop:16 }}>
          Proceed to Checkout →
        </button>
      </div>
    </div>
  );
}

// ─── WISHLIST PAGE ────────────────────────────────────────────────────────────
function WishlistPage() {
  const { wishlist, setPage } = useShop();
  if (wishlist.length === 0) return (
    <div style={{ maxWidth:500, margin:"80px auto", textAlign:"center", padding:"0 24px" }}>
      <div style={{ fontSize:64, marginBottom:16 }}>❤️</div>
      <h2 style={{ fontSize:22, fontWeight:700, color:"#222", marginBottom:8 }}>Your wishlist is empty</h2>
      <p style={{ color:"#888", marginBottom:24 }}>Save items you love to your wishlist</p>
      <button onClick={() => setPage("products")} style={{ background:"linear-gradient(90deg,#9F2089,#F43397)", color:"#fff", border:"none", borderRadius:12, padding:"12px 32px", fontSize:15, fontWeight:700, cursor:"pointer" }}>Explore Products</button>
    </div>
  );
  return (
    <div style={{ maxWidth:1280, margin:"0 auto", padding:"24px 24px 80px" }}>
      <h2 style={{ fontSize:20, fontWeight:700, color:"#222", marginBottom:20 }}>My Wishlist ({wishlist.length})</h2>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
        {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

// ─── LOGIN / SIGNUP PAGE ──────────────────────────────────────────────────────
function LoginPage() {
  const { setPage, setUser } = useShop();
  const [mode, setMode]   = useState("login");
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass]   = useState("");
  const [err, setErr]     = useState("");

  const handle = () => {
    if (!email || !pass || (mode==="signup" && !name)) { setErr("Please fill all fields."); return; }
    setUser({ name: name || email.split("@")[0], email });
    setPage("profile");
  };

  return (
    <div style={{ minHeight:"60vh", display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div style={{ background:"#fff", borderRadius:24, border:"1px solid #F0E0F0", padding:40, width:400, boxShadow:"0 8px 32px rgba(159,32,137,0.08)" }}>
        <div style={{ textAlign:"center", marginBottom:28 }}>
          <h1 style={{ fontFamily:"Georgia,serif", fontSize:24, color:"#9F2089", margin:"0 0 6px" }}>ShopEase</h1>
          <p style={{ color:"#888", fontSize:14 }}>{mode==="login"?"Welcome back!":"Create your account"}</p>
        </div>
        {mode==="signup" && <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full Name" style={{ display:"block", width:"100%", border:"1.5px solid #E5E7EB", borderRadius:10, padding:"12px 14px", fontSize:14, marginBottom:12, boxSizing:"border-box", outline:"none" }} />}
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address" type="email" style={{ display:"block", width:"100%", border:"1.5px solid #E5E7EB", borderRadius:10, padding:"12px 14px", fontSize:14, marginBottom:12, boxSizing:"border-box", outline:"none" }} />
        <input value={pass} onChange={e=>setPass(e.target.value)} placeholder="Password" type="password" style={{ display:"block", width:"100%", border:"1.5px solid #E5E7EB", borderRadius:10, padding:"12px 14px", fontSize:14, marginBottom:4, boxSizing:"border-box", outline:"none" }} />
        {err && <p style={{ color:"#F43397", fontSize:12, marginBottom:8 }}>{err}</p>}
        <button onClick={handle} style={{ display:"block", width:"100%", background:"linear-gradient(90deg,#9F2089,#F43397)", color:"#fff", border:"none", borderRadius:12, height:48, fontSize:15, fontWeight:700, cursor:"pointer", marginTop:16, marginBottom:16 }}>
          {mode==="login"?"Login":"Create Account"}
        </button>
        <p style={{ textAlign:"center", fontSize:13, color:"#888" }}>
          {mode==="login"?"Don't have an account? ":"Already have one? "}
          <span onClick={() => { setMode(mode==="login"?"signup":"login"); setErr(""); }} style={{ color:"#9F2089", fontWeight:700, cursor:"pointer" }}>
            {mode==="login"?"Sign Up":"Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

// ─── PROFILE PAGE ─────────────────────────────────────────────────────────────
function ProfilePage() {
  const { user, setUser, setPage, cart, wishlist } = useShop();
  const [tab, setTab] = useState("orders");
  if (!user) { setPage("login"); return null; }

  const tabs = [
    { id:"orders",    label:"My Orders",   icon:"📦" },
    { id:"wishlist",  label:"Wishlist",     icon:"❤️" },
    { id:"addresses", label:"Addresses",   icon:"📍" },
    { id:"settings",  label:"Settings",    icon:"⚙️" },
  ];

  return (
    <div style={{ maxWidth:1280, margin:"0 auto", padding:"24px 24px 80px", display:"flex", gap:24, alignItems:"flex-start" }}>
      {/* Sidebar */}
      <aside style={{ width:260, flexShrink:0 }}>
        <div style={{ background:"#fff", borderRadius:20, border:"1px solid #F0E0F0", padding:24, marginBottom:16 }}>
          <div style={{ width:60, height:60, borderRadius:"50%", background:"linear-gradient(135deg,#9F2089,#F43397)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:22, fontWeight:800, marginBottom:12 }}>{user.name[0].toUpperCase()}</div>
          <p style={{ fontWeight:700, fontSize:16, color:"#222", margin:"0 0 2px" }}>{user.name}</p>
          <p style={{ fontSize:13, color:"#888", margin:0 }}>{user.email}</p>
        </div>
        <div style={{ background:"#fff", borderRadius:20, border:"1px solid #F0E0F0", padding:12 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ width:"100%", display:"flex", alignItems:"center", gap:10, background:tab===t.id?"#F9E8F9":"none", border:"none", borderRadius:10, padding:"11px 14px", cursor:"pointer", fontSize:13, fontWeight:tab===t.id?700:500, color:tab===t.id?"#9F2089":"#555", textAlign:"left" }}>{t.icon} {t.label}</button>
          ))}
          <button onClick={() => { setUser(null); setPage("home"); }} style={{ width:"100%", display:"flex", alignItems:"center", gap:10, background:"none", border:"none", borderRadius:10, padding:"11px 14px", cursor:"pointer", fontSize:13, color:"#F43397", fontWeight:600, textAlign:"left" }}>🚪 Logout</button>
        </div>
      </aside>

      {/* Content */}
      <div style={{ flex:1 }}>
        {tab==="orders" && (
          <div>
            <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>My Orders</h2>
            {cart.length===0
              ? <div style={{ textAlign:"center", padding:40, background:"#fff", borderRadius:16, border:"1px solid #F0E0F0" }}>
                  <div style={{ fontSize:40, marginBottom:12 }}>📦</div>
                  <p style={{ color:"#888" }}>No orders yet.</p>
                  <button onClick={() => setPage("products")} style={{ background:"linear-gradient(90deg,#9F2089,#F43397)", color:"#fff", border:"none", borderRadius:10, padding:"10px 24px", fontSize:13, fontWeight:700, cursor:"pointer", marginTop:12 }}>Shop Now</button>
                </div>
              : cart.map(item => (
                  <div key={item.id} style={{ background:"#fff", borderRadius:16, border:"1px solid #F0E0F0", padding:20, display:"flex", gap:16, marginBottom:12 }}>
                    <img src={item.img} alt={item.name} style={{ width:80, height:80, borderRadius:10, objectFit:"cover" }} />
                    <div style={{ flex:1 }}>
                      <p style={{ fontWeight:700, fontSize:14, color:"#222", margin:"0 0 4px" }}>{item.name}</p>
                      <p style={{ fontSize:13, color:"#888", margin:"0 0 6px" }}>Qty: {item.qty}</p>
                      <span style={{ background:"#E8FFE8", color:"#27ae60", padding:"3px 10px", borderRadius:6, fontSize:11, fontWeight:700 }}>In Cart</span>
                    </div>
                    <p style={{ fontWeight:800, fontSize:15, color:"#222" }}>₹{item.price*item.qty}</p>
                  </div>
                ))
            }
          </div>
        )}
        {tab==="wishlist" && (
          <div>
            <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>My Wishlist ({wishlist.length})</h2>
            {wishlist.length===0
              ? <div style={{ textAlign:"center", padding:40, background:"#fff", borderRadius:16, border:"1px solid #F0E0F0" }}><div style={{ fontSize:40, marginBottom:12 }}>❤️</div><p style={{ color:"#888" }}>Nothing saved yet.</p></div>
              : <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>{wishlist.map(p => <ProductCard key={p.id} product={p} />)}</div>
            }
          </div>
        )}
        {tab==="addresses" && (
          <div>
            <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>Saved Addresses</h2>
            <div style={{ background:"#fff", borderRadius:16, border:"1.5px dashed #E5E7EB", padding:32, textAlign:"center", cursor:"pointer" }}>
              <div style={{ fontSize:32, marginBottom:8 }}>➕</div>
              <p style={{ color:"#9F2089", fontWeight:700, fontSize:14 }}>Add New Address</p>
            </div>
          </div>
        )}
        {tab==="settings" && (
          <div>
            <h2 style={{ fontSize:20, fontWeight:700, marginBottom:20 }}>Account Settings</h2>
            <div style={{ background:"#fff", borderRadius:16, border:"1px solid #F0E0F0", padding:24 }}>
              {["Full Name","Email","Phone Number"].map(f => (
                <div key={f} style={{ marginBottom:20 }}>
                  <label style={{ fontSize:12, fontWeight:700, color:"#9F2089", textTransform:"uppercase", letterSpacing:.5 }}>{f}</label>
                  <input defaultValue={f==="Full Name"?user.name:f==="Email"?user.email:""} placeholder={`Enter ${f}`} style={{ display:"block", width:"100%", border:"1.5px solid #E5E7EB", borderRadius:10, padding:"11px 14px", fontSize:14, marginTop:6, boxSizing:"border-box", outline:"none" }} />
                </div>
              ))}
              <button style={{ background:"linear-gradient(90deg,#9F2089,#F43397)", color:"#fff", border:"none", borderRadius:12, padding:"11px 28px", fontSize:14, fontWeight:700, cursor:"pointer" }}>Save Changes</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ABOUT PAGE ───────────────────────────────────────────────────────────────
function AboutPage() {
  const { setPage } = useShop();
  const stats = [
    { label:"Happy Customers", val:"2M+" },
    { label:"Orders Delivered", val:"10M+" },
    { label:"Products Listed",  val:"500K+" },
    { label:"Cities Served",    val:"800+" },
  ];
  const team = [
    { name:"Ananya Sharma",  role:"CEO & Co-founder",      emoji:"👩‍💼" },
    { name:"Rajesh Patel",   role:"CTO",                   emoji:"👨‍💻" },
    { name:"Meera Iyer",     role:"Head of Design",        emoji:"👩‍🎨" },
    { name:"Vikram Singh",   role:"Head of Operations",    emoji:"👨‍🔧" },
  ];
  return (
    <div style={{ maxWidth:1280, margin:"0 auto", padding:"40px 24px 80px" }}>
      {/* Hero */}
      <div style={{ background:"linear-gradient(135deg,#9F2089,#F43397)", borderRadius:24, padding:"60px 48px", marginBottom:56, color:"#fff", textAlign:"center" }}>
        <h1 style={{ fontSize:40, fontWeight:800, margin:"0 0 12px" }}>About ShopEase</h1>
        <p style={{ fontSize:17, opacity:.9, maxWidth:600, margin:"0 auto 24px" }}>India's most trusted shopping platform — making great products accessible and affordable for everyone.</p>
        <button onClick={() => setPage("products")} style={{ background:"#fff", color:"#9F2089", border:"none", borderRadius:12, padding:"12px 32px", fontSize:15, fontWeight:700, cursor:"pointer" }}>Start Shopping</button>
      </div>

      {/* Mission */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:40, marginBottom:56, alignItems:"center" }}>
        <div>
          <h2 style={{ fontSize:28, fontWeight:800, color:"#222", marginBottom:16 }}>Our Mission</h2>
          <p style={{ fontSize:15, color:"#555", lineHeight:1.8, marginBottom:16 }}>ShopEase was founded with a simple goal — to make quality products affordable for every Indian household. We connect millions of suppliers with buyers across the country.</p>
          <p style={{ fontSize:15, color:"#555", lineHeight:1.8 }}>From fashion to electronics, beauty to home essentials — we bring it all at the best prices with the fastest delivery.</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          {["Fast Delivery","Affordable Prices","Trusted Sellers","Easy Returns"].map((w,i) => (
            <div key={w} style={{ background:"#F9F1F9", borderRadius:16, padding:20, textAlign:"center" }}>
              <div style={{ fontSize:28, marginBottom:8 }}>{["🚚","💰","🛡️","↩️"][i]}</div>
              <p style={{ fontSize:13, fontWeight:700, color:"#9F2089", margin:0 }}>{w}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={{ background:"#1a0a1a", borderRadius:24, padding:"40px 48px", marginBottom:56 }}>
        <h2 style={{ fontSize:24, fontWeight:800, color:"#fff", textAlign:"center", marginBottom:32 }}>Our Numbers Speak</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:24 }}>
          {stats.map(s => (
            <div key={s.label} style={{ textAlign:"center" }}>
              <p style={{ fontSize:36, fontWeight:800, color:"#F43397", margin:"0 0 6px" }}>{s.val}</p>
              <p style={{ fontSize:14, color:"#ccc", margin:0 }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div>
        <h2 style={{ fontSize:24, fontWeight:800, color:"#222", textAlign:"center", marginBottom:32 }}>Meet the Team</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:24 }}>
          {team.map(m => (
            <div key={m.name} style={{ background:"#fff", borderRadius:20, border:"1px solid #F0E0F0", padding:28, textAlign:"center" }}>
              <div style={{ width:64, height:64, borderRadius:"50%", background:"linear-gradient(135deg,#9F2089,#F43397)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, margin:"0 auto 14px" }}>{m.emoji}</div>
              <p style={{ fontWeight:700, fontSize:15, color:"#222", margin:"0 0 4px" }}>{m.name}</p>
              <p style={{ fontSize:13, color:"#888", margin:0 }}>{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CONTACT PAGE ─────────────────────────────────────────────────────────────
function ContactPage() {
  const [form, setForm]       = useState({ name:"", email:"", subject:"", msg:"" });
  const [submitted, setSubmit] = useState(false);

  const update = (k,v) => setForm(f => ({ ...f, [k]:v }));
  const send   = () => { if (form.name && form.email && form.msg) setSubmit(true); };

  const socials = [
    {
      label:"Instagram",
      handle:"@shopease.in",
      link:"https://instagram.com/shopease.in",
      color:"#E1306C",
      bg:"#FFF0F5",
      icon:(
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E1306C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#E1306C" stroke="none"/>
        </svg>
      ),
    },
    {
      label:"WhatsApp",
      handle:"+91 98765 43210",
      link:"https://wa.me/919876543210",
      color:"#25D366",
      bg:"#F0FFF5",
      icon:(
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#25D366">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.535 5.856L.057 23.428a.5.5 0 0 0 .614.614l5.572-1.478A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.887 0-3.655-.5-5.18-1.375l-.37-.215-3.84 1.018 1.018-3.84-.215-.37A9.938 9.938 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
        </svg>
      ),
    },
    {
      label:"Facebook",
      handle:"ShopEase India",
      link:"https://facebook.com/shopease",
      color:"#1877F2",
      bg:"#EEF4FF",
      icon:(
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#1877F2">
          <path d="M22.676 0H1.324C.593 0 0 .593 0 1.324v21.352C0 23.408.593 24 1.324 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.324V1.324C24 .593 23.407 0 22.676 0"/>
        </svg>
      ),
    },
    {
      label:"Twitter / X",
      handle:"@ShopEase_IN",
      link:"https://twitter.com/shopease_in",
      color:"#000",
      bg:"#F5F5F5",
      icon:(
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#000">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
  ];

  return (
    <div style={{ maxWidth:1280, margin:"0 auto", padding:"40px 24px 80px" }}>
      <div style={{ textAlign:"center", marginBottom:48 }}>
        <h1 style={{ fontSize:34, fontWeight:800, color:"#222", margin:"0 0 10px" }}>Get in Touch</h1>
        <p style={{ fontSize:16, color:"#888" }}>We'd love to hear from you. Our team typically responds within 24 hours.</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:40 }}>
        {/* Form */}
        <div style={{ background:"#fff", borderRadius:24, border:"1px solid #F0E0F0", padding:36 }}>
          <h2 style={{ fontSize:20, fontWeight:700, color:"#222", marginBottom:24 }}>Send us a Message</h2>
          {submitted ? (
            <div style={{ textAlign:"center", padding:"40px 0" }}>
              <div style={{ fontSize:48, marginBottom:12 }}>✅</div>
              <h3 style={{ fontSize:18, fontWeight:700, color:"#222", marginBottom:8 }}>Message Sent!</h3>
              <p style={{ color:"#888" }}>We'll get back to you within 24 hours.</p>
              <button onClick={() => setSubmit(false)} style={{ background:"#9F2089", color:"#fff", border:"none", borderRadius:10, padding:"10px 24px", fontSize:13, fontWeight:700, cursor:"pointer", marginTop:16 }}>Send Another</button>
            </div>
          ) : (
            <div>
              {[["name","Full Name","text"],["email","Email Address","email"],["subject","Subject","text"]].map(([k,ph,t]) => (
                <div key={k} style={{ marginBottom:16 }}>
                  <label style={{ fontSize:12, fontWeight:700, color:"#9F2089", textTransform:"uppercase", letterSpacing:.5, display:"block", marginBottom:6 }}>{ph}</label>
                  <input type={t} value={form[k]} onChange={e => update(k,e.target.value)} placeholder={`Enter your ${ph.toLowerCase()}`}
                    style={{ width:"100%", border:"1.5px solid #E5E7EB", borderRadius:10, padding:"12px 14px", fontSize:14, boxSizing:"border-box", outline:"none" }} />
                </div>
              ))}
              <div style={{ marginBottom:20 }}>
                <label style={{ fontSize:12, fontWeight:700, color:"#9F2089", textTransform:"uppercase", letterSpacing:.5, display:"block", marginBottom:6 }}>Message</label>
                <textarea value={form.msg} onChange={e => update("msg",e.target.value)} placeholder="Write your message here…" rows={5}
                  style={{ width:"100%", border:"1.5px solid #E5E7EB", borderRadius:10, padding:"12px 14px", fontSize:14, boxSizing:"border-box", outline:"none", resize:"vertical" }} />
              </div>
              <button onClick={send} style={{ width:"100%", background:"linear-gradient(90deg,#9F2089,#F43397)", color:"#fff", border:"none", borderRadius:12, height:48, fontSize:15, fontWeight:700, cursor:"pointer" }}>
                Send Message →
              </button>
            </div>
          )}
        </div>

        {/* Right: info + social */}
        <div>
          {/* Contact info */}
          <div style={{ background:"#fff", borderRadius:24, border:"1px solid #F0E0F0", padding:32, marginBottom:24 }}>
            <h2 style={{ fontSize:20, fontWeight:700, color:"#222", marginBottom:20 }}>Contact Info</h2>
            {[
              { icon:"📍", label:"Address",   val:"ShopEase HQ, vuyyuru,vijayawada 560034, India" },
              { icon:"📞", label:"Phone",     val:"+91 8367528514" },
              { icon:"✉️", label:"Email",     val:"support@shopease.in" },
              { icon:"🕐", label:"Hours",     val:"Mon–Sat, 9:00 AM – 6:00 PM IST" },
            ].map(c => (
              <div key={c.label} style={{ display:"flex", gap:14, marginBottom:16, alignItems:"flex-start" }}>
                <span style={{ fontSize:20, marginTop:2 }}>{c.icon}</span>
                <div>
                  <p style={{ fontSize:11, fontWeight:700, color:"#9F2089", textTransform:"uppercase", letterSpacing:.5, margin:"0 0 2px" }}>{c.label}</p>
                  <p style={{ fontSize:14, color:"#555", margin:0 }}>{c.val}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div style={{ background:"#fff", borderRadius:24, border:"1px solid #F0E0F0", padding:32 }}>
            <h2 style={{ fontSize:20, fontWeight:700, color:"#222", marginBottom:20 }}>Follow & Message Us</h2>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              {socials.map(s => (
                <a key={s.label} href={s.link} target="_blank" rel="noopener noreferrer" style={{ display:"flex", alignItems:"center", gap:12, background:s.bg, borderRadius:14, padding:"14px 16px", textDecoration:"none", border:`1px solid ${s.color}22`, transition:"transform .2s" }}
                  onMouseEnter={e => e.currentTarget.style.transform="translateY(-2px)"}
                  onMouseLeave={e => e.currentTarget.style.transform="none"}
                >
                  {s.icon}
                  <div>
                    <p style={{ fontSize:12, fontWeight:700, color:s.color, margin:"0 0 1px" }}>{s.label}</p>
                    <p style={{ fontSize:11, color:"#666", margin:0 }}>{s.handle}</p>
                  </div>
                </a>
              ))}
            </div>
            <div style={{ marginTop:16, background:"#F0FFF5", borderRadius:14, padding:"14px 16px", border:"1px solid #25D36622" }}>
              <p style={{ fontSize:13, fontWeight:600, color:"#25D366", margin:"0 0 4px" }}>💬 Quick Support via WhatsApp</p>
              <p style={{ fontSize:12, color:"#555", margin:0 }}>Chat with us directly for instant help on orders, returns, and more!</p>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" style={{ display:"inline-block", marginTop:10, background:"#25D366", color:"#fff", borderRadius:10, padding:"8px 20px", fontSize:13, fontWeight:700, textDecoration:"none" }}>
                Open WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const { setPage } = useShop();

  const navLink = (label, target) => (
    <p key={label} onClick={() => setPage(target)} style={{ fontSize:13, color:"#999", margin:"0 0 8px", cursor:"pointer" }}
      onMouseEnter={e => e.currentTarget.style.color="#F43397"}
      onMouseLeave={e => e.currentTarget.style.color="#999"}
    >{label}</p>
  );

  return (
    <footer style={{ background:"#1a0a1a", color:"#ccc", padding:"48px 0 24px" }}>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:40, marginBottom:40 }}>
          <div>
            <h2 style={{ fontFamily:"Georgia,serif", fontSize:26, color:"#F43397", margin:"0 0 12px" }}>ShopEase</h2>
            <p style={{ fontSize:13, lineHeight:1.7, color:"#999" }}>India's trusted online shopping platform. Millions of products, great prices, fast delivery.</p>
            {/* Social icons in footer */}
            <div style={{ display:"flex", gap:10, marginTop:16 }}>
              <a href="https://instagram.com/shopease.in" target="_blank" rel="noopener noreferrer" style={{ background:"#2a1a2a", borderRadius:8, width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", textDecoration:"none", fontSize:16 }}>📸</a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" style={{ background:"#2a1a2a", borderRadius:8, width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", textDecoration:"none", fontSize:16 }}>💬</a>
              <a href="https://facebook.com/shopease" target="_blank" rel="noopener noreferrer" style={{ background:"#2a1a2a", borderRadius:8, width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", textDecoration:"none", fontSize:16 }}>📘</a>
              <a href="https://twitter.com/shopease_in" target="_blank" rel="noopener noreferrer" style={{ background:"#2a1a2a", borderRadius:8, width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", textDecoration:"none", fontSize:16 }}>🐦</a>
            </div>
          </div>

          <div>
            <h4 style={{ color:"#fff", fontSize:14, fontWeight:700, marginBottom:14 }}>Navigate</h4>
            {navLink("Home",     "home")}
            {navLink("Products", "products")}
            {navLink("About Us", "about")}
            {navLink("Contact",  "contact")}
          </div>

          <div>
            <h4 style={{ color:"#fff", fontSize:14, fontWeight:700, marginBottom:14 }}>My Account</h4>
            {navLink("Login / Sign Up", "login")}
            {navLink("My Cart",        "cart")}
            {navLink("My Wishlist",    "wishlist")}
            {navLink("My Profile",     "profile")}
          </div>

          <div>
            <h4 style={{ color:"#fff", fontSize:14, fontWeight:700, marginBottom:14 }}>Support</h4>
            <p style={{ fontSize:13, color:"#999", margin:"0 0 8px" }}>📞 +91 98765 43210</p>
            <p style={{ fontSize:13, color:"#999", margin:"0 0 8px" }}>✉️ support@shopease.in</p>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" style={{ display:"inline-flex", alignItems:"center", gap:6, background:"#25D36622", color:"#25D366", border:"1px solid #25D36655", borderRadius:8, padding:"6px 12px", fontSize:12, fontWeight:700, textDecoration:"none", marginTop:6 }}>
              💬 WhatsApp Us
            </a>
          </div>
        </div>

        <div style={{ borderTop:"1px solid #2a1a2a", paddingTop:20, display:"flex", justifyContent:"space-between", fontSize:12, color:"#555" }}>
          <span>© 2025 ShopEase. All Rights Reserved.</span>
          <span>Made with ❤️ in India</span>
        </div>
      </div>
    </footer>
  );
}

// ─── MOBILE BOTTOM NAV ────────────────────────────────────────────────────────
function MobileBottomNav() {
  const { page, setPage, cartCount, wishlist, user } = useShop();
  const items = [
    { icon:"🏠", label:"Home",     p:"home" },
    { icon:"🛍️", label:"Products", p:"products" },
    { icon:"❤️", label:"Wishlist", p:"wishlist", badge:wishlist.length },
    { icon:"🛒", label:"Cart",     p:"cart",     badge:cartCount },
    { icon:"👤", label:"Account",  p: user ? "profile" : "login" },
  ];
  return (
    <nav style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:200, background:"#fff", borderTop:"1px solid #F0E0F0", height:64, display:"flex" }}>
      {items.map(item => (
        <button key={item.p} onClick={() => setPage(item.p)} style={{
          flex:1, background:"none", border:"none", cursor:"pointer",
          display:"flex", flexDirection:"column", alignItems:"center",
          justifyContent:"center", gap:3, position:"relative",
          color: page===item.p ? "#9F2089" : "#888",
        }}>
          <span style={{ fontSize:18 }}>{item.icon}</span>
          <span style={{ fontSize:10, fontWeight:page===item.p?700:400 }}>{item.label}</span>
          {item.badge > 0 && (
            <span style={{ position:"absolute", top:8, left:"55%", background:"#F43397", color:"#fff", borderRadius:"50%", fontSize:8, width:14, height:14, display:"flex", alignItems:"center", justifyContent:"center" }}>{item.badge}</span>
          )}
        </button>
      ))}
    </nav>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────
function App() {
  const { page } = useShop();

  const pages = {
    home:     <HomePage />,
    products: <ProductsPage />,
    detail:   <DetailPage />,
    cart:     <CartPage />,
    wishlist: <WishlistPage />,
    login:    <LoginPage />,
    profile:  <ProfilePage />,
    about:    <AboutPage />,
    contact:  <ContactPage />,
  };

  return (
    <div style={{ minHeight:"100vh", background:"#F8F8F8", fontFamily:"'Segoe UI',system-ui,sans-serif", paddingBottom:64 }}>
      <style>{`
        @keyframes fadeUp {
          from { opacity:0; transform:translateX(-50%) translateY(10px); }
          to   { opacity:1; transform:translateX(-50%) translateY(0); }
        }
        * { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width:6px; height:6px; }
        ::-webkit-scrollbar-thumb { background:#ddd; border-radius:3px; }
        input, select, button, textarea { font-family:inherit; }
        a { color:inherit; }
      `}</style>
      <Navbar />
      <main>{pages[page] || <HomePage />}</main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}

export default function Root() {
  return <ShopProvider><App /></ShopProvider>;
}
