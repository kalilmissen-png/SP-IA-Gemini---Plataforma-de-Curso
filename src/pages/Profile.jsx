import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import DashboardLayout from '../components/DashboardLayout'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import Textarea from '../components/Textarea'

export default function Profile() {
  const { user, updateUser } = useAuth()
  const [editing, setEditing] = useState({})
  const [formData, setFormData] = useState({
    name: user?.name || '',
    title: user?.title || '',
    bio: user?.bio || '',
    location: user?.location || '',
    linkedin: user?.linkedIn || ''
  })

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = (field) => {
    updateUser({ [field]: formData[field] })
    setEditing(prev => ({ ...prev, [field]: false }))
  }

  const avatarOptions = [
    { initials: 'KM', color: 'bg-blue-500' },
    { initials: 'AB', color: 'bg-purple-500' },
    { initials: 'CD', color: 'bg-pink-500' },
    { initials: 'EF', color: 'bg-green-500' },
    { initials: 'GH', color: 'bg-yellow-500' },
    { initials: 'IJ', color: 'bg-red-500' },
    { initials: 'KL', color: 'bg-indigo-500' },
    { initials: 'MN', color: 'bg-cyan-500' },
    { initials: 'OP', color: 'bg-orange-500' },
    { initials: 'QR', color: 'bg-teal-500' },
    { initials: 'ST', color: 'bg-rose-500' },
    { initials: 'UV', color: 'bg-violet-500' }
  ]

  return (
    <DashboardLayout title="Meu Perfil">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Avatar Section */}
        <Card>
          <h2 className="font-syne font-700 text-2xl text-text-primary mb-6">Sua Foto</h2>

          <div className="flex flex-col items-center gap-8">
            <div className="w-32 h-32 rounded-full bg-bg-terminal border-2 border-accent-primary flex items-center justify-center">
              <span className="font-syne font-800 text-4xl text-accent-primary">
                {user?.name?.substring(0, 2).toUpperCase()}
              </span>
            </div>

            <div className="w-full">
              <p className="text-text-secondary font-dm-sans mb-4 text-sm">
                Escolha um dos avatares abaixo:
              </p>
              <div className="grid grid-cols-6 md:grid-cols-8 gap-4">
                {avatarOptions.map((avatar, i) => (
                  <button
                    key={i}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-syne font-700 border-2 border-transparent hover:border-accent-primary transition-all"
                    style={{ backgroundColor: `hsl(${i * 30}, 70%, 60%)` }}
                  >
                    {avatar.initials.charAt(0)}
                  </button>
                ))}
              </div>
            </div>

            <Button variant="secondary">📤 Enviar Foto</Button>
          </div>
        </Card>

        {/* Profile Information */}
        <Card>
          <h2 className="font-syne font-700 text-2xl text-text-primary mb-6">Informações Pessoais</h2>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-text-primary font-syne font-600">Nome Completo</label>
                {!editing.name && (
                  <button
                    onClick={() => setEditing(prev => ({ ...prev, name: true }))}
                    className="text-accent-primary hover:text-accent-light text-sm"
                  >
                    ✏️ Editar
                  </button>
                )}
              </div>
              {editing.name ? (
                <div className="flex gap-2">
                  <Input
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                  <Button variant="primary" onClick={() => handleSave('name')}>Salvar</Button>
                </div>
              ) : (
                <p className="text-text-secondary font-dm-sans">{user?.name}</p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-text-primary font-syne font-600">Título Profissional</label>
                {!editing.title && (
                  <button
                    onClick={() => setEditing(prev => ({ ...prev, title: true }))}
                    className="text-accent-primary hover:text-accent-light text-sm"
                  >
                    ✏️ Editar
                  </button>
                )}
              </div>
              {editing.title ? (
                <div className="flex gap-2">
                  <Input
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    placeholder="ex: Empreendedor"
                  />
                  <Button variant="primary" onClick={() => handleSave('title')}>Salvar</Button>
                </div>
              ) : (
                <p className="text-text-secondary font-dm-sans">{formData.title || 'Não preenchido'}</p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-text-primary font-syne font-600">Bio (máx 160 caracteres)</label>
                {!editing.bio && (
                  <button
                    onClick={() => setEditing(prev => ({ ...prev, bio: true }))}
                    className="text-accent-primary hover:text-accent-light text-sm"
                  >
                    ✏️ Editar
                  </button>
                )}
              </div>
              {editing.bio ? (
                <div className="flex gap-2">
                  <Textarea
                    value={formData.bio}
                    onChange={(e) => handleChange('bio', e.target.value)}
                    rows={3}
                    maxLength={160}
                  />
                  <Button variant="primary" onClick={() => handleSave('bio')}>Salvar</Button>
                </div>
              ) : (
                <p className="text-text-secondary font-dm-sans">{formData.bio || 'Não preenchido'}</p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-text-primary font-syne font-600">Localização</label>
                {!editing.location && (
                  <button
                    onClick={() => setEditing(prev => ({ ...prev, location: true }))}
                    className="text-accent-primary hover:text-accent-light text-sm"
                  >
                    ✏️ Editar
                  </button>
                )}
              </div>
              {editing.location ? (
                <div className="flex gap-2">
                  <Input
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    placeholder="São Paulo, Brasil"
                  />
                  <Button variant="primary" onClick={() => handleSave('location')}>Salvar</Button>
                </div>
              ) : (
                <p className="text-text-secondary font-dm-sans">{formData.location || 'Não preenchido'}</p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-text-primary font-syne font-600">LinkedIn</label>
                {!editing.linkedin && (
                  <button
                    onClick={() => setEditing(prev => ({ ...prev, linkedin: true }))}
                    className="text-accent-primary hover:text-accent-light text-sm"
                  >
                    ✏️ Editar
                  </button>
                )}
              </div>
              {editing.linkedin ? (
                <div className="flex gap-2">
                  <Input
                    value={formData.linkedin}
                    onChange={(e) => handleChange('linkedin', e.target.value)}
                    placeholder="linkedin.com/in/seu-perfil"
                  />
                  <Button variant="primary" onClick={() => handleSave('linkedin')}>Salvar</Button>
                </div>
              ) : (
                <p className="text-text-secondary font-dm-sans">{formData.linkedin || 'Não preenchido'}</p>
              )}
            </div>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h3 className="font-syne font-600 text-lg text-text-primary mb-4">Progresso</h3>
            <div className="space-y-3">
              <div>
                <p className="text-text-secondary text-sm font-dm-sans mb-2">Nível Atual</p>
                <p className="font-syne font-800 text-2xl text-accent-primary">{user?.level}</p>
              </div>
              <div>
                <p className="text-text-secondary text-sm font-dm-sans mb-2">XP</p>
                <p className="font-syne font-800 text-2xl text-text-primary">{user?.xp}/300</p>
                <div className="w-full bg-bg-card rounded-full h-2 mt-2 overflow-hidden">
                  <div className="bg-accent-primary h-full" style={{ width: '80%' }}></div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-syne font-600 text-lg text-text-primary mb-4">Estatísticas</h3>
            <div className="space-y-3">
              <p className="text-text-secondary font-dm-sans">
                <strong>Membro desde:</strong> {user?.memberSince}
              </p>
              <p className="text-text-secondary font-dm-sans">
                <strong>Aulas concluídas:</strong> {user?.completedLessons?.length || 0}
              </p>
              <p className="text-text-secondary font-dm-sans">
                <strong>Capstone:</strong> {user?.capstoneStatus}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
