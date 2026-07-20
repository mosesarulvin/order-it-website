import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import DashboardPreview from './components/DashboardPreview'
import LogoCloud from './components/LogoCloud'
import Comparison from './components/Comparison'
import Integrations from './components/Integrations'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Navbar from './components/Navbar'
import Legal from './components/Legal'
import { useState, useEffect } from 'react'

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'privacy' | 'terms' | 'cookies'>('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  if (currentPage !== 'home') {
    return (
      <div className="app-wrapper">
        <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <Legal pageType={currentPage} onBack={() => setCurrentPage('home')} />
        <footer style={{ backgroundColor: 'var(--glass-bg)', padding: '2rem 1.5rem', borderTop: '1px solid var(--border-color)', color: 'var(--text-secondary)', textAlign: 'center' }}>
          <p>&copy; {new Date().getFullYear()} Order-It Platform. All rights reserved.</p>
        </footer>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <main>
        <Hero />
        <LogoCloud />
        <Features />
        <DashboardPreview />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <Comparison />
        <Integrations />
        <FAQ />
        <FinalCTA />
      </main>

      <footer style={{ backgroundColor: 'var(--glass-bg)', padding: '4rem 1.5rem 2rem', borderTop: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-1px', marginBottom: '1rem', color: 'var(--text-primary)' }}>
              <span className="text-gradient">Order</span>-It
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>The ultimate QR-code ordering platform for modern cafes and restaurants.</p>
          </div>
          <div>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '1.1rem' }}>Product</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <button onClick={() => setCurrentPage('home')} style={{ color: 'inherit', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>Features</button>
              <button onClick={() => setCurrentPage('home')} style={{ color: 'inherit', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>Pricing</button>
              <button onClick={() => setCurrentPage('home')} style={{ color: 'inherit', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>How it Works</button>
              <button onClick={() => setCurrentPage('home')} style={{ color: 'inherit', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>FAQ</button>
            </div>
          </div>
          <div>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem', fontSize: '1.1rem' }}>Legal</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <button onClick={() => setCurrentPage('privacy')} style={{ color: 'inherit', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>Privacy Policy</button>
              <button onClick={() => setCurrentPage('terms')} style={{ color: 'inherit', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>Terms of Service</button>
              <button onClick={() => setCurrentPage('cookies')} style={{ color: 'inherit', background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', font: 'inherit' }}>Cookie Policy</button>
            </div>
          </div>
        </div>
        <div className="container" style={{ textAlign: 'center', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)', fontSize: '0.85rem' }}>
          <p>&copy; {new Date().getFullYear()} Order-It Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
