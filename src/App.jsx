import React,{useMemo,useState,useEffect}from'react';import{Routes,Route,Link,useLocation}from'react-router-dom';import{ArrowRight,ArrowUpRight,Heart,ShoppingBag,Search,Menu as MenuIcon,X,Plus,Minus,CheckCircle2,ChevronDown,LayoutDashboard,Package,ClipboardList,Users,TrendingUp,IndianRupee,Boxes,Download,SlidersHorizontal,Star,Mail,Filter,Eye,AlertCircle,RefreshCw}from'lucide-react';import{products,money}from'./data';
const Instagram=({size=18,...props})=><svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;
const API='http://localhost:5000/api';
function Header({count}){const[open,setOpen]=useState(false);const loc=useLocation();React.useEffect(()=>setOpen(false),[loc]);return <><div className="announcement">COMPLIMENTARY SHIPPING ON ORDERS OVER ₹4,000 <span>DISCOVER THE NEW SEASON ↗</span></div><header className="header"><Link to="/" className="wordmark">ATELIER <i>NOVA</i><small>CONSIDERED EVERYDAY</small></Link><button className="mobile-toggle" onClick={()=>setOpen(!open)}>{open?<X/>:<MenuIcon/>}</button><nav className={open?'nav open':'nav'}><a href="/#new">New arrivals</a><a href="/#shop">Shop all</a><a href="/#story">Our story</a><a href="/#journal">Journal</a><Link to="/admin" className="admin-link">Studio <ArrowUpRight size={13}/></Link><a href="/#shop" className="bag-link"><ShoppingBag size={16}/> Bag ({count})</a></nav></header></>}
function Footer(){return <footer className="footer"><div className="footer-top"><div><Link to="/" className="wordmark footer-logo">ATELIER <i>NOVA</i><small>CONSIDERED EVERYDAY</small></Link><p>Pieces to wear on repeat. Designed around ease, made for real life.</p><div className="social"><Instagram/> Pinterest ↗</div></div><div><b>Explore</b><a href="/#shop">Shop all</a><a href="/#new">New arrivals</a><a href="/#story">Our story</a><a href="/#journal">Journal</a></div><div><b>Client care</b><a href="#">Shipping & returns</a><a href="#">Size guide</a><a href="#">Care guide</a><a href="#">Contact us</a></div><div><b>Visit the studio</b><p>12, Design District<br/>Ahmedabad, Gujarat, India</p><p>hello@ateliernova.in<br/>+91 98765 43210</p></div></div><div className="footer-bottom"><span>© 2025 ATELIER NOVA. All rights reserved.</span><span>Privacy · Terms · Instagram</span></div></footer>}
function ProductCard({p,add,wish,wished,quick}){return <article className="product-card"><div className="product-photo"><img src={p.image} alt={p.name}/><span className="product-tag">{p.tag}</span><button className={'heart '+(wished?'hearted':'')} onClick={()=>wish(p.id)} aria-label="Add to wishlist"><Heart size={17} fill={wished?'currentColor':'none'}/></button><button className="quick-add" onClick={()=>quick(p)}>QUICK ADD <Plus size={13}/></button></div><div className="product-info"><div><h3>{p.name}</h3><small>{p.colour} · {p.category}</small></div><b>{money(p.price)}</b></div>{p.oldPrice&&<div className="old-price">{money(p.oldPrice)} <span>— SAVE {Math.round((1-p.price/p.oldPrice)*100)}%</span></div>}</article>}
function Home(){const[cart,setCart]=useState([]),[wish,setWish]=useState([]),[cat,setCat]=useState('All'),[query,setQuery]=useState(''),[sort,setSort]=useState('Featured'),[modal,setModal]=useState(null),[size,setSize]=useState(''),[drawer,setDrawer]=useState(false),[notice,setNotice]=useState(''),[email,setEmail]=useState('');const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+x.price*x.qty,0);const filtered=useMemo(()=>{let a=products.filter(p=>(cat==='All'||p.category===cat)&&(p.name+' '+p.desc).toLowerCase().includes(query.toLowerCase()));if(sort==='Price: low to high')a.sort((x,y)=>x.price-y.price);if(sort==='Price: high to low')a.sort((x,y)=>y.price-x.price);return a},[cat,query,sort]);function add(p,s){setCart(a=>{let key=p.id+'-'+(s||p.sizes[0]);let old=a.find(x=>x.key===key);return old?a.map(x=>x.key===key?{...x,qty:x.qty+1}:x):[...a,{...p,key,size:s||p.sizes[0],qty:1}]});setModal(null);setDrawer(true)}function change(key,d){setCart(a=>a.map(x=>x.key===key?{...x,qty:x.qty+d}:x).filter(x=>x.qty>0))}async function checkout(){try{await fetch(API+'/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({customerName:'Website guest',items:cart.map(x=>({productId:x.id,name:x.name,price:x.price,qty:x.qty,size:x.size})),total})})}catch{}setCart([]);setDrawer(false);setNotice('Your demo order enquiry has been received. Our team will contact you to confirm.')}async function subscribe(e){e.preventDefault();try{await fetch(API+'/newsletter',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email})})}catch{}setEmail('');setNotice('You’re on the list. Look out for a note from us.')}return <><Header count={count}/><main><section className="hero"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=90" alt="Fashion campaign"/><div className="hero-overlay"></div><div className="hero-copy"><span className="eyebrow">THE NEW SEASON / 01</span><h1>Less, but<br/><em>better.</em></h1><p>A considered wardrobe of modern essentials. Thoughtful details, effortless silhouettes, made to move with you.</p><a href="#shop" className="hero-btn">EXPLORE THE COLLECTION <ArrowUpRight size={16}/></a></div><div className="hero-side-note">A NEW PERSPECTIVE ON EVERYDAY DRESSING — 2025</div><div className="hero-counter">01 <span>/</span> 03</div></section>
<section className="intro-strip"><span>DESIGNED WITH INTENTION</span><p>Good clothes make getting dressed feel like the easiest part of your day.</p><a href="#story">THE NOVA POINT OF VIEW ↗</a></section>
<section className="collection-section section" id="new"><div className="section-head"><div><span className="eyebrow dark">THE LATEST EDIT</span><h2>New things.<br/><em>Same easy feeling.</em></h2></div><a href="#shop" className="text-link">SHOP NEW ARRIVALS <ArrowRight/></a></div><div className="collection-grid"><a className="collection-card collection-large" href="#shop"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85"/><span>01 / THE EVERYDAY EDIT</span><b>Made for<br/>every day <ArrowUpRight/></b></a><a className="collection-card" href="#shop"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85"/><span>02 / SOFT STRUCTURE</span><b>Ease, in<br/>every detail <ArrowUpRight/></b></a><a className="collection-card" href="#shop"><img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85"/><span>03 / THE FINISHING TOUCH</span><b>Little things,<br/>lasting impact <ArrowUpRight/></b></a></div></section>
<section className="shop-section section" id="shop"><div className="section-head"><div><span className="eyebrow dark">A FEW GOOD FAVOURITES</span><h2>Pieces to <em>keep close.</em></h2></div><p>Thoughtfully chosen. Easy to wear.<br/>Made to become your favourites.</p></div><div className="shop-toolbar"><div className="filters">{['All','Clothing','Accessories'].map(x=><button className={cat===x?'active':''} onClick={()=>setCat(x)}>{x}</button>)}</div><div className="shop-controls"><label><Search/><input placeholder="Search pieces..." value={query} onChange={e=>setQuery(e.target.value)}/></label><select value={sort} onChange={e=>setSort(e.target.value)}><option>Featured</option><option>Price: low to high</option><option>Price: high to low</option></select></div></div><div className="product-grid">{filtered.map(p=><ProductCard key={p.id} p={p} add={add} wish={id=>setWish(a=>a.includes(id)?a.filter(x=>x!==id):[...a,id])} wished={wish.includes(p.id)} quick={p=>{setModal(p);setSize(p.sizes[0])}}/>)}</div><div className="shop-foot"><span>Showing {filtered.length} of {products.length} considered pieces</span><span>FREE SHIPPING ON ORDERS OVER ₹4,000</span></div></section>
<section className="brand-story section" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85"/><span>THE NOVA STUDIO / AHMEDABAD</span></div><div className="story-copy"><span className="eyebrow dark">A LITTLE ABOUT US</span><h2>Buy less.<br/><em>Choose with care.</em></h2><p>ATELIER NOVA began with a simple thought: a wardrobe doesn't need to be bigger to feel more like you. We create and curate versatile pieces with clean lines, considered materials and details that earn their place.</p><p>Our point of view is quiet, not ordinary. Familiar, with a fresh perspective.</p><a href="#journal" className="text-link">READ OUR STORY <ArrowUpRight/></a><div className="signature">The Nova team</div></div></section>
<section className="quote-section"><span>THE NOVA NOTE</span><blockquote>“Style is not about having more.<br/><em>It’s about knowing what feels right.”</em></blockquote><small>ON GETTING DRESSED, AND EVERYTHING ELSE.</small></section>
<section className="journal-section section" id="journal"><div className="section-head"><div><span className="eyebrow dark">NOTES FROM THE STUDIO</span><h2>A slower kind<br/>of <em>style story.</em></h2></div><a className="text-link" href="#journal">VISIT THE JOURNAL <ArrowRight/></a></div><div className="journal-grid"><article><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85"/><small>STYLE NOTES · 5 MIN READ</small><h3>Building a wardrobe that works harder</h3><a href="#shop">READ MORE ↗</a></article><article><img src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=900&q=85"/><small>THE DETAILS · 3 MIN READ</small><h3>Why the little details matter</h3><a href="#shop">READ MORE ↗</a></article><article><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=85"/><small>IN THE STUDIO · 4 MIN READ</small><h3>Behind the edit: fewer, better pieces</h3><a href="#shop">READ MORE ↗</a></article></div></section>
<section className="newsletter"><div><span className="eyebrow dark">A NOTE, NOW AND THEN</span><h2>Good things, <em>in your inbox.</em></h2><p>First looks, thoughtful edits and a little inspiration. Never noise.</p></div><form onSubmit={subscribe}><input type="email" required placeholder="Your email address" value={email} onChange={e=>setEmail(e.target.value)}/><button>JOIN THE LIST <ArrowUpRight/></button></form></section></main><Footer/>
{modal&&<div className="modal-backdrop" onClick={()=>setModal(null)}><div className="quick-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setModal(null)}><X/></button><img src={modal.image}/><div><span className="eyebrow dark">{modal.category} / {modal.tag}</span><h2>{modal.name}</h2><b>{money(modal.price)}</b><p>{modal.desc}</p><label>SELECT SIZE / OPTION<select value={size} onChange={e=>setSize(e.target.value)}>{modal.sizes.map(s=><option>{s}</option>)}</select></label><button className="add-btn" onClick={()=>add(modal,size)}>ADD TO BAG <ShoppingBag size={16}/></button><small>Demo product selection. Availability subject to confirmation.</small></div></div></div>}
{drawer&&<div className="drawer-backdrop" onClick={()=>setDrawer(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><h2>Your bag <small>({count})</small></h2><button onClick={()=>setDrawer(false)}><X/></button></div>{cart.length===0?<p className="empty">Your bag is taking a little breather.</p>:<>{cart.map(x=><div className="cart-row"><img src={x.image}/><div><b>{x.name}</b><small>{x.colour} · Size {x.size}</small><strong>{money(x.price)}</strong><div className="qty"><button onClick={()=>change(x.key,-1)}><Minus/></button>{x.qty}<button onClick={()=>change(x.key,1)}><Plus/></button></div></div></div>)}<div className="cart-total"><span>Subtotal</span><b>{money(total)}</b></div><p className="shipping-note">Shipping and taxes calculated at checkout.</p><button className="add-btn" onClick={checkout}>CONTINUE TO CHECKOUT <ArrowRight/></button><small className="demo-note">Demo checkout only — no payment is collected.</small></>}</aside></div>}
{notice&&<div className="toast"><CheckCircle2/>{notice}<button onClick={()=>setNotice('')}><X/></button></div>}</>}
function Admin(){
  const [tab, setTab] = useState('Overview');
  const [productsList, setProductsList] = useState(products);
  const [orders, setOrders] = useState([
    { id: '#AN-2084', name: 'Ananya Shah', email: 'ananya@example.com', items: [{ name: 'The Everyday Blazer', size: 'M', qty: 1, price: 4290 }], itemsText: 'Everyday Blazer · M (x1)', amount: 4290, status: 'Processing', time: '11:42 AM', payment: 'Paid (Card)' },
    { id: '#AN-2083', name: 'Rohan Mehta', email: 'rohan@example.com', items: [{ name: 'The Weekend Tote', size: 'One size', qty: 1, price: 2490 }], itemsText: 'Weekend Tote · One size (x1)', amount: 2490, status: 'Shipped', time: '10:28 AM', payment: 'Paid (UPI)' },
    { id: '#AN-2082', name: 'Mira Patel', email: 'mira@example.com', items: [{ name: 'Sculpted Knit Top', size: 'S', qty: 1, price: 1890 }], itemsText: 'Sculpted Knit Top · S (x1)', amount: 1890, status: 'Delivered', time: '09:54 AM', payment: 'Paid (Card)' },
    { id: '#AN-2081', name: 'Dev Joshi', email: 'dev@example.com', items: [{ name: 'Linen Co-ord Set', size: 'M', qty: 1, price: 4990 }], itemsText: 'Linen Co-ord Set · M (x1)', amount: 4990, status: 'Delivered', time: 'Yesterday', payment: 'Paid (NetBanking)' },
    { id: '#AN-2080', name: 'Priya Sharma', email: 'priya.s@gmail.com', items: [{ name: 'Straight-Leg Denim', size: '28', qty: 1, price: 3290 }, { name: 'Everyday Gold Hoops', size: 'One size', qty: 1, price: 1490 }], itemsText: 'Straight-Leg Denim · 28 + Gold Hoops', amount: 4780, status: 'Processing', time: 'Yesterday', payment: 'Paid (Card)' },
    { id: '#AN-2079', name: 'Kabir Sen', email: 'kabir.sen@studio.in', items: [{ name: 'Minimal Leather Crossbody', size: 'One size', qty: 1, price: 3590 }], itemsText: 'Leather Crossbody · Espresso (x1)', amount: 3590, status: 'Shipped', time: '2 days ago', payment: 'Paid (UPI)' },
    { id: '#AN-2078', name: 'Tara Verma', email: 'tara.v@outlook.com', items: [{ name: 'Soft Form Shirt', size: 'S', qty: 1, price: 2790 }], itemsText: 'Soft Form Shirt · S (x1)', amount: 2790, status: 'Delivered', time: '3 days ago', payment: 'Paid (Card)' },
    { id: '#AN-2077', name: 'Arjun Nambiar', email: 'arjun.n@gmail.com', items: [{ name: 'The Everyday Blazer', size: 'L', qty: 1, price: 4290 }], itemsText: 'Everyday Blazer · L (x1)', amount: 4290, status: 'Cancelled', time: '4 days ago', payment: 'Refunded' }
  ]);
  const [customers, setCustomers] = useState([
    { name: 'Ananya Shah', email: 'ananya@example.com', orders: 8, spent: 24890, segment: 'VIP', lastActive: 'Today', status: 'Active' },
    { name: 'Rohan Mehta', email: 'rohan@example.com', orders: 3, spent: 8420, segment: 'Regular', lastActive: 'Today', status: 'Active' },
    { name: 'Mira Patel', email: 'mira@example.com', orders: 5, spent: 14250, segment: 'Returning', lastActive: 'Yesterday', status: 'Active' },
    { name: 'Dev Joshi', email: 'dev@example.com', orders: 1, spent: 4990, segment: 'New', lastActive: 'Yesterday', status: 'Active' },
    { name: 'Priya Sharma', email: 'priya.s@gmail.com', orders: 4, spent: 12640, segment: 'Returning', lastActive: 'Yesterday', status: 'Active' },
    { name: 'Kabir Sen', email: 'kabir.sen@studio.in', orders: 2, spent: 7180, segment: 'Regular', lastActive: '2 days ago', status: 'Active' }
  ]);
  const [subscribers, setSubscribers] = useState([
    { email: 'ananya@example.com', date: '2025-11-20', source: 'Storefront Footer', status: 'Subscribed' },
    { email: 'priya.s@gmail.com', date: '2025-11-22', source: 'Checkout opt-in', status: 'Subscribed' },
    { email: 'mira.design@studio.in', date: '2025-11-23', source: 'Storefront Footer', status: 'Subscribed' },
    { email: 'style.curator@nova.in', date: '2025-11-24', source: 'Editorial popup', status: 'Subscribed' },
    { email: 'arjun.n@gmail.com', date: '2025-11-24', source: 'Storefront Footer', status: 'Subscribed' }
  ]);
  const [apiState, setApiState] = useState('Studio Demo Mode');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderSearch, setOrderSearch] = useState('');
  const [orderFilter, setOrderFilter] = useState('All');
  const [productSearch, setProductSearch] = useState('');
  const [productCat, setProductCat] = useState('All');
  const [inventorySearch, setInventorySearch] = useState('');
  const [inventoryFilter, setInventoryFilter] = useState('All');
  const [customerSearch, setCustomerSearch] = useState('');
  const [customerSegment, setCustomerSegment] = useState('All');
  const [chartRange, setChartRange] = useState('7d');
  const [adminToast, setAdminToast] = useState('');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProd, setNewProd] = useState({ name: '', category: 'Clothing', price: '', tag: 'New arrival', colour: 'Oat', stock: 10, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=85', desc: 'Crafted with intention and easy elegance.' });

  const notify = (msg) => {
    setAdminToast(msg);
    setTimeout(() => setAdminToast(m => m === msg ? '' : m), 3500);
  };

  const loadData = () => {
    fetch(API + '/orders')
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d) && d.length > 0) {
          const mapped = d.map((o, idx) => ({
            id: o._id ? `#AN-${o._id.slice(-4).toUpperCase()}` : `#AN-${2000 + idx}`,
            rawId: o._id,
            name: o.customerName || 'Website guest',
            email: 'guest@example.com',
            items: o.items || [],
            itemsText: o.items && o.items.length ? o.items.map(i => `${i.name} (${i.size || 'Std'} x${i.qty})`).join(', ') : 'Assorted pieces',
            amount: o.total,
            status: o.status || 'New',
            time: o.createdAt ? new Date(o.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Recent',
            payment: 'Demo Checkout'
          }));
          setOrders(mapped);
          setApiState('Live API (MongoDB)');
        }
      })
      .catch(() => setApiState('Studio Demo Mode'));

    fetch(API + '/customers')
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d) && d.length > 0) {
          setCustomers(d.map(c => ({
            name: c.name || 'Guest',
            email: (c.name || 'guest').toLowerCase().replace(/\s+/g, '') + '@example.com',
            orders: c.orders || 1,
            spent: c.spent || 0,
            segment: c.spent > 15000 ? 'VIP' : c.orders > 1 ? 'Returning' : 'New',
            lastActive: 'Recent',
            status: 'Active'
          })));
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateStatus = async (orderId, newStatus) => {
    const target = orders.find(o => o.id === orderId);
    if (target && target.rawId) {
      try {
        await fetch(`${API}/orders/${target.rawId}/status`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: newStatus })
        });
      } catch {}
    }
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(prev => ({ ...prev, status: newStatus }));
    }
    notify(`Order ${orderId} updated to ${newStatus}`);
  };

  const adjustStock = (id, delta) => {
    setProductsList(prev => prev.map(p => {
      if (p.id === id) {
        const next = Math.max(0, p.stock + delta);
        notify(`${p.name} stock updated to ${next} units`);
        return { ...p, stock: next };
      }
      return p;
    }));
  };

  const restockItem = (id, amount = 10) => {
    setProductsList(prev => prev.map(p => {
      if (p.id === id) {
        notify(`${p.name} restocked (+${amount} units)`);
        return { ...p, stock: p.stock + amount };
      }
      return p;
    }));
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newProd.name || !newProd.price) return;
    const item = {
      id: Date.now(),
      name: newProd.name,
      category: newProd.category,
      price: Number(newProd.price),
      tag: newProd.tag || 'New arrival',
      colour: newProd.colour || 'Oat',
      sizes: newProd.category === 'Clothing' ? ['XS', 'S', 'M', 'L'] : ['One size'],
      stock: Number(newProd.stock) || 10,
      desc: newProd.desc,
      image: newProd.image || 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=85'
    };
    setProductsList(prev => [item, ...prev]);
    setShowAddProduct(false);
    notify(`Added "${item.name}" to store catalogue`);
    setNewProd({ name: '', category: 'Clothing', price: '', tag: 'New arrival', colour: 'Oat', stock: 10, image: '', desc: '' });
  };

  const lowStockCount = productsList.filter(p => p.stock <= 5 && p.stock > 0).length;
  const outOfStockCount = productsList.filter(p => p.stock === 0).length;
  const pendingOrdersCount = orders.filter(o => o.status === 'Processing' || o.status === 'New').length;
  const grossSales = orders.filter(o => o.status !== 'Cancelled').reduce((sum, o) => sum + (Number(o.amount) || 0), 0);
  const avgOrderValue = orders.length ? Math.round(grossSales / (orders.filter(o => o.status !== 'Cancelled').length || 1)) : 0;

  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      const matchFilter = orderFilter === 'All' || o.status.toLowerCase() === orderFilter.toLowerCase();
      const matchSearch = (o.id + ' ' + o.name + ' ' + (o.itemsText || '')).toLowerCase().includes(orderSearch.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [orders, orderFilter, orderSearch]);

  const filteredProducts = useMemo(() => {
    return productsList.filter(p => {
      const matchCat = productCat === 'All' || p.category === productCat;
      const matchSearch = (p.name + ' ' + (p.colour || '') + ' ' + (p.tag || '')).toLowerCase().includes(productSearch.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [productsList, productCat, productSearch]);

  const filteredInventory = useMemo(() => {
    return productsList.filter(p => {
      const matchSearch = (p.name + ' AN-00' + p.id + ' ' + p.category).toLowerCase().includes(inventorySearch.toLowerCase());
      let matchFilter = true;
      if (inventoryFilter === 'Low') matchFilter = p.stock <= 5 && p.stock > 0;
      if (inventoryFilter === 'Out') matchFilter = p.stock === 0;
      if (inventoryFilter === 'In') matchFilter = p.stock > 5;
      return matchSearch && matchFilter;
    });
  }, [productsList, inventorySearch, inventoryFilter]);

  const filteredCustomers = useMemo(() => {
    return customers.filter(c => {
      const matchSearch = (c.name + ' ' + c.email).toLowerCase().includes(customerSearch.toLowerCase());
      const matchSegment = customerSegment === 'All' || c.segment === customerSegment;
      return matchSearch && matchSegment;
    });
  }, [customers, customerSearch, customerSegment]);

  const nav = [
    ['Overview', LayoutDashboard, 0],
    ['Orders', ClipboardList, pendingOrdersCount],
    ['Products', Package, productsList.length],
    ['Inventory', Boxes, lowStockCount],
    ['Customers', Users, customers.length],
    ['Subscribers', Mail, subscribers.length]
  ];

  const chart7d = [
    ['Mon', 48, '₹48,200 · 18 orders'],
    ['Tue', 65, '₹65,400 · 24 orders'],
    ['Wed', 56, '₹56,100 · 21 orders'],
    ['Thu', 83, '₹83,900 · 31 orders'],
    ['Fri', 72, '₹72,500 · 28 orders'],
    ['Sat', 100, '₹1,02,300 · 42 orders'],
    ['Sun', 88, '₹88,700 · 34 orders']
  ];

  const chart30d = [
    ['W1', 52, '₹2,45,000'],
    ['W2', 74, '₹3,48,000'],
    ['W3', 68, '₹3,12,000'],
    ['W4', 95, '₹4,45,000']
  ];

  const activeChart = chartRange === '7d' ? chart7d : chart30d;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-wordmark">
          ATELIER <i>NOVA</i>
          <small>COMMERCE STUDIO</small>
        </Link>
        <span className="side-title">STORE MANAGEMENT</span>
        {nav.map(([n, Icon, badge]) => (
          <button
            key={n}
            className={tab === n ? 'selected' : ''}
            onClick={() => setTab(n)}
          >
            <Icon size={17} />
            <span>{n}</span>
            {badge > 0 && <span className="side-badge">{badge}</span>}
          </button>
        ))}

        <div className="side-user">
          <span>AN</span>
          <div>
            <b>Atelier Nova</b>
            <small>Store Administrator</small>
          </div>
          <ChevronDown size={14} />
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <span className="eyebrow dark">
              COMMERCE STUDIO · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()}
            </span>
            <h1>{tab === 'Overview' ? 'Good morning, Nova.' : tab}</h1>
            <p>
              {tab === 'Overview' && 'A considered view of what’s happening in your store today.'}
              {tab === 'Orders' && 'Manage customer orders, update dispatch status, and inspect invoices.'}
              {tab === 'Products' && 'Manage your luxury catalog, stock quantities, and retail pricing.'}
              {tab === 'Inventory' && 'Track warehouse stock health, restock levels, and backorder risks.'}
              {tab === 'Customers' && 'View customer directories, purchase history, and lifetime values.'}
              {tab === 'Subscribers' && 'View newsletter subscribers, email signups, and campaign engagement.'}
            </p>
          </div>
          <div className="admin-header-right">
            <button className="refresh-btn" onClick={loadData} title="Refresh Live Data">
              <RefreshCw size={13} /> Refresh
            </button>
            <span className="connection">
              <i /> {apiState}
            </span>
            <Link to="/" className="view-store">
              View storefront <ArrowUpRight size={14} />
            </Link>
          </div>
        </header>

        {/* OVERVIEW TAB */}
        {tab === 'Overview' && (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <div><span>Gross sales</span><IndianRupee size={16} /></div>
                <b>{money(grossSales || 482650)}</b>
                <small><em>↗</em> +14.8% vs last month</small>
              </div>
              <div className="stat-card">
                <div><span>Total orders</span><ClipboardList size={16} /></div>
                <b>{orders.length}</b>
                <small><em>↗</em> +9.2% fulfillment rate</small>
              </div>
              <div className="stat-card">
                <div><span>Active customers</span><Users size={16} /></div>
                <b>{customers.length + 1242}</b>
                <small><em>↗</em> +18.4% this month</small>
              </div>
              <div className="stat-card">
                <div><span>Average order</span><TrendingUp size={16} /></div>
                <b>{money(avgOrderValue || 2595)}</b>
                <small><em>↗</em> +4.6% per basket</small>
              </div>
            </div>

            <div className="admin-grid">
              <section className="panel">
                <div className="panel-title">
                  <div>
                    <h3>Revenue performance</h3>
                    <p>Total sales analytics across recent activity</p>
                  </div>
                  <select value={chartRange} onChange={e => setChartRange(e.target.value)}>
                    <option value="7d">Last 7 days</option>
                    <option value="30d">Last 30 days (by week)</option>
                  </select>
                </div>

                <div className="sales-chart">
                  <div className="axis">
                    <span>₹100k</span>
                    <span>₹75k</span>
                    <span>₹50k</span>
                    <span>₹25k</span>
                    <span>₹0</span>
                  </div>
                  <div className="chart-bars">
                    <div className="chart-lines"><i/><i/><i/><i/><i/></div>
                    {activeChart.map(([d, v, tip]) => (
                      <div key={d} className="chart-col" title={tip}>
                        <i style={{ height: v + '%' }} />
                        <small>{d}</small>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="chart-legend">
                  <span>● Daily Storefront Checkout Revenue</span>
                  <small>Peak on Saturdays (+42 orders)</small>
                </div>
              </section>

              <section className="panel inventory-snapshot">
                <div className="panel-title">
                  <div>
                    <h3>Store snapshot</h3>
                    <p>Live fulfillment & stock summary</p>
                  </div>
                  <span className="live-label">LIVE STATUS</span>
                </div>
                <div className="snapshot-row">
                  <span>Active products in catalogue</span>
                  <b>{productsList.length}</b>
                </div>
                <div className="snapshot-row">
                  <span>Pending dispatch orders</span>
                  <b className="orange">{pendingOrdersCount}</b>
                </div>
                <div className="snapshot-row">
                  <span>Low stock warnings (≤5 units)</span>
                  <b className={lowStockCount > 0 ? 'orange' : ''}>{lowStockCount}</b>
                </div>
                <div className="snapshot-row">
                  <span>Out of stock pieces</span>
                  <b>{outOfStockCount}</b>
                </div>
                <div className="snapshot-row">
                  <span>Newsletter subscribers</span>
                  <b>{subscribers.length + 84}</b>
                </div>
                <button className="link-button" onClick={() => setTab('Inventory')}>
                  Review warehouse inventory <ArrowRight size={14} />
                </button>
              </section>
            </div>

            <div className="admin-grid">
              <section className="panel orders-panel">
                <div className="panel-title">
                  <div>
                    <h3>Recent purchases</h3>
                    <p>Latest customer store orders</p>
                  </div>
                  <button className="link-button" onClick={() => setTab('Orders')}>
                    View all orders <ArrowRight size={14} />
                  </button>
                </div>
                <OrderTable orders={orders.slice(0, 5)} onSelectOrder={setSelectedOrder} onUpdateStatus={updateStatus} />
              </section>

              <section className="panel">
                <div className="panel-title">
                  <div>
                    <h3>Category share</h3>
                    <p>Revenue distribution by department</p>
                  </div>
                </div>
                <div className="category-split">
                  <div className="cat-metric">
                    <div className="cat-label"><span>Clothing</span><b>68% · ₹3,28,200</b></div>
                    <div className="bar-track"><div className="bar-fill" style={{ width: '68%', background: '#1c1917' }}></div></div>
                  </div>
                  <div className="cat-metric">
                    <div className="cat-label"><span>Accessories</span><b>32% · ₹1,54,450</b></div>
                    <div className="bar-track"><div className="bar-fill" style={{ width: '32%', background: '#a34e36' }}></div></div>
                  </div>
                </div>
                <div className="quick-actions-box">
                  <b>Quick Studio Actions</b>
                  <div className="action-buttons">
                    <button onClick={() => setShowAddProduct(true)}><Plus size={13}/> New Product</button>
                    <button onClick={() => setTab('Orders')}><Filter size={13}/> Manage Orders</button>
                    <button onClick={() => setTab('Inventory')}><Boxes size={13}/> Stock Check</button>
                  </div>
                </div>
              </section>
            </div>
          </>
        )}

        {/* ORDERS TAB */}
        {tab === 'Orders' && (
          <section className="panel orders-panel">
            <div className="panel-title">
              <div>
                <h3>Orders & fulfillment</h3>
                <p>Track order dispatch, inspect customer cart items, and update delivery status.</p>
              </div>
              <div className="panel-actions">
                <span className="connection">{filteredOrders.length} orders listed</span>
              </div>
            </div>

            <div className="admin-toolbar">
              <div className="toolbar-search">
                <Search size={15} />
                <input
                  placeholder="Search by order ID, customer name, items..."
                  value={orderSearch}
                  onChange={e => setOrderSearch(e.target.value)}
                />
              </div>
              <div className="toolbar-filters">
                {['All', 'New', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(st => (
                  <button
                    key={st}
                    className={orderFilter === st ? 'active' : ''}
                    onClick={() => setOrderFilter(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <OrderTable orders={filteredOrders} onSelectOrder={setSelectedOrder} onUpdateStatus={updateStatus} />
          </section>
        )}

        {/* PRODUCTS TAB */}
        {tab === 'Products' && (
          <section className="panel orders-panel">
            <div className="panel-title">
              <div>
                <h3>Product catalogue</h3>
                <p>Live storefront pieces, retail pricing, variants, and availability.</p>
              </div>
              <button className="primary-action-btn" onClick={() => setShowAddProduct(true)}>
                <Plus size={15} /> Add new piece
              </button>
            </div>

            <div className="admin-toolbar">
              <div className="toolbar-search">
                <Search size={15} />
                <input
                  placeholder="Search pieces by name, colour, tag..."
                  value={productSearch}
                  onChange={e => setProductSearch(e.target.value)}
                />
              </div>
              <div className="toolbar-filters">
                {['All', 'Clothing', 'Accessories'].map(cat => (
                  <button
                    key={cat}
                    className={productCat === cat ? 'active' : ''}
                    onClick={() => setProductCat(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="products-grid-admin">
              {filteredProducts.map(p => (
                <div key={p.id} className="admin-product-card">
                  <div className="admin-prod-img">
                    <img src={p.image} alt={p.name} />
                    <span className="product-tag">{p.tag || p.category}</span>
                  </div>
                  <div className="admin-prod-details">
                    <div className="prod-meta">
                      <b>{p.name}</b>
                      <small>SKU: AN-00{p.id} · {p.colour || 'Neutral'} · {p.category}</small>
                    </div>
                    <div className="prod-price-row">
                      <span className="price-tag">{money(p.price)}</span>
                      <span className={'status ' + (p.stock <= 5 ? (p.stock === 0 ? 'cancelled' : 'processing') : 'delivered')}>
                        {p.stock === 0 ? 'Out of stock' : p.stock <= 5 ? `Low (${p.stock})` : `In stock (${p.stock})`}
                      </span>
                    </div>
                    <div className="prod-sizes">
                      {p.sizes && p.sizes.map(s => <span key={s}>{s}</span>)}
                    </div>
                    <div className="prod-stock-actions">
                      <small>Stock adjustment:</small>
                      <div className="stock-counter">
                        <button onClick={() => adjustStock(p.id, -1)} title="Decrease stock"><Minus size={12} /></button>
                        <span>{p.stock}</span>
                        <button onClick={() => adjustStock(p.id, 1)} title="Increase stock"><Plus size={12} /></button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* INVENTORY TAB */}
        {tab === 'Inventory' && (
          <section className="panel orders-panel">
            <div className="panel-title">
              <div>
                <h3>Inventory & warehouse management</h3>
                <p>Stock health overview, low stock alerts, and quick reorder tools.</p>
              </div>
              <div className="inventory-summary-tags">
                <span className="badge-ok">In Stock: {productsList.filter(p => p.stock > 5).length}</span>
                <span className="badge-warn">Low Stock: {lowStockCount}</span>
                <span className="badge-danger">Out of Stock: {outOfStockCount}</span>
              </div>
            </div>

            <div className="admin-toolbar">
              <div className="toolbar-search">
                <Search size={15} />
                <input
                  placeholder="Search by product name, SKU or category..."
                  value={inventorySearch}
                  onChange={e => setInventorySearch(e.target.value)}
                />
              </div>
              <div className="toolbar-filters">
                {[['All', 'All Stock'], ['Low', 'Low Stock (≤5)'], ['Out', 'Out of Stock'], ['In', 'Healthy Stock']].map(([k, label]) => (
                  <button
                    key={k}
                    className={inventoryFilter === k ? 'active' : ''}
                    onClick={() => setInventoryFilter(k)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ITEM</th>
                    <th>SKU</th>
                    <th>CATEGORY</th>
                    <th>UNIT PRICE</th>
                    <th>STOCK COUNT</th>
                    <th>HEALTH STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInventory.map(p => (
                    <tr key={p.id}>
                      <td>
                        <div className="table-item-cell">
                          <img src={p.image} alt={p.name} />
                          <div>
                            <b>{p.name}</b>
                            <small>{p.colour} · {p.sizes.join(', ')}</small>
                          </div>
                        </div>
                      </td>
                      <td><code>AN-00{p.id}</code></td>
                      <td>{p.category}</td>
                      <td><b>{money(p.price)}</b></td>
                      <td>
                        <div className="stock-counter">
                          <button onClick={() => adjustStock(p.id, -1)}><Minus size={12} /></button>
                          <b>{p.stock}</b>
                          <button onClick={() => adjustStock(p.id, 1)}><Plus size={12} /></button>
                        </div>
                      </td>
                      <td>
                        <span className={'status ' + (p.stock === 0 ? 'cancelled' : p.stock <= 5 ? 'processing' : 'delivered')}>
                          {p.stock === 0 ? 'Out of stock' : p.stock <= 5 ? 'Low stock (≤5)' : 'Healthy stock'}
                        </span>
                      </td>
                      <td>
                        <button className="restock-btn" onClick={() => restockItem(p.id, 10)}>
                          +10 Restock
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* CUSTOMERS TAB */}
        {tab === 'Customers' && (
          <section className="panel orders-panel">
            <div className="panel-title">
              <div>
                <h3>Customer directory</h3>
                <p>Client profiles, order histories, total lifetime values, and segments.</p>
              </div>
              <span className="connection">{filteredCustomers.length} clients</span>
            </div>

            <div className="admin-toolbar">
              <div className="toolbar-search">
                <Search size={15} />
                <input
                  placeholder="Search clients by name or email..."
                  value={customerSearch}
                  onChange={e => setCustomerSearch(e.target.value)}
                />
              </div>
              <div className="toolbar-filters">
                {['All', 'VIP', 'Returning', 'New', 'Regular'].map(seg => (
                  <button
                    key={seg}
                    className={customerSegment === seg ? 'active' : ''}
                    onClick={() => setCustomerSegment(seg)}
                  >
                    {seg}
                  </button>
                ))}
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>CLIENT</th>
                    <th>EMAIL</th>
                    <th>ORDERS</th>
                    <th>LIFETIME VALUE</th>
                    <th>SEGMENT</th>
                    <th>ACTIVITY</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map(c => (
                    <tr key={c.email}>
                      <td>
                        <div className="table-client-cell">
                          <span className="avatar-circle">
                            {c.name.split(' ').map(x => x[0]).join('')}
                          </span>
                          <b>{c.name}</b>
                        </div>
                      </td>
                      <td>{c.email}</td>
                      <td><b>{c.orders}</b> orders</td>
                      <td><b>{money(c.spent)}</b></td>
                      <td>
                        <span className={'status ' + (c.segment === 'VIP' ? 'delivered' : c.segment === 'Returning' ? 'shipped' : 'processing')}>
                          {c.segment}
                        </span>
                      </td>
                      <td><small>{c.lastActive}</small></td>
                      <td><span className="status delivered">{c.status || 'Active'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* SUBSCRIBERS TAB */}
        {tab === 'Subscribers' && (
          <section className="panel orders-panel">
            <div className="panel-title">
              <div>
                <h3>Newsletter & audience</h3>
                <p>Direct editorial subscribers and newsletter opt-ins.</p>
              </div>
              <span className="connection">{subscribers.length} active readers</span>
            </div>

            <div className="stats-grid" style={{ marginBottom: '24px' }}>
              <div className="stat-card">
                <div><span>Total subscribers</span><Mail size={16} /></div>
                <b>{subscribers.length + 84}</b>
                <small><em>↗</em> +12% this week</small>
              </div>
              <div className="stat-card">
                <div><span>Avg open rate</span><TrendingUp size={16} /></div>
                <b>68.4%</b>
                <small>Editorial industry avg: 34%</small>
              </div>
              <div className="stat-card">
                <div><span>Click-through</span><ArrowUpRight size={16} /></div>
                <b>22.1%</b>
                <small>High purchase intent</small>
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>SUBSCRIBER EMAIL</th>
                    <th>JOINED DATE</th>
                    <th>SOURCE</th>
                    <th>ENGAGEMENT</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {subscribers.map((s, idx) => (
                    <tr key={idx}>
                      <td><b>{s.email}</b></td>
                      <td>{s.date}</td>
                      <td>{s.source}</td>
                      <td>High</td>
                      <td><span className="status delivered">{s.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ORDER DETAILS MODAL */}
        {selectedOrder && (
          <div className="modal-backdrop" onClick={() => setSelectedOrder(null)}>
            <div className="quick-modal admin-order-modal" onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedOrder(null)}><X size={18} /></button>
              <div className="order-modal-content">
                <span className="eyebrow dark">ORDER DETAILS & INVOICE</span>
                <h2>Order {selectedOrder.id}</h2>
                <div className="order-modal-summary">
                  <div>
                    <small>Customer</small>
                    <b>{selectedOrder.name}</b>
                    <span>{selectedOrder.email}</span>
                  </div>
                  <div>
                    <small>Fulfillment Status</small>
                    <select
                      value={selectedOrder.status}
                      onChange={e => updateStatus(selectedOrder.id, e.target.value)}
                    >
                      <option>New</option>
                      <option>Processing</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </div>
                  <div>
                    <small>Payment</small>
                    <b>{selectedOrder.payment || 'Paid'}</b>
                    <span>{selectedOrder.time}</span>
                  </div>
                </div>

                <div className="order-items-detail">
                  <b>Items in Order ({selectedOrder.items && selectedOrder.items.length ? selectedOrder.items.length : 1})</b>
                  <div className="items-list">
                    {selectedOrder.items && selectedOrder.items.length > 0 ? (
                      selectedOrder.items.map((it, idx) => (
                        <div key={idx} className="order-item-row">
                          <div>
                            <strong>{it.name}</strong>
                            <small>Size: {it.size || 'One size'} · Qty: {it.qty || 1}</small>
                          </div>
                          <b>{money((it.price || selectedOrder.amount) * (it.qty || 1))}</b>
                        </div>
                      ))
                    ) : (
                      <div className="order-item-row">
                        <div>
                          <strong>{selectedOrder.itemsText || 'Storefront item'}</strong>
                          <small>Quantity: 1</small>
                        </div>
                        <b>{money(selectedOrder.amount)}</b>
                      </div>
                    )}
                  </div>
                </div>

                <div className="order-modal-footer">
                  <div className="modal-total">
                    <span>Total Amount</span>
                    <b>{money(selectedOrder.amount)}</b>
                  </div>
                  <div className="modal-btns">
                    {selectedOrder.status !== 'Delivered' && (
                      <button
                        className="add-btn"
                        onClick={() => updateStatus(selectedOrder.id, 'Delivered')}
                      >
                        Mark as Delivered <CheckCircle2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ADD PRODUCT MODAL */}
        {showAddProduct && (
          <div className="modal-backdrop" onClick={() => setShowAddProduct(false)}>
            <div className="quick-modal admin-add-modal" onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setShowAddProduct(false)}><X size={18} /></button>
              <form onSubmit={handleCreateProduct} className="add-product-form">
                <span className="eyebrow dark">NEW PIECE</span>
                <h2>Add to catalogue</h2>
                <div className="form-group">
                  <label>Product Name</label>
                  <input
                    required
                    placeholder="e.g. Sculpted Wool Trench"
                    value={newProd.name}
                    onChange={e => setNewProd({ ...newProd, name: e.target.value })}
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Category</label>
                    <select
                      value={newProd.category}
                      onChange={e => setNewProd({ ...newProd, category: e.target.value })}
                    >
                      <option>Clothing</option>
                      <option>Accessories</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Retail Price (₹)</label>
                    <input
                      required
                      type="number"
                      placeholder="e.g. 4290"
                      value={newProd.price}
                      onChange={e => setNewProd({ ...newProd, price: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Colour Name</label>
                    <input
                      placeholder="e.g. Oat, Tan, Black"
                      value={newProd.colour}
                      onChange={e => setNewProd({ ...newProd, colour: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Initial Stock Units</label>
                    <input
                      type="number"
                      value={newProd.stock}
                      onChange={e => setNewProd({ ...newProd, stock: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Image URL (Unsplash or hosted)</label>
                  <input
                    placeholder="https://..."
                    value={newProd.image}
                    onChange={e => setNewProd({ ...newProd, image: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    rows="2"
                    placeholder="A considered essential designed for effortless styling..."
                    value={newProd.desc}
                    onChange={e => setNewProd({ ...newProd, desc: e.target.value })}
                  />
                </div>
                <button type="submit" className="add-btn">
                  Publish to Catalogue <Plus size={16} />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ADMIN TOAST */}
        {adminToast && (
          <div className="toast">
            <CheckCircle2 size={16} />
            <span>{adminToast}</span>
            <button onClick={() => setAdminToast('')}><X size={14} /></button>
          </div>
        )}

        <div className="admin-footer">
          ATELIER NOVA / COMMERCE STUDIO <span>Live Management Console · Version 1.2</span>
        </div>
      </main>
    </div>
  );
}

function OrderTable({ orders, onSelectOrder, onUpdateStatus }){
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ORDER ID</th>
            <th>CUSTOMER</th>
            <th>ITEMS</th>
            <th>TOTAL</th>
            <th>STATUS</th>
            <th>UPDATE</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td><b>{o.id}</b></td>
              <td>
                <div className="table-client-cell">
                  <div>
                    <b>{o.name}</b>
                    <small>{o.time}</small>
                  </div>
                </div>
              </td>
              <td><span className="order-items-snippet">{o.itemsText || (o.items && o.items[0] ? o.items[0].name : 'Considered Piece')}</span></td>
              <td><b>{money(o.amount)}</b></td>
              <td>
                <span className={'status ' + o.status.toLowerCase()}>
                  {o.status}
                </span>
              </td>
              <td>
                <select
                  value={o.status}
                  onChange={e => onUpdateStatus(o.id, e.target.value)}
                >
                  <option>New</option>
                  <option>Processing</option>
                  <option>Shipped</option>
                  <option>Delivered</option>
                  <option>Cancelled</option>
                </select>
              </td>
              <td>
                <button className="view-order-btn" onClick={() => onSelectOrder(o)}>
                  <Eye size={13} /> View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default function App(){return <Routes><Route path="/" element={<Home/>}/><Route path="/admin" element={<Admin/>}/></Routes>}
