import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Logo from '../components/Logo'
import Input from '../components/Input'
import Button from '../components/Button'
import Card from '../components/Card'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const validateForm = () => {
    const newErrors = {}

    if (!formData.email.trim()) {
      newErrors.email = 'Email é obrigatório'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido'
    }

    if (!formData.password) {
      newErrors.password = 'Senha é obrigatória'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)
    setTimeout(() => {
      if (login(formData.email)) {
        navigate('/dashboard')
      } else {
        setErrors({ form: 'Email ou senha inválidos' })
      }
      setLoading(false)
    }, 1000)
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

  return (
    <div className="bg-bg-primary min-h-screen flex flex-col items-center justify-center px-4">
      <div className="mb-8">
        <Logo size="md" />
      </div>

      <Card className="max-w-md w-full border-border-subtle">
        <h1 className="font-syne font-700 text-2xl text-text-primary mb-2">
          Acessar minha conta
        </h1>
        <p className="text-text-secondary font-dm-sans mb-6">
          Bem-vindo de volta.
        </p>

        {errors.form && (
          <div className="bg-danger/10 border border-danger rounded-lg p-3 mb-4">
            <p className="text-danger text-sm font-dm-sans">{errors.form}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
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

          <div className="relative">
            <Input
              label="Senha"
              type={showPassword ? 'text' : 'password'}
              placeholder="Sua senha"
              value={formData.password}
              onChange={handleChange}
              name="password"
              error={errors.password}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-10 text-text-secondary hover:text-text-primary"
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            disabled={loading}
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>

        <p className="text-text-secondary text-sm font-dm-sans text-center mt-6">
          Não tem conta? <button
            onClick={() => window.open('https://wa.me/5511934041003')}
            className="text-accent-primary hover:text-accent-light"
          >
            Fale com o time
          </button>
        </p>
      </Card>

      <div className="mt-8 text-center text-text-muted text-xs font-dm-sans">
        <p>Demo: qualquer email funciona para teste</p>
        <p>Senha: qualquer valor funciona para teste</p>
      </div>
    </div>
  )
}
