import DashboardLayout from '../components/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import Card from '../components/Card'

export default function Achievements() {
  const { user } = useAuth()

  const achievements = [
    // Fácil
    { tier: 'FÁCIL', title: 'Primeiro Passo', desc: 'Complete a Aula Introdutória', unlocked: true, unlockedDate: '15 Jan 2026', icon: '👣' },
    { tier: 'FÁCIL', title: 'Curioso', desc: 'Use o Professor Virtual pela 1ª vez', unlocked: true, unlockedDate: '16 Jan 2026', icon: '🤔' },
    { tier: 'FÁCIL', title: 'Criador', desc: 'Envie seu 1º prompt ao Lab', unlocked: false, icon: '✍️' },
    { tier: 'FÁCIL', title: 'Aprendiz', desc: 'Complete o Módulo 1', unlocked: false, icon: '🎓' },
    { tier: 'FÁCIL', title: 'Conector', desc: 'Envie 1ª mensagem no Chat Geral', unlocked: false, icon: '🔗' },

    // Médio
    { tier: 'MÉDIO', title: 'Perfeccionista', desc: '100% em 3 quizzes seguidos', unlocked: false, icon: '💯' },
    { tier: 'MÉDIO', title: 'Expert em Prompts', desc: '5 prompts com score 80+', unlocked: false, icon: '🌟' },
    { tier: 'MÉDIO', title: 'Estrategista', desc: 'Complete o Módulo 4', unlocked: false, icon: '🎯' },
    { tier: 'MÉDIO', title: 'Dedicado', desc: '7 dias consecutivos de acesso', unlocked: false, icon: '🔥' },
    { tier: 'MÉDIO', title: 'Motivador', desc: 'Resposta marcada como útil na comunidade', unlocked: false, icon: '💪' },

    // Difícil
    { tier: 'DIFÍCIL', title: 'Top da Turma', desc: 'Prompt na galeria por 3 semanas', unlocked: false, icon: '🏆' },
    { tier: 'DIFÍCIL', title: 'Contribuidor', desc: '5 respostas úteis dadas na comunidade', unlocked: false, icon: '🤝' },
    { tier: 'DIFÍCIL', title: 'Completista', desc: '70%+ em todos os quizzes de módulo', unlocked: false, icon: '🎖️' },
    { tier: 'DIFÍCIL', title: 'Mestre Gemini', desc: '100% + Capstone aprovado + 1000 XP', unlocked: false, icon: '👑' }
  ]

  const xpSources = [
    { action: 'Complete lesson', xp: 20 },
    { action: '100% quiz first try', xp: 30 },
    { action: 'Submit prompt to Lab', xp: 15 },
    { action: 'Prompt in gallery', xp: 50 },
    { action: 'Contribute in community', xp: 20 },
    { action: 'Complete Capstone', xp: 150 }
  ]

  const levels = [
    { name: 'Iniciante', xp: 0, current: false },
    { name: 'Aprendiz', xp: 300, current: true },
    { name: 'Praticante', xp: 800, current: false },
    { name: 'Especialista', xp: 1500, current: false },
    { name: 'Mestre Gemini', xp: 3000, current: false }
  ]

  return (
    <DashboardLayout title="Suas Conquistas">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <p className="text-text-muted text-sm font-dm-sans mb-2">Total de XP</p>
            <p className="font-syne font-800 text-4xl text-accent-primary">{user?.xp}</p>
          </Card>
          <Card>
            <p className="text-text-muted text-sm font-dm-sans mb-2">Nível Atual</p>
            <p className="font-syne font-800 text-4xl text-text-primary">{user?.level}</p>
          </Card>
          <Card>
            <p className="text-text-muted text-sm font-dm-sans mb-2">Conquistas Desbloqueadas</p>
            <p className="font-syne font-800 text-4xl text-text-primary">2/14</p>
          </Card>
        </div>

        {/* Level Progression */}
        <Card>
          <h2 className="font-syne font-700 text-2xl text-text-primary mb-6">Progressão de Nível</h2>
          <div className="flex items-center gap-4 overflow-x-auto pb-4">
            {levels.map((level, i) => (
              <div key={i} className="flex-shrink-0 text-center">
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center font-syne font-700 transition-all ${
                    level.current
                      ? 'bg-accent-primary text-text-primary scale-110 shadow-lg shadow-accent-glow animate-pulse'
                      : 'bg-bg-card text-text-secondary border border-border-subtle'
                  }`}
                >
                  {i + 1}
                </div>
                <p className="text-text-secondary text-xs font-dm-sans mt-2">{level.name}</p>
                <p className="text-text-muted text-xs font-dm-sans">{level.xp} XP</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Achievements by Tier */}
        {['FÁCIL', 'MÉDIO', 'DIFÍCIL'].map((tier) => (
          <div key={tier}>
            <h2 className="font-syne font-700 text-2xl text-text-primary mb-6">
              {tier === 'FÁCIL' ? '⭐ Fácil' : tier === 'MÉDIO' ? '⭐⭐ Médio' : '⭐⭐⭐ Difícil'}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {achievements
                .filter(a => a.tier === tier)
                .map((achievement, i) => (
                  <Card
                    key={i}
                    className={
                      achievement.unlocked
                        ? 'border-accent-primary/50'
                        : 'opacity-60'
                    }
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`text-4xl p-3 rounded-lg ${
                          achievement.unlocked ? 'bg-accent-primary/20' : 'bg-text-muted/10'
                        }`}
                      >
                        {achievement.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-syne font-700 text-lg text-text-primary">
                          {achievement.title}
                        </h3>
                        <p className="text-text-secondary text-sm font-dm-sans mb-2">
                          {achievement.desc}
                        </p>
                        {achievement.unlocked && (
                          <p className="text-accent-primary text-xs font-dm-sans font-600">
                            ✓ Desbloqueada em {achievement.unlockedDate}
                          </p>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
            </div>
          </div>
        ))}

        {/* XP Sources */}
        <Card>
          <h2 className="font-syne font-700 text-2xl text-text-primary mb-6">Como Ganhar XP</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-subtle">
                  <th className="text-left py-3 px-4 font-syne font-600 text-text-primary">Ação</th>
                  <th className="text-right py-3 px-4 font-syne font-600 text-text-primary">XP</th>
                </tr>
              </thead>
              <tbody>
                {xpSources.map((source, i) => (
                  <tr key={i} className="border-b border-border-subtle hover:bg-bg-card/50">
                    <td className="py-3 px-4 text-text-secondary font-dm-sans">{source.action}</td>
                    <td className="py-3 px-4 text-right font-syne font-700 text-accent-primary">
                      +{source.xp} XP
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
