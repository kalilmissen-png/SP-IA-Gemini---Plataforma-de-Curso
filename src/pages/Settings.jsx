import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import DashboardLayout from '../components/DashboardLayout'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

export default function Settings() {
  const { user, updateUser, theme, toggleTheme } = useAuth()
  const [notifications, setNotifications] = useState({
    emailDaysNoAccess: true,
    emailModuleComplete: true,
    emailCommunityReply: true,
    emailWeeklyChallenge: true
  })

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    progressVisible: true,
    promptsInGallery: true
  })

  const [newPassword, setNewPassword] = useState({ current: '', new: '', confirm: '' })

  const handleToggleNotification = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleTogglePrivacy = (key) => {
    setPrivacy(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <DashboardLayout title="Configurações">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* APARÊNCIA */}
        <Card>
          <h2 className="font-syne font-700 text-2xl text-text-primary mb-6">Aparência</h2>

          <div className="flex items-center justify-between p-4 bg-bg-card rounded-lg">
            <div>
              <p className="text-text-primary font-dm-sans font-600">Tema</p>
              <p className="text-text-secondary text-sm font-dm-sans">Escuro / Claro</p>
            </div>
            <button
              onClick={toggleTheme}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                theme === 'dark' ? 'bg-accent-primary' : 'bg-bg-secondary'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-text-primary transition-transform ${
                  theme === 'dark' ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </Card>

        {/* NOTIFICAÇÕES */}
        <Card>
          <h2 className="font-syne font-700 text-2xl text-text-primary mb-6">Notificações</h2>

          <div className="space-y-4">
            {[
              { key: 'emailDaysNoAccess', label: 'Email ao ficar 3 dias sem acesso', desc: 'Receba um lembrete para voltar aos estudos' },
              { key: 'emailModuleComplete', label: 'Email ao concluir módulo', desc: 'Celebre suas conquistas' },
              { key: 'emailCommunityReply', label: 'Email ao resposta na comunidade', desc: 'Saiba quando alguém respondeu seu comentário' },
              { key: 'emailWeeklyChallenge', label: 'Notificação de novo desafio semanal', desc: 'Fique sabendo dos novos desafios' }
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between p-4 bg-bg-card rounded-lg">
                <div>
                  <p className="text-text-primary font-dm-sans font-600">{item.label}</p>
                  <p className="text-text-secondary text-sm font-dm-sans">{item.desc}</p>
                </div>
                <button
                  onClick={() => handleToggleNotification(item.key)}
                  className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                    notifications[item.key] ? 'bg-accent-primary' : 'bg-bg-secondary'
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full bg-text-primary transition-transform ${
                      notifications[item.key] ? 'translate-x-7' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </Card>

        {/* CONTA */}
        <Card>
          <h2 className="font-syne font-700 text-2xl text-text-primary mb-6">Conta</h2>

          <div className="space-y-4">
            <div>
              <label className="text-text-primary font-dm-sans font-600 block mb-2">Email</label>
              <p className="text-text-secondary font-dm-sans">{user?.email}</p>
              <Button variant="secondary" size="sm" className="mt-2">Alterar Email</Button>
            </div>

            <div className="border-t border-border-subtle pt-4">
              <label className="text-text-primary font-dm-sans font-600 block mb-4">Alterar Senha</label>
              <div className="space-y-3">
                <Input placeholder="Senha atual" type="password" />
                <Input placeholder="Nova senha" type="password" />
                <Input placeholder="Confirmar nova senha" type="password" />
                <Button variant="primary">Alterar Senha</Button>
              </div>
            </div>

            <div className="border-t border-border-subtle pt-4">
              <label className="text-text-primary font-dm-sans font-600 block mb-2">Idioma</label>
              <select className="w-full bg-bg-card border border-border-subtle rounded-lg px-4 py-2 text-text-primary font-dm-sans focus:outline-none focus:border-accent-primary">
                <option>🇧🇷 Português (Brasil)</option>
                <option>🇺🇸 English</option>
              </select>
            </div>
          </div>
        </Card>

        {/* PRIVACIDADE */}
        <Card>
          <h2 className="font-syne font-700 text-2xl text-text-primary mb-6">Privacidade</h2>

          <div className="space-y-4">
            {[
              { key: 'profileVisible', label: 'Mostrar perfil na comunidade', desc: 'Outros alunos podem ver seu perfil e seus dados' },
              { key: 'progressVisible', label: 'Mostrar progresso no feed de atividade', desc: 'Sua atividade será visível na comunidade' },
              { key: 'promptsInGallery', label: 'Permitir prompts na galeria semanal', desc: 'Seus melhores prompts podem ser apresentados' }
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between p-4 bg-bg-card rounded-lg">
                <div>
                  <p className="text-text-primary font-dm-sans font-600">{item.label}</p>
                  <p className="text-text-secondary text-sm font-dm-sans">{item.desc}</p>
                </div>
                <button
                  onClick={() => handleTogglePrivacy(item.key)}
                  className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                    privacy[item.key] ? 'bg-accent-primary' : 'bg-bg-secondary'
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full bg-text-primary transition-transform ${
                      privacy[item.key] ? 'translate-x-7' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </Card>

        {/* ZONA DE PERIGO */}
        <Card className="border-danger/50">
          <h2 className="font-syne font-700 text-2xl text-danger mb-6">Zona de Perigo</h2>

          <div className="p-4 bg-danger/10 border border-danger/50 rounded-lg">
            <p className="text-danger font-dm-sans mb-4">
              Esta ação é irreversível. Todos os seus dados serão permanentemente deletados.
            </p>
            <Button variant="danger">🗑️ Excluir minha conta</Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
