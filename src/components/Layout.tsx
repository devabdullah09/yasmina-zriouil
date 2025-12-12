import { Link, useLocation } from 'react-router-dom'
import './Layout.css'

interface LayoutProps {
  children: React.ReactNode
}

function Layout({ children }: LayoutProps) {
  const location = useLocation()

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-top">
          <Link to="/" className="brand">
            <h1>YASMINA ZRIOUIL</h1>
          </Link>
        </div>
        
        <div className="sidebar-bottom">
          <nav className="nav-links">
            <Link 
              to="/about" 
              className={location.pathname === '/about' ? 'active' : ''}
            >
              About Yasmina Zriouil
            </Link>
            <a href="#contact">Contact Us</a>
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
