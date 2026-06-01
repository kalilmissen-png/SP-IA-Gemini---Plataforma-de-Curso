import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import ParticleCanvas from '../components/ParticleCanvas'
import ScrollReveal from '../components/ScrollReveal'
import Button from '../components/Button'
import Card from '../components/Card'
import Logo from '../components/Logo'

export default function Landing() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="bg-bg-primary min-h-screen">
      <Header isLanding={true} />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <ParticleCanvas />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          {/* Badge */}
          <ScrollReveal delay={100}>
            <div className="inline-block border border-accent-primary rounded-full px-4 py-2 mb-6">
              <span className="text-accent-primary text-xs font-dm-sans font-500 uppercase tracking-wide">
                Escola de Negócios Saint Paul · 2026
              </span>
            </div>
          </ScrollReveal>

          {/* Headline */}
          <ScrollReveal delay={300}>
            <h1 className="font-syne font-800 text-5xl md:text-6xl text-text-primary leading-tight mb-6">
              Prompts que Fazem seu
              <br />
              Negócio Crescer
            </h1>
          </ScrollReveal>

          {/* Subtitle */}
          <ScrollReveal delay={500}>
            <p className="text-lg md:text-xl text-text-secondary font-dm-sans font-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Aprenda a usar o Google Gemini em 7 horas e transforme Marketing, Finanças, Estratégia e Gestão de Pessoas do seu negócio — mesmo sem equipe ou experiência com IA.
            </p>
          </ScrollReveal>

          {/* CTA Buttons */}
          <ScrollReveal delay={700}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/planos')}
                className="w-full sm:w-auto"
              >
                Garantir minha vaga — R$ 197
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => document.getElementById('modulos').scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto"
              >
                Ver o conteúdo do curso
              </Button>
            </div>
          </ScrollReveal>

          {/* Metrics */}
          <ScrollReveal delay={900}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-text-secondary text-sm font-dm-sans font-400">
              <span>7 horas de conteúdo</span>
              <div className="hidden sm:block w-px h-4 bg-border-subtle"></div>
              <span>6 módulos práticos</span>
              <div className="hidden sm:block w-px h-4 bg-border-subtle"></div>
              <span>1 ferramenta gratuita</span>
            </div>
          </ScrollReveal>

          {/* Scroll Arrow */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-pulse">
            <svg className="w-6 h-6 text-accent-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* SECTION 2 - PROBLEM */}
      <section className="py-20 bg-bg-secondary">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollReveal>
            <p className="text-accent-primary text-xs font-dm-sans font-500 uppercase tracking-wide text-center mb-12">
              O problema que todo empreendedor conhece
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: '⏱️',
                title: 'Sem tempo para criar conteúdo consistente nas redes'
              },
              {
                icon: '📊',
                title: 'Decisões financeiras no "achismo", sem análise real'
              },
              {
                icon: '👥',
                title: 'Contratações erradas por falta de processo estruturado'
              }
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <Card hover>
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <p className="text-text-primary font-dm-sans">{item.title}</p>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <p className="text-center text-text-primary text-xl font-syne font-600">
              O Gemini resolve tudo isso. <span className="text-accent-primary">Você só precisa saber como pedir.</span>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 3 - VALUE PROPOSITION */}
      <section className="py-20 bg-bg-primary">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div>
                <p className="text-accent-primary text-xs font-dm-sans font-500 uppercase tracking-wide mb-4">
                  Por que este curso
                </p>
                <h2 className="font-syne font-700 text-4xl text-text-primary mb-6">
                  Uma ferramenta gratuita.<br />
                  Quatro áreas do seu negócio.<br />
                  Sete horas.
                </h2>
                <p className="text-text-secondary font-dm-sans leading-relaxed">
                  O Google Gemini já está integrado com Gmail, Google Sheets e Google Docs — ferramentas que você usa todo dia. Sem novas assinaturas. Sem instalações. Pronto para usar agora mesmo.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <Card className="border-accent-glow">
                <h3 className="font-syne font-600 text-xl text-text-primary mb-6">
                  Os 4Ds da IA para Empreendedores
                </h3>
                <div className="space-y-6">
                  {[
                    { title: 'Delegation', desc: 'Delegar tarefas repetitivas para a IA' },
                    { title: 'Discernment', desc: 'Saber quando confiar e quando questionar o output' },
                    { title: 'Description', desc: 'Descrever contexto com precisão para obter resultados' },
                    { title: 'Diligence', desc: 'Iterar, testar e melhorar os prompts continuamente' }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="text-accent-primary font-syne font-800 text-xl min-w-6">{item.title[0]}</div>
                      <div>
                        <p className="font-dm-sans font-500 text-text-primary">{item.title}</p>
                        <p className="text-text-secondary text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 4 - MODULES */}
      <section id="modulos" className="py-20 bg-bg-secondary">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollReveal>
            <p className="text-accent-primary text-xs font-dm-sans font-500 uppercase tracking-wide text-center mb-4">
              Conteúdo Programático
            </p>
            <h2 className="font-syne font-700 text-4xl text-text-primary text-center mb-12">
              6 módulos. Tudo prático.
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                num: 1,
                title: 'O que é IA e como conversar com ela',
                duration: '1h',
                area: 'Fundamentos',
                topics: ['O que é IA Generativa', 'Versões do Gemini', 'Framework C.T.F.R.', 'Erros comuns', 'Primeiro prompt']
              },
              {
                num: 2,
                title: 'Prompts para Comercial e Marketing',
                duration: '1h30',
                area: 'Marketing',
                topics: ['Copy para Ads/Email', 'Personas com Gemini', 'Análise de concorrência', 'Funil de vendas', 'Caso real']
              },
              {
                num: 3,
                title: 'Prompts para Finanças',
                duration: '1h',
                area: 'Finanças',
                topics: ['Análise de demonstrativos', 'Relatórios automatizados', 'Detecção de anomalias', 'Limitações críticas', 'Caso real']
              },
              {
                num: 4,
                title: 'Prompts para Estratégia e Planejamento',
                duration: '1h30',
                area: 'Estratégia',
                topics: ['SWOT e Canvas', 'OKRs com Gemini', 'Simulação de cenários', 'Validação de outputs', 'Caso real']
              },
              {
                num: 5,
                title: 'Prompts para Atração e Retenção de Talentos',
                duration: '1h',
                area: 'Pessoas',
                topics: ['Job Descriptions', 'Triagem de currículos', 'Onboarding personalizado', 'Bias em IA', 'Caso real']
              },
              {
                num: 6,
                title: 'Prompts Avançados e Seu Plano de Ação',
                duration: '1h',
                area: 'Integração',
                topics: ['Chain-of-Thought', 'Role Prompting', 'Tree of Thought', 'Biblioteca de prompts', 'Capstone final']
              }
            ].map((mod, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <Card hover className="cursor-pointer group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-6xl font-syne font-800 text-accent-primary/10 group-hover:text-accent-primary/20 transition-colors">
                      {mod.num}
                    </div>
                    <div className="text-2xl">📚</div>
                  </div>
                  <h3 className="font-syne font-600 text-lg text-text-primary mb-2">
                    {mod.title}
                  </h3>
                  <p className="text-text-secondary text-sm font-dm-sans mb-4">
                    {mod.duration} · {mod.area}
                  </p>
                  <div className="space-y-1 text-xs text-text-muted">
                    {mod.topics.map((topic, j) => (
                      <p key={j}>✓ {topic}</p>
                    ))}
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 - FRAMEWORK */}
      <section id="framework" className="py-20 bg-bg-primary">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollReveal>
            <p className="text-accent-primary text-xs font-dm-sans font-500 uppercase tracking-wide text-center mb-4">
              Método exclusivo
            </p>
            <h2 className="font-syne font-700 text-4xl text-text-primary text-center mb-12">
              O Framework que transforma<br />qualquer pedido em resultado
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {[
              { letter: 'C', name: 'Contexto', desc: 'Forneça o contexto completo da situação' },
              { letter: 'T', name: 'Tarefa', desc: 'Defina exatamente o que você quer' },
              { letter: 'F', name: 'Formato', desc: 'Especifique como quer o resultado' },
              { letter: 'R', name: 'Restrições', desc: 'Limite o escopo com restrições claras' }
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <Card className="text-center">
                  <div className="text-5xl font-syne font-800 text-accent-primary mb-4">
                    {item.letter}
                  </div>
                  <h3 className="font-syne font-600 text-text-primary mb-2">
                    {item.name}
                  </h3>
                  <p className="text-text-secondary text-sm font-dm-sans">
                    {item.desc}
                  </p>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <Card className="bg-bg-terminal border-border-subtle">
              <pre className="text-text-secondary font-mono text-sm overflow-x-auto">
                <code>
{`> Contexto: Você é especialista em marketing para PMEs.
> Tarefa: Crie 5 ideias de posts para Instagram sobre [produto].
> Formato: Cada ideia com título, legenda de 3 linhas e 3 hashtags.
> Restrições: Tom informal, foco em conversão, sem emojis.`}
                </code>
              </pre>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 6 - BONUS */}
      <section className="py-20 bg-bg-secondary">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollReveal>
            <h2 className="font-syne font-700 text-4xl text-text-primary text-center mb-12">
              Você sai do curso com tudo pronto para usar amanhã.
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            {[
              '📖 E-book com 30+ prompts prontos',
              '📊 Templates para Google Sheets',
              '📱 Canvas de posts para redes sociais',
              '💼 Roteiro de entrevista por competência',
              '✅ Checklist de implementação (semanas 1, 2 e 3)',
              '🔖 Cartão de referência rápida C.T.F.R.',
              '📚 Estudo de caso simulado',
              '🎯 Kit de 10 prompts construído durante o curso',
              '🔓 Acesso vitalício ao conteúdo e atualizações'
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 50}>
                <Card className="border-border-subtle p-4">
                  <p className="text-text-secondary font-dm-sans text-sm">{item}</p>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <Card className="bg-accent-glow border-border-accent text-center p-6">
              <p className="text-text-primary font-dm-sans">
                🔧 Ferramenta principal: <span className="font-600">Google Gemini</span> — 100% gratuita, sem instalar nada.
              </p>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 7 - INSTRUCTORS */}
      <InstructorsSection />

      {/* SECTION 8 - WHO IS IT FOR */}
      <section className="py-20 bg-bg-primary">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <ScrollReveal>
              <div>
                <h2 className="font-syne font-600 text-2xl text-text-primary mb-6">
                  Este curso é para você se…
                </h2>
                <div className="space-y-4">
                  {[
                    'Você é MEI, ME ou tem uma pequena empresa',
                    'Você não tem equipe de marketing, RH ou financeiro',
                    'Você quer usar IA mas não sabe por onde começar',
                    'Você tem pouco tempo e precisa de resultados práticos',
                    'Você já tentou usar IA mas achou as respostas genéricas demais'
                  ].map((item, i) => (
                    <p key={i} className="flex gap-3 text-text-secondary font-dm-sans">
                      <span className="text-accent-primary">✓</span>
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div>
                <h2 className="font-syne font-600 text-2xl text-text-primary mb-6">
                  Este curso NÃO é para você se…
                </h2>
                <div className="space-y-4">
                  {[
                    'Você já domina engenharia de prompts avançada',
                    'Você está buscando conteúdo teórico sobre IA',
                    'Você quer aprender programação ou machine learning'
                  ].map((item, i) => (
                    <p key={i} className="flex gap-3 text-text-secondary font-dm-sans">
                      <span className="text-danger">✕</span>
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 9 - LEARNING JOURNEY */}
      <section className="py-20 bg-bg-secondary">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollReveal>
            <h2 className="font-syne font-700 text-4xl text-text-primary text-center mb-12">
              Como funciona a jornada de aprendizado
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { num: 1, icon: '📖', title: 'Você aprende o framework C.T.F.R.', desc: 'Base metodológica para qualquer prompt' },
              { num: 2, icon: '💻', title: 'Você pratica com o seu próprio negócio', desc: 'Exercícios reais com seu produto ou serviço' },
              { num: 3, icon: '🔧', title: 'Você constrói seu Kit de Prompts', desc: 'Biblioteca personalizada, pronta para usar' },
              { num: 4, icon: '🚀', title: 'Você aplica no dia seguinte', desc: 'Resultado imediato, sem depender de equipe' }
            ].map((step, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="text-center">
                  <div className="text-5xl mb-4">{step.icon}</div>
                  <div className="text-7xl font-syne font-800 text-accent-primary/10 mb-2">
                    {step.num}
                  </div>
                  <h3 className="font-syne font-600 text-text-primary mb-2">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary text-sm font-dm-sans">
                    {step.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 - PRICING */}
      <PricingSection navigate={navigate} />

      {/* SECTION 11 - FAQ */}
      <FAQSection />

      {/* FOOTER */}
      <Footer />
    </div>
  )
}

function InstructorsSection() {
  const [selectedInstructor, setSelectedInstructor] = useState(null)

  const instructors = [
    {
      name: 'Victor Fascina',
      initials: 'VF',
      title: 'Administração de Empresas',
      bio: 'Especialista em estratégia digital e transformação de negócios. Lidera iniciativas de inovação em empresas de grande porte.'
    },
    {
      name: 'Arthur Faja',
      initials: 'AF',
      title: 'Administração de Empresas',
      bio: 'Consultor de marketing digital com mais de 10 anos de experiência. Especializado em escalabilidade de negócios.'
    },
    {
      name: 'Kalil Missen',
      initials: 'KM',
      title: 'Administração de Empresas',
      bio: 'Empreendedor e especialista em operações. Apaixonado por automação e eficiência em processos empresariais.'
    }
  ]

  return (
    <section id="instrutores" className="py-20 bg-bg-secondary">
      <div className="max-w-6xl mx-auto px-4">
        <ScrollReveal>
          <p className="text-accent-primary text-xs font-dm-sans font-500 uppercase tracking-wide text-center mb-4">
            Quem ensina
          </p>
          <h2 className="font-syne font-700 text-4xl text-text-primary text-center mb-12">
            Formados pela Escola de Negócios Saint Paul.
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {instructors.map((instructor, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <Card
                hover
                className="cursor-pointer text-center"
                onClick={() => setSelectedInstructor(instructor)}
              >
                <div className="w-20 h-20 rounded-full bg-bg-terminal border-2 border-accent-primary mx-auto mb-4 flex items-center justify-center">
                  <span className="font-syne font-800 text-2xl text-accent-primary">
                    {instructor.initials}
                  </span>
                </div>
                <h3 className="font-syne font-700 text-xl text-text-primary mb-2">
                  {instructor.name}
                </h3>
                <p className="text-text-secondary text-sm font-dm-sans">
                  Instrutor · {instructor.title}
                </p>
                <div className="inline-block bg-accent-primary/10 border border-border-subtle rounded-full px-3 py-1 mt-4">
                  <span className="text-accent-primary text-xs font-dm-sans">Saint Paul · 2026</span>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Instructor Modal */}
      {selectedInstructor && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedInstructor(null)}
        >
          <Card className="max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedInstructor(null)}
              className="float-right text-text-secondary hover:text-text-primary mb-4"
            >
              ✕
            </button>
            <div className="w-24 h-24 rounded-full bg-bg-terminal border-2 border-accent-primary mx-auto mb-4 flex items-center justify-center">
              <span className="font-syne font-800 text-3xl text-accent-primary">
                {selectedInstructor.initials}
              </span>
            </div>
            <h2 className="font-syne font-700 text-2xl text-text-primary text-center mb-2">
              {selectedInstructor.name}
            </h2>
            <p className="text-text-secondary text-sm font-dm-sans text-center mb-4">
              {selectedInstructor.title}
            </p>
            <p className="text-text-secondary font-dm-sans leading-relaxed">
              {selectedInstructor.bio}
            </p>
          </Card>
        </div>
      )}
    </section>
  )
}

function PricingSection({ navigate }) {
  return (
    <section id="precos" className="py-20 bg-gradient-to-b from-bg-primary to-bg-terminal">
      <div className="max-w-6xl mx-auto px-4">
        <ScrollReveal>
          <h2 className="font-syne font-800 text-5xl text-text-primary text-center mb-12">
            Comece hoje. Aplique amanhã.
          </h2>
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
                    ? 'border-2 border-accent-primary shadow-2xl shadow-accent-glow scale-105 md:scale-100 md:translate-y-0'
                    : 'border border-border-subtle'
                }`}
              >
                {card.badge && (
                  <div className="inline-block w-fit">
                    <span className="bg-accent-primary text-bg-primary text-xs font-dm-sans font-600 px-3 py-1 rounded-full">
                      {card.badge}
                    </span>
                  </div>
                )}

                <h3 className="font-syne font-700 text-2xl text-text-primary mt-4 mb-2">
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
                  onClick={() => navigate('/cadastro?plano=' + card.plan.toLowerCase().replace(/[()]+/g, ''))}
                >
                  {card.button} →
                </Button>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center text-text-secondary text-sm font-dm-sans">
            <div>🛡️ <span className="font-600">Garantia de 7 dias</span></div>
            <div>🎓 <span className="font-600">Certificado de conclusão</span></div>
            <div>🔓 <span className="font-600">Acesso vitalício</span></div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-center text-text-muted text-xs font-dm-sans mt-6">
            Plataforma segura via Hotmart/Kiwify. Pagamento em até 12x no cartão.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      q: 'Preciso ter experiência com IA?',
      a: 'Não. O curso foi desenhado do zero para quem nunca usou IA antes. O Framework C.T.F.R. guia você passo a passo.'
    },
    {
      q: 'Quanto tempo por semana preciso dedicar?',
      a: 'O curso tem 7 horas no total. Você pode concluir em um fim de semana ou distribuir ao longo de 2 semanas, no seu ritmo.'
    },
    {
      q: 'O Gemini é pago?',
      a: 'Não. O Google Gemini é 100% gratuito e não exige instalação. Você só precisa de uma conta Google.'
    },
    {
      q: 'Vou receber certificado?',
      a: 'Sim. Ao concluir 100% do curso e passar no quiz final, um certificado digital é emitido automaticamente pela plataforma.'
    },
    {
      q: 'Funciona para qualquer tipo de negócio?',
      a: 'Sim. Os módulos cobrem Marketing, Finanças, Estratégia e RH — áreas universais para qualquer tipo de negócio ou segmento.'
    },
    {
      q: 'E se eu não gostar?',
      a: 'Você tem 7 dias de garantia total. Se não estiver satisfeito, devolvemos 100% do valor sem perguntas.'
    },
    {
      q: 'Tem suporte ou posso tirar dúvidas?',
      a: 'Sim! Você pode nos chamar no WhatsApp: 11 934041003. Estamos aqui para ajudar!'
    }
  ]

  return (
    <section id="faq" className="py-20 bg-bg-primary">
      <div className="max-w-4xl mx-auto px-4">
        <ScrollReveal>
          <p className="text-accent-primary text-xs font-dm-sans font-500 uppercase tracking-wide text-center mb-4">
            Dúvidas frequentes
          </p>
          <h2 className="font-syne font-700 text-4xl text-text-primary text-center mb-12">
            Perguntas e Respostas
          </h2>
        </ScrollReveal>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 50}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left"
              >
                <Card
                  className={`transition-all duration-300 ${
                    openIndex === i
                      ? 'border-accent-primary'
                      : 'border-border-subtle hover:border-border-accent'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-syne font-600 text-text-primary flex-1">
                      {faq.q}
                    </h3>
                    <span
                      className={`text-accent-primary font-syne font-700 text-xl transition-transform duration-300 ${
                        openIndex === i ? 'rotate-180' : ''
                      }`}
                    >
                      ▼
                    </span>
                  </div>

                  {openIndex === i && (
                    <p className="text-text-secondary font-dm-sans mt-4 border-t border-border-subtle pt-4">
                      {faq.a}
                    </p>
                  )}
                </Card>
              </button>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={300}>
          <Card className="bg-accent-glow border-border-accent text-center mt-8 p-8">
            <p className="text-text-primary font-dm-sans mb-4">
              Ainda tem dúvidas? Fale com o time no WhatsApp! 👇
            </p>
            <Button
              variant="primary"
              onClick={() => window.open('https://wa.me/5511934041003')}
            >
              Abrir WhatsApp →
            </Button>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-bg-primary border-t border-border-subtle py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <Logo size="sm" />
            <p className="text-text-secondary text-sm font-dm-sans mt-4">
              Escola de Negócios Saint Paul · 2026
            </p>
          </div>

          <div>
            <h4 className="font-syne font-600 text-text-primary mb-4">Links Rápidos</h4>
            <div className="space-y-2 text-text-secondary text-sm font-dm-sans">
              <button className="hover:text-text-primary block">Módulos</button>
              <button className="hover:text-text-primary block">Instrutores</button>
              <button className="hover:text-text-primary block">Preços</button>
              <button className="hover:text-text-primary block">FAQ</button>
            </div>
          </div>

          <div>
            <h4 className="font-syne font-600 text-text-primary mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <a href="#" className="text-accent-primary hover:text-accent-light">📘</a>
              <a href="#" className="text-accent-primary hover:text-accent-light">🔗</a>
              <a href="https://wa.me/5511934041003" className="text-accent-primary hover:text-accent-light">💬</a>
            </div>
          </div>
        </div>

        <div className="border-t border-border-subtle pt-8 text-center text-text-muted text-xs font-dm-sans">
          <p>
            © 2026 Saint Paul · IA na Prática com Gemini. Todos os direitos reservados.
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/5511934041003"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-14 h-14 bg-accent-primary text-text-primary rounded-full flex items-center justify-center text-2xl hover:scale-110 transition-transform shadow-lg z-40"
      >
        💬
      </a>
    </footer>
  )
}
