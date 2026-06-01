import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Button from '../components/Button'
import Card from '../components/Card'
import ScrollReveal from '../components/ScrollReveal'

export default function Plans() {
  const navigate = useNavigate()

  return (
    <div className="bg-bg-primary min-h-screen pt-24">
      <Header isLanding={true} />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <button
          onClick={() => navigate(-1)}
          className="text-accent-primary hover:text-accent-light mb-8 flex items-center gap-2"
        >
          ← Voltar
        </button>

        <ScrollReveal>
          <h1 className="font-syne font-800 text-5xl text-text-primary mb-4">
            Escolha o plano ideal para o seu negócio.
          </h1>
          <p className="text-text-secondary text-lg font-dm-sans mb-12">
            Acesso completo ao MiniCurso IA Gemini · Prompts que Fazem seu Negócio Crescer
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            {
              plan: 'Early Bird',
              price: '147',
              badge: 'Primeiros 30 alunos',
              features: [
                'Acesso ao curso completo (7h)',
                'E-book 30+ prompts',
                'Templates Google Sheets',
                'Quizzes interativos',
                'Certificado',
                'Acesso vitalício'
              ],
              button: 'Garantir vaga com desconto',
              variant: 'secondary'
            },
            {
              plan: 'Individual',
              price: '197',
              badge: 'Mais popular',
              features: [
                'Tudo do Early Bird',
                'Canvas de posts',
                'Roteiro de entrevista',
                'Checklist semanas 1-2-3',
                'Cartão C.T.F.R.',
                'Estudo de caso simulado',
                'Acesso vitalício'
              ],
              button: 'Quero garantir minha vaga',
              variant: 'primary',
              highlighted: true
            },
            {
              plan: 'Turma (5+ pessoas)',
              price: '147/pessoa',
              badge: 'Desconto em equipe',
              features: [
                'Tudo do Individual',
                'Sessão de dúvidas em grupo',
                'Suporte dedicado',
                'Certificado para todos',
                'Acesso vitalício'
              ],
              button: 'Contratar para minha equipe',
              variant: 'secondary'
            }
          ].map((card, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <Card
                className={`flex flex-col ${
                  card.highlighted
                    ? 'border-2 border-accent-primary shadow-2xl shadow-accent-glow'
                    : 'border border-border-subtle'
                }`}
              >
                {card.badge && (
                  <div className="inline-block w-fit mb-4">
                    <span className="bg-accent-primary text-bg-primary text-xs font-dm-sans font-600 px-3 py-1 rounded-full">
                      {card.badge}
                    </span>
                  </div>
                )}

                <h3 className="font-syne font-700 text-2xl text-text-primary mb-2">
                  {card.plan}
                </h3>

                <div className="mb-6">
                  <span className="font-syne font-800 text-5xl text-text-primary">
                    R$ {card.price}
                  </span>
                  {!card.price.includes('/') && <span className="text-text-secondary text-sm">/uma vez</span>}
                </div>

                <div className="space-y-3 mb-8 flex-1">
                  {card.features.map((feature, j) => (
                    <p key={j} className="flex gap-3 text-text-secondary font-dm-sans text-sm">
                      <span className="text-accent-primary">✓</span>
                      {feature}
                    </p>
                  ))}
                </div>

                <Button
                  variant={card.variant}
                  size="lg"
                  className="w-full"
                  onClick={() => navigate(`/cadastro?plano=${card.plan.toLowerCase().replace(/[()]+/g, '')}`)}
                >
                  {card.button} →
                </Button>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center text-text-secondary text-sm font-dm-sans mb-12">
            <div>🛡️ <span className="font-600">Garantia de 7 dias</span></div>
            <div>🎓 <span className="font-600">Certificado de conclusão</span></div>
            <div>🔓 <span className="font-600">Acesso vitalício</span></div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <Card className="bg-accent-glow border-border-accent text-center p-8">
            <p className="text-text-primary font-dm-sans mb-4">
              Ainda tem dúvidas? Fale com o time →
            </p>
            <Button
              variant="primary"
              onClick={() => navigate('/cadastro?origem=duvida')}
            >
              Entrar em Contato
            </Button>
          </Card>
        </ScrollReveal>
      </div>
    </div>
  )
}
