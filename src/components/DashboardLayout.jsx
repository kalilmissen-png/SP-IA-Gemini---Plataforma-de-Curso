import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Logo from './Logo'
import Button from './Button'
import Modal from './Modal'

export default function DashboardLayout({ children, title }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout, theme, toggleTheme } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false)
  const [helpModalOpen, setHelpModalOpen] = useState(false)

  const modules = [
    { id: 1, title: 'O que é IA e como conversar com ela', progress: 100 },
    { id: 2, title: 'Prompts para Comercial e Marketing', progress: 50 },
    { id: 3, title: 'Prompts para Finanças', progress: 0 },
    { id: 4, title: 'Prompts para Estratégia e Planejamento', progress: 0 },
    { id: 5, title: 'Prompts para Atração e Retenção de Talentos', progress: 0 },
    { id: 6, title: 'Prompts Avançados e Seu Plano de Ação', progress: 0 }
  ]

  const lessons = [
    { id: 'intro-1', title: '1.1 Introdução', status: 'done' },
    { id: 'intro-2', title: '1.2 Conceitos Básicos', status: 'done' },
    { id: 'mod1-1', title: '1.3 O Framework C.T.F.R.', status: 'done' },
    { id: 'mod1-2', title: '1.4 Construindo seu Primeiro Prompt', status: 'current' },
    { id: 'mod1-3', title: '1.5 Exercício Prático', status: 'locked' }
  ]

  const navItems = [
    { label: 'Dashboard', icon: '🏠', href: '/dashboard' },
    { label: 'Lab de Prompts', icon: '🔬', href: '/dashboard/lab', badge: 'Novo' },
    { label: 'Comunidade', icon: '👥', href: '/dashboard/comunidade' },
    { label: 'Conquistas', icon: '🏆', href: '/dashboard/conquistas' },
    { label: 'Certificado', icon: '🎓', href: '/dashboard/certificado' }
  ]

  return (
    <div className={`min-h-screen bg-bg-primary ${theme === 'light' ? 'light-mode' : ''}`}>
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 w-60 h-screen bg-bg-secondary border-r border-border-subtle z-30 transform transition-transform duration-300 md:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-border-subtle">
          <Link to="/" className="flex items-center gap-2">
            <Logo size="sm" />
          </Link>
        </div>

        {/* User Card */}
        <div className="p-6 border-b border-border-subtle">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-bg-terminal border border-accent-primary flex items-center justify-center">
              <span className="font-syne font-700 text-accent-primary">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1">
              <p className="font-syne font-600 text-text-primary text-sm">{user?.name}</p>
              <p className="text-text-muted text-xs">🎯 {user?.level}</p>
            </div>
          </div>
          <div className="bg-bg-card rounded-lg p-3">
            <p className="text-text-muted text-xs font-dm-sans mb-2">Progresso XP</p>
            <div className="w-full bg-bg-primary rounded-full h-2 mb-2 overflow-hidden">
              <div
                className="bg-accent-primary h-full transition-all duration-300"
                style={{ width: '80%' }}
              ></div>
            </div>
            <p className="text-text-primary text-xs font-dm-sans font-600">{user?.xp}/300 XP</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-6 space-y-2 border-b border-border-subtle">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                location.pathname === item.href
                  ? 'bg-accent-primary text-text-primary'
                  : 'text-text-secondary hover:bg-bg-card'
              }`}
            >
              <span>{item.icon}</span>
              <span className="font-dm-sans font-500 flex-1">{item.label}</span>
              {item.badge && (
                <span className="bg-danger text-white text-xs px-2 py-1 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Modules */}
        <div className="p-6 border-b border-border-subtle max-h-64 overflow-y-auto">
          <h3 className="font-syne font-600 text-text-primary text-sm mb-4">Módulos</h3>
          <div className="space-y-3">
            {modules.map((module) => (
              <div key={module.id}>
                <p className="text-text-muted text-xs font-dm-sans mb-1">{module.title}</p>
                <div className="w-full bg-bg-card rounded-full h-1 overflow-hidden">
                  <div
                    className="bg-accent-primary h-full transition-all duration-300"
                    style={{ width: `${module.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Links */}
        <div className="p-6 space-y-2">
          <Link
            to="/dashboard/perfil"
            className="block text-text-secondary hover:text-text-primary text-sm font-dm-sans py-2"
          >
            👤 Meu Perfil
          </Link>
          <Link
            to="/dashboard/configuracoes"
            className="block text-text-secondary hover:text-text-primary text-sm font-dm-sans py-2"
          >
            ⚙️ Configurações
          </Link>
          <button
            onClick={() => {
              logout()
              navigate('/')
            }}
            className="block text-text-secondary hover:text-text-primary text-sm font-dm-sans py-2 w-full text-left"
          >
            🚪 Sair
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="md:ml-60">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-bg-secondary border-b border-border-subtle">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden text-text-primary"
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
              <h1 className="font-syne font-700 text-xl text-text-primary">{title}</h1>
            </div>

            <div className="flex items-center gap-4">
              <button className="text-text-secondary hover:text-text-primary">
                🔔
              </button>

              <div className="relative">
                <button
                  onClick={() => setAvatarMenuOpen(!avatarMenuOpen)}
                  className="w-10 h-10 rounded-full bg-bg-primary border border-accent-primary flex items-center justify-center hover:border-accent-light transition-colors"
                >
                  <span className="font-syne font-700 text-accent-primary">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                </button>

                {avatarMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-bg-secondary border border-border-subtle rounded-lg shadow-lg z-40">
                    <Link
                      to="/dashboard/perfil"
                      onClick={() => setAvatarMenuOpen(false)}
                      className="block px-4 py-2 text-text-secondary hover:text-text-primary hover:bg-bg-card"
                    >
                      👤 Meu Perfil
                    </Link>
                    <Link
                      to="/dashboard/configuracoes"
                      onClick={() => setAvatarMenuOpen(false)}
                      className="block px-4 py-2 text-text-secondary hover:text-text-primary hover:bg-bg-card"
                    >
                      ⚙️ Configurações
                    </Link>
                    <Link
                      to="/dashboard/certificado"
                      onClick={() => setAvatarMenuOpen(false)}
                      className="block px-4 py-2 text-text-secondary hover:text-text-primary hover:bg-bg-card"
                    >
                      🎓 Meus Certificados
                    </Link>
                    <button
                      onClick={() => {
                        setHelpModalOpen(true)
                        setAvatarMenuOpen(false)
                      }}
                      className="block w-full text-left px-4 py-2 text-text-secondary hover:text-text-primary hover:bg-bg-card border-t border-border-subtle"
                    >
                      ❓ Ajuda
                    </button>
                    <button
                      onClick={() => {
                        logout()
                        navigate('/')
                        setAvatarMenuOpen(false)
                      }}
                      className="block w-full text-left px-4 py-2 text-danger hover:bg-danger/10 border-t border-border-subtle"
                    >
                      🚪 Sair
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-6">
          {children}
        </main>
      </div>

      {/* Help Modal */}
      <Modal isOpen={helpModalOpen} onClose={() => setHelpModalOpen(false)} title="Central de Ajuda">
        <div className="space-y-4">
          <div>
            <h3 className="font-syne font-600 text-text-primary mb-2">Dúvidas?</h3>
            <p className="text-text-secondary font-dm-sans text-sm mb-4">
              Entre em contato conosco via WhatsApp.
            </p>
            <Button
              variant="primary"
              className="w-full"
              onClick={() => window.open('https://wa.me/5511934041003')}
            >
              Abrir WhatsApp →
            </Button>
          </div>
          <div className="border-t border-border-subtle pt-4">
            <p className="text-text-muted text-xs font-dm-sans">
              📧 Email: contato@stpaulschool.com<br/>
              📱 WhatsApp: 11 934041003<br/>
              ⏰ Seg-Sex: 9h-18h
            </p>
          </div>
        </div>
      </Modal>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-20"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  )
}
