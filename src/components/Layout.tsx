import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Layout.css'

interface LayoutProps {
  children: React.ReactNode
}

function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    // Prevent body scroll when mobile menu is open
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-top">
          <Link to="/" className="brand" onClick={closeMobileMenu}>
            <h1>YASMINA ZRIOUIL</h1>
          </Link>
          <button 
            className="mobile-menu-toggle"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
        
        <div className={`sidebar-bottom ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <nav className="nav-links">
            <Link 
              to="/about" 
              className={location.pathname === '/about' ? 'active' : ''}
              onClick={closeMobileMenu}
            >
              About Yasmina Zriouil
            </Link>
            <a href="#contact" onClick={closeMobileMenu}>Contact Us</a>
            <a href="https://yedder-world-8ef6.vercel.app/" target="_blank" rel="noopener noreferrer">
              yedderword.com→
            </a>
            <a href="https://sahar-camp.vercel.app/" target="_blank" rel="noopener noreferrer">
              sahartcamp.com→
            </a>
            <a href="https://lakahina.vercel.app/" target="_blank" rel="noopener noreferrer">
              lakahina.ma→
            </a>
          </nav>
        </div>
      </aside>

      <main className="main-content">
        {children}
      </main>
    </div>
  )
}

export default Layout
