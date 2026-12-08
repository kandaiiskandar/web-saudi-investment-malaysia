const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Contact', href: '#contact' },
]

function App() {
  const year = new Date().getFullYear()

  return (
    <div className="page">
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#home" className="brand">
            MySite
          </a>
          <nav aria-label="Main navigation">
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="home" className="hero">
        <div className="container hero-inner">
          <span className="badge">Deployment test</span>
          <h1>Hello, World!</h1>
          <p className="subtitle">My website is successfully deployed.</p>
        </div>
      </main>

      <footer id="contact" className="footer">
        <div className="container">
          <p>&copy; {year} MySite. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
