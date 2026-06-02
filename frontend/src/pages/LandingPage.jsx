import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FaUtensils, 
  FaBrain, 
  FaChartLine, 
  FaLeaf, 
  FaChartPie, 
  FaBell, 
  FaRobot, 
  FaCloudSun, 
  FaCalendarAlt, 
  FaStore, 
  FaMobile, 
  FaBox, 
  FaMoneyBillWave, 
  FaTree, 
  FaArrowRight, 
  FaCheckCircle, 
  FaQuoteLeft, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaFacebook, 
  FaTwitter, 
  FaLinkedin, 
  FaInstagram 
} from 'react-icons/fa';

const LandingPage = () => {
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const isLoggedIn = !!user;
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="landing-page">
      {/* ========== NAVBAR SECTION ========== */}
      <nav className={`navbar-custom ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="logo" onClick={() => scrollToSection('home')}>
            <FaUtensils className="logo-icon" />
            <span>WasteWise <span className="logo-green">AI</span></span>
          </div>
          <div className="nav-links">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a>
            <a href="#features" onClick={(e) => { e.preventDefault(); scrollToSection('features'); }}>Features</a>
            <a href="#benefits" onClick={(e) => { e.preventDefault(); scrollToSection('benefits'); }}>Benefits</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
            {isLoggedIn ? (
              <>
                <button className="btn-login" onClick={() => navigate('/dashboard')}>Dashboard</button>
                <button className="btn-signup" onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                <button className="btn-login" onClick={() => navigate('/login')}>Login</button>
                <button className="btn-signup" onClick={() => navigate('/signup')}>Start Free Trial</button>
              </>
            )}
          </div>
          <div className="mobile-menu-btn" onClick={() => document.querySelector('.nav-links').classList.toggle('active')}>
            <span></span><span></span><span></span>
          </div>
        </div>
      </nav>

      {/* ========== LAYER 1: HERO / INTRODUCTION SECTION ========== */}
      <section id="home" className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-badge">
                <FaBrain /> AI-Powered Food Management
              </div>
              <h1 className="hero-title">
                Stop Wasting Food.
                <span className="hero-highlight"> Start Saving Money.</span>
              </h1>
              <p className="hero-description">
                WasteWise AI helps restaurants, hostels, and cafeterias reduce food waste by up to 60% 
                using intelligent demand prediction and real-time analytics.
              </p>
              <div className="hero-stats">
                <div className="stat"><span className="stat-number">60%</span><span className="stat-label">Waste Reduction</span></div>
                <div className="stat"><span className="stat-number">₹8L+</span><span className="stat-label">Annual Savings</span></div>
                <div className="stat"><span className="stat-number">50K+</span><span className="stat-label">Trees Saved</span></div>
              </div>
              <div className="hero-buttons">
                <button className="btn-primary-large" onClick={() => navigate('/signup')}>Start Free Trial <FaArrowRight /></button>
                <button className="btn-secondary-large" onClick={() => scrollToSection('features')}>Watch Demo</button>
              </div>
            </div>
            <div className="hero-image">
              <div className="image-card">
                <div className="dashboard-preview">
                  <div className="preview-header"><div className="preview-dots"><span></span><span></span><span></span></div><div className="preview-title">WasteWise AI Dashboard</div></div>
                  <div className="preview-stats"><div className="stat-card"><FaChartLine /><div><strong>94%</strong><p>Accuracy</p></div></div><div className="stat-card"><FaLeaf /><div><strong>2,500kg</strong><p>CO₂ Saved</p></div></div><div className="stat-card"><FaMoneyBillWave /><div><strong>₹8L</strong><p>Saved</p></div></div></div>
                  <div className="preview-chart"><div className="chart-bar" style={{width:'85%'}}>Mon</div><div className="chart-bar" style={{width:'70%'}}>Tue</div><div className="chart-bar" style={{width:'90%'}}>Wed</div><div className="chart-bar" style={{width:'45%'}}>Thu</div><div className="chart-bar" style={{width:'95%'}}>Fri</div></div>
                </div>
                <div className="floating-card card-1"><FaChartLine className="green-icon" /><span>Prediction: 94% accurate</span></div>
                <div className="floating-card card-2"><FaBell /><span>Alert: Reduce prep by 25%</span></div>
                <div className="floating-card card-3"><FaLeaf className="green-icon" /><span>CO₂ Saved: 2,500kg</span></div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-wave"><svg viewBox="0 0 1440 120" fill="none"><path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="#f9fafb"/></svg></div>
      </section>

      {/* ========== LAYER 2: FEATURES & SCOPE SECTION ========== */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header"><span className="section-badge">Features & Scope</span><h2 className="section-title">Everything You Need to <span className="text-green">Eliminate Waste</span></h2><p className="section-subtitle">Powered by advanced AI and machine learning</p></div>
          <div className="features-grid">
            <div className="feature-card"><div className="feature-icon green-bg"><FaBrain /></div><h3>AI Demand Prediction</h3><p>Predicts exact food quantity needed based on historical data, weather, events, and seasonal trends.</p></div>
            <div className="feature-card"><div className="feature-icon blue-bg"><FaChartLine /></div><h3>Real-Time Analytics</h3><p>Live dashboard showing waste patterns, cost savings, and environmental impact.</p></div>
            <div className="feature-card"><div className="feature-icon green-bg"><FaCloudSun /></div><h3>Weather Integration</h3><p>Adjusts predictions based on weather forecasts (rain = less footfall).</p></div>
            <div className="feature-card"><div className="feature-icon blue-bg"><FaCalendarAlt /></div><h3>Event-Based Alerts</h3><p>Automatically detects festivals, holidays, and local events affecting demand.</p></div>
            <div className="feature-card"><div className="feature-icon green-bg"><FaStore /></div><h3>Multi-Branch Support</h3><p>Manage multiple locations from a single dashboard with centralized analytics.</p></div>
            <div className="feature-card"><div className="feature-icon blue-bg"><FaMobile /></div><h3>Mobile App</h3><p>Monitor operations on-the-go with our companion mobile application.</p></div>
            <div className="feature-card"><div className="feature-icon green-bg"><FaBox /></div><h3>Inventory Management</h3><p>Smart inventory tracking with expiry alerts and automated reordering.</p></div>
            <div className="feature-card"><div className="feature-icon blue-bg"><FaRobot /></div><h3>Automated Recommendations</h3><p>Get actionable insights: "Reduce prep by 30% on rainy Mondays".</p></div>
          </div>
          <div className="future-scope"><h3 className="future-title">🚀 Future Roadmap</h3><div className="future-grid"><div className="future-item"><div className="future-dot"></div><span>POS System Integration</span></div><div className="future-item"><div className="future-dot"></div><span>NGO Food Redistribution</span></div><div className="future-item"><div className="future-dot"></div><span>Blockchain Traceability</span></div><div className="future-item"><div className="future-dot"></div><span>Carbon Credit Tracking</span></div><div className="future-item"><div className="future-dot"></div><span>AI Recipe Optimization</span></div><div className="future-item"><div className="future-dot"></div><span>Global Restaurant Chains</span></div></div></div>
        </div>
      </section>

      {/* ========== LAYER 3: BENEFITS SECTION ========== */}
      <section id="benefits" className="benefits-section">
        <div className="container">
          <div className="section-header"><span className="section-badge">Why Choose WasteWise AI</span><h2 className="section-title">Transforming <span className="text-green">Food Businesses</span></h2><p className="section-subtitle">Real results that impact your bottom line and the planet</p></div>
          <div className="benefits-container">
            <div className="benefit-card financial"><div className="benefit-icon"><FaMoneyBillWave /></div><h3>Financial Savings</h3><p>Save ₹5-15 lakhs annually by reducing food waste and optimizing inventory purchases.</p><div className="benefit-stats"><span>ROI: 300% in first year</span></div></div>
            <div className="benefit-card environmental"><div className="benefit-icon"><FaTree /></div><h3>Environmental Impact</h3><p>Reduce CO₂ emissions by 60%, save water, and contribute to a sustainable future.</p><div className="benefit-stats"><span>50K trees saved/year</span></div></div>
            <div className="benefit-card operational"><div className="benefit-icon"><FaChartPie /></div><h3>Operational Efficiency</h3><p>Streamline kitchen operations, reduce manual work, and improve staff productivity.</p><div className="benefit-stats"><span>40% less kitchen stress</span></div></div>
          </div>
          <div className="testimonials"><h3 className="testimonials-title">Trusted by Food Business Owners</h3><div className="testimonial-grid"><div className="testimonial-card"><FaQuoteLeft className="quote-icon" /><p>"WasteWise AI saved us ₹8 lakhs in first 6 months. Reduced waste from 30% to just 12%!"</p><div className="testimonial-author"><strong>Rajesh Sharma</strong><span>Owner, Raj's Bistro</span></div></div><div className="testimonial-card"><FaQuoteLeft className="quote-icon" /><p>"Our hostel mess now serves better food with zero waste. Students are happier, budget is healthier."</p><div className="testimonial-author"><strong>Dr. Meena Kumari</strong><span>Hostel Manager, Delhi University</span></div></div><div className="testimonial-card"><FaQuoteLeft className="quote-icon" /><p>"The AI predictions are incredibly accurate. We never run out of food and never overprepare."</p><div className="testimonial-author"><strong>Priya Patel</strong><span>Operations Head, FoodChain India</span></div></div></div></div>
          <div className="cta-banner"><div className="cta-content"><h3>Ready to Stop Wasting Food?</h3><p>Join 500+ businesses already saving money with WasteWise AI</p><button className="btn-cta" onClick={() => navigate('/signup')}>Start Your 14-Day Free Trial <FaArrowRight /></button></div></div>
        </div>
      </section>

      {/* ========== LAYER 4: FOOTER SECTION ========== */}
      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col"><div className="footer-logo"><FaUtensils className="logo-icon" /><span>WasteWise <span className="logo-green">AI</span></span></div><p className="footer-description">Intelligent food waste management platform helping businesses save money and the planet.</p><div className="social-links"><a href="#"><FaFacebook /></a><a href="#"><FaTwitter /></a><a href="#"><FaLinkedin /></a><a href="#"><FaInstagram /></a></div></div>
            <div className="footer-col"><h4>Product</h4><ul><li><a href="#">Features</a></li><li><a href="#">Pricing</a></li><li><a href="#">Demo</a></li><li><a href="#">API</a></li><li><a href="#">Integrations</a></li></ul></div>
            <div className="footer-col"><h4>Company</h4><ul><li><a href="#">About Us</a></li><li><a href="#">Blog</a></li><li><a href="#">Careers</a></li><li><a href="#">Press</a></li><li><a href="#">Contact</a></li></ul></div>
            <div className="footer-col"><h4>Resources</h4><ul><li><a href="#">Help Center</a></li><li><a href="#">Documentation</a></li><li><a href="#">Case Studies</a></li><li><a href="#">Privacy Policy</a></li><li><a href="#">Terms of Service</a></li></ul></div>
            <div className="footer-col"><h4>Contact Info</h4><ul className="contact-info"><li><FaEnvelope /> support@wastewise.ai</li><li><FaPhone /> +91 98765 43210</li><li><FaMapMarkerAlt /> Bangalore, India</li></ul></div>
          </div>
          <div className="footer-bottom"><p>&copy; 2024 WasteWise AI. All rights reserved.</p><div className="footer-badges"><span className="badge">🌱 Carbon Neutral</span><span className="badge">🏆 Best AI Solution 2024</span></div></div>
        </div>
      </footer>

      {/* ========== STYLES ========== */}
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        .landing-page { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; overflow-x: hidden; }
        :root { --primary-blue: #1a56db; --green: #10b981; --light-blue: #3b82f6; --dark-bg: #1f2937; --white: #ffffff; --gray-light: #f9fafb; --gray: #6b7280; }
        .container { max-width: 1280px; margin: 0 auto; padding: 0 24px; }
        
        /* Navbar Styles */
        .navbar-custom { position: fixed; top: 0; width: 100%; background: var(--dark-bg); padding: 16px 0; z-index: 1000; transition: all 0.3s ease; }
        .navbar-custom.scrolled { padding: 10px 0; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
        .navbar-custom .container { display: flex; justify-content: space-between; align-items: center; }
        .logo { display: flex; align-items: center; gap: 10px; font-size: 24px; font-weight: 800; color: var(--white); cursor: pointer; }
        .logo-icon { color: var(--green); font-size: 28px; }
        .logo-green { color: var(--green); }
        .nav-links { display: flex; align-items: center; gap: 32px; }
        .nav-links a { color: var(--white); text-decoration: none; font-weight: 500; transition: color 0.3s; cursor: pointer; }
        .nav-links a:hover { color: var(--green); }
        .btn-login { background: transparent; border: 2px solid var(--green); color: var(--white); padding: 8px 20px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.3s; }
        .btn-login:hover { background: var(--green); color: var(--dark-bg); }
        .btn-signup { background: var(--primary-blue); border: none; color: var(--white); padding: 8px 24px; border-radius: 8px; font-weight: 600; cursor: pointer; transition: all 0.3s; }
        .btn-signup:hover { background: var(--light-blue); transform: translateY(-2px); }
        .mobile-menu-btn { display: none; flex-direction: column; gap: 4px; cursor: pointer; }
        .mobile-menu-btn span { width: 25px; height: 3px; background: white; border-radius: 3px; }
        
        /* Hero Section */
        .hero-section { background: linear-gradient(135deg, var(--dark-bg) 0%, #111827 100%); padding: 120px 0 80px; position: relative; }
        .hero-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
        .hero-badge { display: inline-flex; align-items: center; gap: 8px; background: rgba(16, 185, 129, 0.1); color: var(--green); padding: 8px 16px; border-radius: 50px; font-size: 14px; font-weight: 500; margin-bottom: 24px; }
        .hero-title { font-size: 52px; font-weight: 800; color: var(--white); line-height: 1.2; margin-bottom: 24px; }
        .hero-highlight { color: var(--green); }
        .hero-description { font-size: 18px; color: var(--gray); line-height: 1.6; margin-bottom: 32px; }
        .hero-stats { display: flex; gap: 40px; margin-bottom: 40px; }
        .stat { display: flex; flex-direction: column; }
        .stat-number { font-size: 32px; font-weight: 800; color: var(--green); }
        .stat-label { font-size: 14px; color: var(--gray); }
        .hero-buttons { display: flex; gap: 16px; }
        .btn-primary-large { background: var(--primary-blue); color: white; border: none; padding: 14px 32px; border-radius: 10px; font-size: 16px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: all 0.3s; }
        .btn-primary-large:hover { background: var(--light-blue); transform: translateY(-2px); }
        .btn-secondary-large { background: transparent; border: 2px solid var(--green); color: white; padding: 14px 32px; border-radius: 10px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.3s; }
        .btn-secondary-large:hover { background: var(--green); color: var(--dark-bg); }
        .hero-image { position: relative; }
        .dashboard-preview { background: white; border-radius: 16px; padding: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.3); }
        .preview-header { display: flex; align-items: center; gap: 10px; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px solid #e5e7eb; }
        .preview-dots { display: flex; gap: 6px; }
        .preview-dots span { width: 10px; height: 10px; border-radius: 50%; background: #e5e7eb; }
        .preview-title { font-size: 14px; font-weight: 600; color: #374151; }
        .preview-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-bottom: 20px; }
        .stat-card { display: flex; align-items: center; gap: 12px; background: #f9fafb; padding: 12px; border-radius: 10px; }
        .stat-card svg { color: var(--green); font-size: 24px; }
        .stat-card strong { font-size: 18px; display: block; }
        .stat-card p { font-size: 12px; color: #6b7280; }
        .preview-chart { display: flex; flex-direction: column; gap: 8px; }
        .chart-bar { background: var(--green); padding: 8px; border-radius: 8px; color: white; font-size: 12px; text-align: right; padding-right: 10px; }
        .floating-card { position: absolute; background: white; padding: 12px 20px; border-radius: 12px; display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 500; box-shadow: 0 4px 15px rgba(0,0,0,0.2); animation: float 3s ease-in-out infinite; }
        .card-1 { top: 20px; left: -30px; }
        .card-2 { bottom: 80px; right: -30px; animation-delay: 0.5s; }
        .card-3 { bottom: 20px; left: 20px; animation-delay: 1s; }
        .green-icon { color: var(--green); }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .hero-wave { position: absolute; bottom: -1px; left: 0; width: 100%; }
        
        /* Features Section */
        .features-section { padding: 80px 0; background: white; }
        .section-header { text-align: center; margin-bottom: 60px; }
        .section-badge { display: inline-block; background: rgba(16, 185, 129, 0.1); color: var(--green); padding: 6px 14px; border-radius: 50px; font-size: 14px; font-weight: 600; margin-bottom: 16px; }
        .section-title { font-size: 40px; font-weight: 800; color: var(--dark-bg); margin-bottom: 16px; }
        .text-green { color: var(--green); }
        .section-subtitle { font-size: 18px; color: var(--gray); }
        .features-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 30px; margin-bottom: 60px; }
        .feature-card { background: var(--gray-light); padding: 30px; border-radius: 16px; transition: all 0.3s; text-align: center; cursor: pointer; }
        .feature-card:hover { transform: translateY(-5px); box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
        .feature-icon { width: 60px; height: 60px; border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 20px; }
        .feature-icon svg { font-size: 28px; color: white; }
        .green-bg { background: var(--green); }
        .blue-bg { background: var(--primary-blue); }
        .feature-card h3 { font-size: 20px; font-weight: 700; margin-bottom: 12px; }
        .feature-card p { color: var(--gray); line-height: 1.5; }
        .future-scope { background: var(--gray-light); padding: 40px; border-radius: 20px; margin-top: 40px; }
        .future-title { font-size: 28px; font-weight: 700; text-align: center; margin-bottom: 30px; }
        .future-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .future-item { display: flex; align-items: center; gap: 12px; padding: 12px; background: white; border-radius: 10px; }
        .future-dot { width: 8px; height: 8px; background: var(--green); border-radius: 50%; }
        
        /* Benefits Section */
        .benefits-section { padding: 80px 0; background: var(--gray-light); }
        .benefits-container { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; margin-bottom: 60px; }
        .benefit-card { background: white; padding: 40px 30px; border-radius: 20px; text-align: center; transition: all 0.3s; cursor: pointer; }
        .benefit-card:hover { transform: translateY(-5px); box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
        .benefit-icon { width: 80px; height: 80px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 24px; }
        .benefit-icon svg { font-size: 40px; color: white; }
        .financial .benefit-icon { background: var(--primary-blue); }
        .environmental .benefit-icon { background: var(--green); }
        .operational .benefit-icon { background: var(--light-blue); }
        .benefit-card h3 { font-size: 24px; font-weight: 700; margin-bottom: 16px; }
        .benefit-card p { color: var(--gray); margin-bottom: 20px; line-height: 1.6; }
        .benefit-stats { display: inline-block; background: rgba(16, 185, 129, 0.1); padding: 6px 12px; border-radius: 20px; font-size: 14px; color: var(--green); font-weight: 600; }
        .testimonials { margin-bottom: 60px; }
        .testimonials-title { text-align: center; font-size: 28px; font-weight: 700; margin-bottom: 40px; }
        .testimonial-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }
        .testimonial-card { background: white; padding: 30px; border-radius: 16px; }
        .quote-icon { color: var(--green); font-size: 30px; opacity: 0.3; margin-bottom: 16px; }
        .testimonial-card p { font-size: 16px; line-height: 1.6; margin-bottom: 20px; font-style: italic; }
        .testimonial-author { border-top: 1px solid #e5e7eb; padding-top: 16px; }
        .testimonial-author strong { display: block; margin-bottom: 4px; }
        .testimonial-author span { font-size: 14px; color: var(--gray); }
        .cta-banner { background: linear-gradient(135deg, var(--dark-bg), #111827); border-radius: 20px; padding: 60px; text-align: center; }
        .cta-content h3 { font-size: 32px; color: white; margin-bottom: 16px; }
        .cta-content p { color: var(--gray); margin-bottom: 30px; }
        .btn-cta { background: var(--green); color: white; border: none; padding: 14px 32px; border-radius: 10px; font-size: 16px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: all 0.3s; }
        .btn-cta:hover { background: var(--light-blue); transform: translateY(-2px); }
        
        /* Footer */
        .footer { background: var(--dark-bg); padding: 60px 0 30px; color: white; }
        .footer-grid { display: grid; grid-template-columns: 2fr repeat(4, 1fr); gap: 40px; margin-bottom: 50px; }
        .footer-logo { display: flex; align-items: center; gap: 10px; font-size: 24px; font-weight: 800; margin-bottom: 20px; }
        .footer-description { color: var(--gray); line-height: 1.6; margin-bottom: 20px; }
        .social-links { display: flex; gap: 16px; }
        .social-links a { color: var(--gray); transition: color 0.3s; font-size: 20px; }
        .social-links a:hover { color: var(--green); }
        .footer-col h4 { font-size: 18px; font-weight: 700; margin-bottom: 20px; }
        .footer-col ul { list-style: none; }
        .footer-col ul li { margin-bottom: 12px; }
        .footer-col ul li a { color: var(--gray); text-decoration: none; transition: color 0.3s; }
        .footer-col ul li a:hover { color: var(--green); }
        .contact-info li { display: flex; align-items: center; gap: 10px; color: var(--gray); margin-bottom: 12px; }
        .footer-bottom { border-top: 1px solid rgba(255,255,255,0.1); padding-top: 30px; display: flex; justify-content: space-between; align-items: center; }
        .footer-badges { display: flex; gap: 16px; }
        .badge { background: rgba(16, 185, 129, 0.1); padding: 6px 12px; border-radius: 20px; font-size: 12px; color: var(--green); }
        
        /* Responsive */
        @media (max-width: 1024px) {
          .hero-title { font-size: 40px; }
          .features-grid { grid-template-columns: repeat(2, 1fr); }
          .benefits-container { grid-template-columns: 1fr; }
          .testimonial-grid { grid-template-columns: 1fr; }
          .footer-grid { grid-template-columns: 1fr; }
          .hero-grid { grid-template-columns: 1fr; text-align: center; }
          .hero-stats { justify-content: center; }
          .hero-buttons { justify-content: center; }
          .future-grid { grid-template-columns: 1fr; }
          .preview-stats { grid-template-columns: 1fr; }
          .floating-card { display: none; }
        }
        @media (max-width: 768px) {
          .nav-links { display: none; }
          .mobile-menu-btn { display: flex; }
          .features-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
