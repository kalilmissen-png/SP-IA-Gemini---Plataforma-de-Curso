import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'
import Input from '../components/Input'
import Textarea from '../components/Textarea'
import Button from '../components/Button'
import Card from '../components/Card'

export default function LeadCapture() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    message: ''
  })

  const plano = searchParams.get('plano')
  const origem = searchParams.get('origem')

  const getTitle = () => {
    if (plano === 'early-bird') return 'Quase lá! Garanta sua vaga Early Bird'
    if (plano === 'individual') return 'Quase lá! Reserve seu acesso individual'
    if (plano === 'turma') return 'Monte sua turma — fale com o time'
    if (origem === 'duvida' || origem === 'contato') return 'Fale com o nosso time'
    return 'Entre em contato'
  }

  const showMessage = plano === 'turma' || origem === 'duvida'

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório'
    if (!formData.surname.trim()) newErrors.surname = 'Sobrenome é obrigatório'
    if (!formData.email.trim()) {
      newErrors.email = 'Email é obrigatório'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido'
    }

    if (showMessage && !formData.message.trim()) {
      newErrors.message = 'Mensagem é obrigatória'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)
    setTimeout(() => {
      setSubmitted(true)
      setLoading(false)
    }, 1500)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  if (submitted) {
    return (
      <div className="bg-bg-primary min-h-screen flex items-center justify-center px-4">
        <Card className="max-w-md w-full text-center border-accent-primary">
          <div className="text-6xl mb-4">✓</div>
          <h1 className="font-syne font-700 text-3xl text-text-primary mb-2">
            Recebemos seu contato!
          </h1>
          <p className="text-text-secondary font-dm-sans mb-8">
            Em breve entraremos em contato para finalizar seu acesso.
          </p>
          <Button
            variant="primary"
            className="w-full"
            onClick={() => navigate('/')}
          >
            Voltar para a página do curso
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="bg-bg-primary min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="mb-8">
        <Logo size="md" />
      </div>

      <div className="inline-block border border-accent-primary rounded-full px-4 py-2 mb-8">
        <span className="text-accent-primary text-xs font-dm-sans font-500 uppercase tracking-wide">
          Escola de Negócios Saint Paul · 2026
        </span>
      </div>

      <Card className="max-w-md w-full border-border-subtle">
        <h1 className="font-syne font-700 text-2xl text-text-primary mb-2">
          {getTitle()}
        </h1>
        <p className="text-text-secondary font-dm-sans mb-6">
          Preencha abaixo e entraremos em contato para finalizar seu acesso.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Nome"
            placeholder="Seu nome"
            value={formData.name}
            onChange={handleChange}
            name="name"
            error={errors.name}
            required
          />

          <Input
            label="Sobrenome"
            placeholder="Seu sobrenome"
            value={formData.surname}
            onChange={handleChange}
            name="surname"
            error={errors.surname}
            required
          />

          <Input
            label="Email"
            type="email"
            placeholder="seu@email.com"
            value={formData.email}
            onChange={handleChange}
            name="email"
            error={errors.email}
            required
          />

          {showMessage && (
            <Textarea
              label="Mensagem (deixe mais detalhes para que possamos ajudar melhor)"
              placeholder="Conte um pouco mais sobre sua situação..."
              value={formData.message}
              onChange={handleChange}
              name="message"
              error={errors.message}
              rows={4}
              maxLength={500}
            />
          )}

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            disabled={loading}
          >
            {loading ? 'Enviando...' : 'Quero garantir meu acesso →'}
          </Button>
        </form>

        <p className="text-text-muted text-xs font-dm-sans text-center mt-6">
          🔒 Seus dados estão seguros. Não compartilhamos com terceiros.
        </p>
      </Card>
    </div>
  )
}
