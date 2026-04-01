import { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Search, 
  User, 
  Sun, 
  Feather, 
  ShieldCheck, 
  Glasses,
  Truck,
  MapPin,
  Globe
} from 'lucide-react';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    { name: 'Aviator Classic', price: 180, image: '/aviator_sunglasses_1775025577962.png' },
    { name: 'Modern Wayfarer', price: 150, image: '/wayfarer_sunglasses_1775025594948.png' },
    { name: 'Sophia Cat-Eye', price: 175, image: '/cateye_sunglasses_1775025612439.png' },
    { name: 'Elite Round', price: 160, image: '/round_sunglasses_1775025713749.png' },
  ];

  return (
    <div className="app">
      {/* Background glow effects */}
      <div className="bg-glow" style={{ top: '10%', left: '20%', width: '600px', height: '600px' }}></div>
      <div className="bg-glow" style={{ top: '60%', right: '10%', width: '500px', height: '500px' }}></div>
      <div className="bg-glow" style={{ bottom: '-10%', left: '30%', width: '800px', height: '800px' }}></div>

      {/* Header */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container flex-between">
          <div className="logo d-flex">
            <svg viewBox="0 0 24 24" className="logo-icon">
              <path d="M2.5 12h19M4.5 12C4.5 7.5 7.5 4.5 12 4.5S19.5 7.5 19.5 12M3 12c0 3.5 2.5 6 6 6h1c.5 0 1-.5 1-1v-4c0-.5-.5-1-1-1H3v0zM21 12c0 3.5-2.5 6-6 6h-1c-.5 0-1-.5-1-1v-4c0-.5.5-1 1-1h7v0z" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          
          <nav>
            <ul className="nav-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#shop">Shop</a></li>
              <li><a href="#best-sellers">Best Sellers</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contacts">Contacts</a></li>
            </ul>
          </nav>
          
          <div className="nav-icons">
            <Search size={20} />
            <User size={20} />
            <ShoppingBag size={20} />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <img 
          src="/hero_woman_sunglasses_1775025554338.png" 
          alt="Elegant woman wearing sunglasses" 
          className="hero-bg animate-up"
        />
        <div className="gradient-overlay"></div>
        <div className="sparkle"></div>
        <div className="sparkle" style={{ top: '25%', right: '15%', width: '8px', height: '8px', animationDelay: '1s' }}></div>
        
        <div className="container">
          <div className="hero-content animate-up" style={{ animationDelay: '0.3s' }}>
            <h1 className="gold-text">See the World<br />in Style</h1>
            <p>Premium Eyewear for Modern Vision</p>
            <div className="hero-actions">
              <button className="btn btn-primary">Shop Now</button>
              <button className="btn btn-outline">Explore Collection</button>
            </div>
          </div>
        </div>
      </section>

      <div className="gold-divider"></div>

      {/* Best Sellers */}
      <section id="best-sellers" className="section container">
        <h2 className="section-title">Our Best Sellers</h2>
        
        <div className="products-grid">
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
              <h3 className="product-name">{product.name}</h3>
              <div className="product-price">${product.price}</div>
            </div>
          ))}
        </div>
        
        <div className="best-sellers-actions">
          <button className="btn btn-primary">Shop All</button>
          <button className="btn btn-outline" style={{ border: 'none' }}>Special Offers &rarr;</button>
        </div>
      </section>

      <div className="gold-divider"></div>

      {/* Features */}
      <section className="section container">
        <h2 className="section-title">Why Choose Our Eyewear</h2>
        
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <Sun />
            </div>
            <div className="feature-title">100% UV Protection</div>
          </div>
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <Feather />
            </div>
            <div className="feature-title">Ultra Lightweight Design</div>
          </div>
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <ShieldCheck />
            </div>
            <div className="feature-title">Premium Italian Acetate</div>
          </div>
          <div className="feature-item">
            <div className="feature-icon-wrapper">
              <Glasses />
            </div>
            <div className="feature-title">Scratch-Resistant Lenses</div>
          </div>
        </div>
      </section>

      <div className="gold-divider"></div>

      {/* Info & Testimonials Section */}
      <section id="about" className="section container">
        <div className="info-section">
          <div className="info-text">
            <h2>The Luxury Experience</h2>
            <h3>Craftsmanship Meets Innovation</h3>
            <p>
              Handcrafted with precision, our premium eyewear combines timeless 
              vintage design, advanced materials, and superior comfort to bring a 
              touch of luxury to your everyday look. Experience the perfect blend of 
              functionality and sophisticated style.
            </p>
            
            <div className="shipping-box">
              <Truck size={36} className="shipping-icon" />
              <div className="shipping-text">Free Worldwide Shipping on Orders Over $200</div>
            </div>
          </div>
          
          <div className="visit-boutique">
            <MapPin size={28} className="icon" />
            <h4>Visit Our Boutique</h4>
            <p>
              AVA Building, 133-288 W<br />
              (3ac to Stst, G Bev York, NY)<br />
              <br />
              <strong>Mon - Sat:</strong> 10:00 AM - 8:00 PM<br />
              <strong>Sun:</strong> Closed
            </p>
          </div>
        </div>
        
        {/* Testimonials */}
        <div className="testimonials">
          <h2 className="section-title" style={{ marginTop: '2rem', marginBottom: '2rem', fontSize: '2rem' }}>What Our Customers Say</h2>
          
          <div className="products-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
            <div className="testimonial-card">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150" alt="Customer 1" className="testimonial-avatar" />
              <div className="testimonial-content">
                <div className="testimonial-header">
                  <div className="testimonial-name">Sarah M.</div>
                  <div className="stars">
                    <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                  </div>
                </div>
                <div className="testimonial-text">"Absolutely love my new sunglasses! Great quality, perfect fit, and the details are absolutely stunning."</div>
              </div>
            </div>

            <div className="testimonial-card">
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150" alt="Customer 2" className="testimonial-avatar" />
              <div className="testimonial-content">
                <div className="testimonial-header">
                  <div className="testimonial-name">James R.</div>
                  <div className="stars">
                    <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                  </div>
                </div>
                <div className="testimonial-text">"Top-notch eyewear and outstanding customer service. It arrived packaged beautifully and feels incredibly premium."</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="gold-divider" style={{ marginBottom: 0 }}></div>

      {/* Footer Bottom */}
      <footer id="contacts" className="container footer-bottom">
        <div className="footer-left">
          <svg viewBox="0 0 24 24" className="logo-icon" style={{ width: '30px' }}>
            <path d="M2.5 12h19M4.5 12C4.5 7.5 7.5 4.5 12 4.5S19.5 7.5 19.5 12M3 12c0 3.5 2.5 6 6 6h1c.5 0 1-.5 1-1v-4c0-.5-.5-1-1-1H3v0zM21 12c0 3.5-2.5 6-6 6h-1c-.5 0-1-.5-1-1v-4c0-.5.5-1 1-1h7v0z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div>&copy; Gold Leaf Eyewear. All rights reserved.</div>
        </div>
        
        <div className="footer-links">
          <a href="#">Shop</a>
          <a href="#">FAQ</a>
          <a href="#">Contact</a>
        </div>
        
        <div className="social-icons">
          <a href="#">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
          </a>
          <a href="#">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
          </a>
          <a href="#">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
          </a>
          <a href="#"><Globe size={18} /></a>
        </div>
        
        <div className="subscribe-box">
          <label>Stay Updated</label>
          <div className="subscribe-form">
            <input type="email" placeholder="Your e-mail..." />
            <button>Subscribe</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
