import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from './Logo'
import Button from './Button'
import { useAuth } from '../context/AuthContext'

export default function Header({ isLanding = true }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMenuOpen(false)
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-bg-primary/95 backdrop-blur-md border-b border-border-subtle'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <Logo size="md" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {isLanding && (
            <>
              <button
                onClick={() => scrollToSection('modulos')}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                Módulos
              </button>
              <button
                onClick={() => scrollToSection('instrutores')}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                Instrutores
              </button>
              <button
                onClick={() => scrollToSection('precos')}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                Preços
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                FAQ
              </button>
            </>
          )}
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-text-secondary">Olá, {user.name}</span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate('/dashboard')}
              >
                Dashboard
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  logout()
                  navigate('/')
                }}
              >
                Sair
              </Button>
            </div>
          ) : (
            <>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate('/login')}
              >
                Entrar
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate('/planos')}
              >
                Garantir vaga
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-text-primary"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-bg-secondary/95 backdrop-blur-md border-t border-border-subtle animate-slideDown">
          <div className="px-4 py-4 space-y-3">
            {isLanding && (
              <>
                <button
                  onClick={() => scrollToSection('modulos')}
                  className="block w-full text-left text-text-secondary hover:text-text-primary py-2 transition-colors"
                >
                  Módulos
                </button>
                <button
                  onClick={() => scrollToSection('instrutores')}
                  className="block w-full text-left text-text-secondary hover:text-text-primary py-2 transition-colors"
                >
                  Instrutores
                </button>
                <button
                  onClick={() => scrollToSection('precos')}
                  className="block w-full text-left text-text-secondary hover:text-text-primary py-2 transition-colors"
                >
                  Preços
                </button>
                <button
                  onClick={() => scrollToSection('faq')}
                  className="block w-full text-left text-text-secondary hover:text-text-primary py-2 transition-colors"
                >
                  FAQ
                </button>
              </>
            )}
            {user ? (
              <>
                <Button
                  variant="secondary"
                  size="md"
                  className="w-full"
                  onClick={() => navigate('/dashboard')}
                >
                  Dashboard
                </Button>
                <Button
                  variant="ghost"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    logout()
                    navigate('/')
                    setMenuOpen(false)
                  }}
                >
                  Sair
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="secondary"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    navigate('/login')
                    setMenuOpen(false)
                  }}
                >
                  Entrar
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    navigate('/planos')
                    setMenuOpen(false)
                  }}
                >
                  Garantir vaga
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
