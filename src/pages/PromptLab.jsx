import { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import Button from '../components/Button'
import Card from '../components/Card'
import Textarea from '../components/Textarea'

export default function PromptLab() {
  const [promptInput, setPromptInput] = useState('')
  const [evaluated, setEvaluated] = useState(false)
  const [loading, setLoading] = useState(false)
  const [xpGained, setXpGained] = useState(false)

  const scores = {
    clarity: 8,
    specificity: 7,
    applicability: 9,
    creativity: 6
  }

  const totalScore = Object.values(scores).reduce((a, b) => a + b) / 4 * 10
  const xpValue = Math.floor(totalScore / 10) * 5

  const handleEvaluate = () => {
    if (!promptInput.trim()) return

    setLoading(true)
    setTimeout(() => {
      setEvaluated(true)
      setLoading(false)
      setTimeout(() => setXpGained(true), 500)
    }, 2000)
  }

  return (
    <DashboardLayout title="Lab de Prompts">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Prompt Input */}
          <div>
            <h2 className="font-syne font-700 text-2xl text-text-primary mb-4">
              Escreva · Avalie · Ganhe XP
            </h2>
            <Card>
              <Textarea
                placeholder="Escreva seu prompt aqui usando o Framework C.T.F.R. ..."
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                rows={8}
              />
              <Button
                variant="primary"
                size="lg"
                className="w-full mt-4"
                onClick={handleEvaluate}
                disabled={loading || !promptInput.trim()}
              >
                {loading ? '⏳ Avaliando...' : '🔍 Avaliar Prompt'}
              </Button>
            </Card>
          </div>

          {/* Evaluation Results */}
          <div>
            {evaluated && (
              <div>
                <h2 className="font-syne font-700 text-2xl text-text-primary mb-4">
                  Resultado da Avaliação
                </h2>
                <Card className="border-accent-primary/50">
                  <div className="space-y-4 mb-6">
                    {[
                      { label: 'Clareza', score: scores.clarity },
                      { label: 'Especificidade', score: scores.specificity },
                      { label: 'Aplicabilidade', score: scores.applicability },
                      { label: 'Criatividade', score: scores.creativity }
                    ].map((item, i) => (
                      <div key={i} className="animate-reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-text-secondary font-dm-sans font-500">{item.label}</p>
                          <p className="font-syne font-700 text-text-primary">{item.score}/10</p>
                        </div>
                        <div className="w-full bg-bg-card rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-accent-primary h-full transition-all duration-700"
                            style={{ width: `${item.score * 10}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-accent-glow border border-border-accent rounded-lg p-4 mb-6">
                    <p className="font-syne font-800 text-3xl text-text-primary">
                      {totalScore.toFixed(0)}/100
                    </p>
                    <p className="text-text-secondary font-dm-sans mt-2">
                      {totalScore >= 80 ? '🎯 Excelente!' : totalScore >= 60 ? '👍 Bom!' : '📈 Continue melhorando!'}
                    </p>
                  </div>

                  <div className="bg-bg-card border border-border-subtle rounded-lg p-4 mb-6">
                    <p className="text-text-secondary font-dm-sans text-sm leading-relaxed">
                      <strong>Feedback:</strong> Seu prompt está muito bem estruturado. Apenas adicione mais detalhes no formato esperado para ganhar os últimos pontos.
                    </p>
                  </div>

                  {xpGained && (
                    <div className="text-center p-4 bg-accent-primary/10 border border-accent-primary rounded-lg">
                      <p className="font-syne font-700 text-xl text-accent-primary animate-pulse">
                        +{xpValue} XP 🎉
                      </p>
                    </div>
                  )}

                  <Button
                    variant="secondary"
                    className="w-full mt-4"
                    onClick={() => {
                      setEvaluated(false)
                      setPromptInput('')
                      setXpGained(false)
                    }}
                  >
                    Avaliar Outro Prompt
                  </Button>
                </Card>
              </div>
            )}

            {!evaluated && (
              <div>
                <h2 className="font-syne font-700 text-2xl text-text-primary mb-4">
                  Desafio da Semana
                </h2>
                <Card className="border-accent-primary/30 mb-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-syne font-600 text-lg text-text-primary">
                        Crie um prompt para análise SWOT
                      </h3>
                      <p className="text-text-secondary text-sm font-dm-sans mt-2">
                        Use o Framework C.T.F.R. para criar um prompt que analise os pontos fortes, fracos, oportunidades e ameaças de uma empresa.
                      </p>
                    </div>
                    <div className="text-3xl">🎯</div>
                  </div>
                  <div className="flex items-center gap-2 text-accent-primary font-dm-sans text-sm">
                    <span>⏱️ Reseta em 5 dias</span>
                  </div>
                </Card>

                <Card>
                  <h3 className="font-syne font-600 text-lg text-text-primary mb-4">
                    Top 3 da Semana
                  </h3>
                  <div className="space-y-3">
                    {[
                      { name: 'María García', score: 95 },
                      { name: 'João Silva', score: 92 },
                      { name: 'Ana Costa', score: 88 }
                    ].map((user, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-bg-card rounded-lg">
                        <div className="flex items-center gap-3">
                          <span className="font-syne font-800 text-accent-primary">{i + 1}</span>
                          <span className="text-text-primary font-dm-sans font-500">{user.name}</span>
                        </div>
                        <span className="font-syne font-700 text-text-secondary">{user.score}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>

        {/* Prompt Gallery */}
        <div className="mt-12">
          <h2 className="font-syne font-700 text-2xl text-text-primary mb-6">
            Galeria de Prompts
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                author: 'Miguel Santos',
                score: 95,
                preview: 'Contexto: Você é especialista em marketing digital...'
              },
              {
                author: 'Carolina Dias',
                score: 92,
                preview: 'Tarefa: Analise a concorrência do meu e-commerce...'
              },
              {
                author: 'Roberto Costa',
                score: 88,
                preview: 'Formato: Crie uma lista de ideias de conteúdo...'
              }
            ].map((item, i) => (
              <Card key={i} hover>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-accent-primary/20 border border-accent-primary flex items-center justify-center">
                    <span className="font-syne font-700 text-accent-primary">
                      {item.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-text-primary font-dm-sans font-600 text-sm">{item.author}</p>
                    <p className="text-accent-primary font-syne font-700">{item.score} pts</p>
                  </div>
                </div>
                <p className="text-text-secondary font-dm-sans text-sm mb-4 line-clamp-2">
                  {item.preview}
                </p>
                <div className="flex items-center justify-between">
                  <button className="text-accent-primary hover:text-accent-light font-dm-sans text-sm">
                    👍 {Math.floor(Math.random() * 50)}
                  </button>
                  <Button variant="ghost" size="sm">
                    Ver Mais
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
