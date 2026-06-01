import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import DashboardLayout from '../components/DashboardLayout'
import Button from '../components/Button'
import Card from '../components/Card'
import ScrollReveal from '../components/ScrollReveal'

export default function Dashboard() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const achievements = [
    { icon: '🎯', title: 'Primeiro Passo', unlocked: true },
    { icon: '🏆', title: 'Curioso', unlocked: true },
    { icon: '💡', title: 'Criador', unlocked: false }
  ]

  return (
    <DashboardLayout title="Dashboard">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Welcome Banner */}
        <ScrollReveal>
          <Card className="bg-gradient-to-r from-accent-primary/20 to-accent-primary/5 border-accent-primary">
            <h2 className="font-syne font-700 text-3xl text-text-primary mb-2">
              Bem-vindo de volta, {user?.name}! 👋
            </h2>
            <p className="text-text-secondary font-dm-sans mb-4">
              Continue de onde parou: <span className="font-600">{user?.lastLesson?.title}</span> — você estava em {user?.lastLesson?.time}
            </p>
            <Button
              variant="primary"
              onClick={() => navigate(`/dashboard/aula/${user?.lastLesson?.id}`)}
            >
              Continuar →
            </Button>
          </Card>
        </ScrollReveal>

        {/* Stats Row */}
        <div className="grid md:grid-cols-3 gap-6">
          <ScrollReveal delay={100}>
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-muted text-sm font-dm-sans mb-2">Pontos XP</p>
                  <p className="font-syne font-800 text-3xl text-text-primary">{user?.xp}</p>
                </div>
                <div className="text-4xl">⭐</div>
              </div>
              <p className="text-text-secondary text-xs font-dm-sans mt-4">{user?.level}</p>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-muted text-sm font-dm-sans mb-2">Progresso</p>
                  <p className="font-syne font-800 text-3xl text-text-primary">18%</p>
                </div>
                <div className="text-4xl">📊</div>
              </div>
              <div className="w-full bg-bg-card rounded-full h-2 mt-4 overflow-hidden">
                <div className="bg-accent-primary h-full" style={{ width: '18%' }}></div>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-muted text-sm font-dm-sans mb-2">Sequência</p>
                  <p className="font-syne font-800 text-3xl text-text-primary">4 dias</p>
                </div>
                <div className="text-4xl">🔥</div>
              </div>
              <p className="text-text-secondary text-xs font-dm-sans mt-4">Siga acessando!</p>
            </Card>
          </ScrollReveal>
        </div>

        {/* Current Module */}
        <ScrollReveal>
          <Card hover className="border-accent-primary/40">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-accent-primary text-xs font-dm-sans font-600 uppercase">Módulo Atual</p>
                <h3 className="font-syne font-700 text-2xl text-text-primary mt-2">
                  Prompts para Comercial e Marketing
                </h3>
                <p className="text-text-secondary font-dm-sans mt-2">1h30 · 3 de 5 aulas concluídas</p>
              </div>
              <div className="text-4xl">📱</div>
            </div>
            <div className="w-full bg-bg-card rounded-full h-3 mb-4 overflow-hidden">
              <div className="bg-accent-primary h-full transition-all" style={{ width: '60%' }}></div>
            </div>
            <Button
              variant="primary"
              onClick={() => navigate('/dashboard/aula/mod2-3')}
            >
              Ir para próxima aula →
            </Button>
          </Card>
        </ScrollReveal>

        {/* Recent Achievements */}
        <ScrollReveal>
          <div>
            <h2 className="font-syne font-700 text-2xl text-text-primary mb-6">Conquistas Recentes</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {achievements.map((achievement, i) => (
                <ScrollReveal key={i} delay={i * 100}>
                  <Card className={achievement.unlocked ? '' : 'opacity-50'}>
                    <div className="text-4xl mb-3">{achievement.icon}</div>
                    <p className="font-syne font-600 text-text-primary">{achievement.title}</p>
                    {achievement.unlocked && (
                      <p className="text-text-secondary text-xs font-dm-sans mt-2">Desbloqueada! 🎉</p>
                    )}
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Quick Actions */}
        <ScrollReveal>
          <div>
            <h2 className="font-syne font-700 text-2xl text-text-primary mb-6">Ações Rápidas</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Card hover className="cursor-pointer" onClick={() => navigate('/dashboard/lab')}>
                <div className="flex items-center gap-4">
                  <div className="text-4xl">🔬</div>
                  <div>
                    <h3 className="font-syne font-600 text-text-primary">Lab de Prompts</h3>
                    <p className="text-text-secondary text-sm font-dm-sans">Teste e avalie seus prompts</p>
                  </div>
                </div>
              </Card>
              <Card hover className="cursor-pointer" onClick={() => navigate('/dashboard/comunidade')}>
                <div className="flex items-center gap-4">
                  <div className="text-4xl">👥</div>
                  <div>
                    <h3 className="font-syne font-600 text-text-primary">Comunidade</h3>
                    <p className="text-text-secondary text-sm font-dm-sans">Conecte com outros empreendedores</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </DashboardLayout>
  )
}
