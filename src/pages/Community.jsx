import { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

export default function Community() {
  const [messages, setMessages] = useState([
    { id: 1, author: 'Maria Silva', avatar: 'M', time: '5m atrás', text: 'Alguém conseguiu criar aquele prompt de análise de concorrência? Ficarei grato pelas dicas!', reactions: { '👍': 5, '❤️': 2 } },
    { id: 2, author: 'João Pedro', avatar: 'J', time: '12m atrás', text: 'Só testei o Gemini hoje e já estou maravilhado com os resultados. O Framework C.T.F.R. fez toda a diferença!', reactions: { '🔥': 8, '👍': 12 }, isInstructor: true },
    { id: 3, author: 'Ana Costa', avatar: 'A', time: '28m atrás', text: 'Alguém quer trocar ideias sobre prompts para gestão de pessoas? Estou começando a explorar essa área.', reactions: { '👍': 3 } }
  ])

  const [newMessage, setNewMessage] = useState('')
  const [messageToReply, setMessageToReply] = useState(null)
  const [activityFeed] = useState([
    { type: 'lesson', user: 'Carlos Mendes', action: 'concluiu', target: 'Módulo 3' },
    { type: 'capstone', user: 'Beatriz Alves', action: 'publicou o', target: 'Capstone' },
    { type: 'achievement', user: 'Roberto Dias', action: 'desbloqueou', target: 'Mestre Gemini' },
    { type: 'lesson', user: 'Fernanda Lima', action: 'concluiu', target: 'Módulo 2' }
  ])

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const newMsg = {
      id: messages.length + 1,
      author: 'Você',
      avatar: 'V',
      time: 'agora',
      text: newMessage,
      reactions: {},
      isOwn: true
    }

    setMessages(prev => [...prev, newMsg])
    setNewMessage('')
    setMessageToReply(null)
  }

  return (
    <DashboardLayout title="Comunidade">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Chat */}
          <div className="md:col-span-2">
            <Card className="mb-6 p-6 bg-accent-primary/5 border-accent-primary/30">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-syne font-700 text-2xl text-text-primary mb-2">
                    42 empreendedores online agora 🟢
                  </h2>
                  <p className="text-text-secondary font-dm-sans italic">
                    "Este é o espaço dos empreendedores que acreditam que a IA vai mudar o jogo. Conecte-se, troque ideias e cresça junto."
                  </p>
                </div>
              </div>
            </Card>

            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
              {messages.map((msg) => (
                <Card key={msg.id} className={msg.isOwn ? 'bg-accent-primary/10 ml-8' : ''}>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-bg-card border border-accent-primary/50 flex items-center justify-center flex-shrink-0">
                      <span className="font-syne font-700 text-text-primary">{msg.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-dm-sans font-600 text-text-primary">{msg.author}</p>
                        {msg.isInstructor && (
                          <span className="bg-accent-primary text-text-primary text-xs px-2 py-1 rounded-full font-dm-sans font-600">
                            Instrutor
                          </span>
                        )}
                        <p className="text-text-muted text-xs font-dm-sans">{msg.time}</p>
                      </div>
                      <p className="text-text-secondary font-dm-sans mb-3">{msg.text}</p>
                      <div className="flex gap-2 text-text-muted font-dm-sans text-sm">
                        {Object.entries(msg.reactions).map(([emoji, count]) => (
                          <button key={emoji} className="hover:text-text-secondary transition-colors">
                            {emoji} {count}
                          </button>
                        ))}
                        <button className="hover:text-text-secondary transition-colors">➕</button>
                        <button className="hover:text-text-secondary transition-colors">↩️ Responder</button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Message Input */}
            <Card>
              <div className="space-y-4">
                {messageToReply && (
                  <div className="bg-bg-card border-l-2 border-accent-primary p-3">
                    <p className="text-text-muted text-xs font-dm-sans mb-1">Respondendo a:</p>
                    <p className="text-text-secondary text-sm">{messageToReply}</p>
                    <button
                      onClick={() => setMessageToReply(null)}
                      className="text-accent-primary text-xs mt-2 hover:underline"
                    >
                      Cancelar resposta
                    </button>
                  </div>
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Compartilhe sua experiência com a comunidade..."
                    className="flex-1 bg-bg-card border border-border-subtle rounded-lg px-4 py-3 text-text-primary font-dm-sans focus:outline-none focus:border-accent-primary"
                  />
                  <button
                    onClick={() => setNewMessage(newMessage + '😊')}
                    className="text-text-secondary hover:text-text-primary px-3 py-3 transition-colors"
                  >
                    😊
                  </button>
                  <Button variant="primary" onClick={handleSendMessage}>
                    Enviar
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar - Activity */}
          <div>
            <Card className="sticky top-24">
              <h3 className="font-syne font-600 text-lg text-text-primary mb-4">
                ✨ Atividade Recente
              </h3>
              <div className="space-y-3">
                {activityFeed.map((item, i) => (
                  <div key={i} className="flex gap-2 text-text-secondary text-sm font-dm-sans">
                    <span>
                      {item.type === 'lesson' ? '🎓' : item.type === 'capstone' ? '🎯' : '🏆'}
                    </span>
                    <span>
                      <strong className="text-text-primary">{item.user}</strong> {item.action} <strong>{item.target}</strong>
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="mt-6">
              <h3 className="font-syne font-600 text-lg text-text-primary mb-4">
                Forum por Módulo
              </h3>
              <div className="space-y-2">
                {[
                  'Fundamentos',
                  'Marketing',
                  'Finanças',
                  'Estratégia',
                  'Pessoas'
                ].map((module, i) => (
                  <button
                    key={i}
                    className="w-full text-left px-3 py-2 text-text-secondary hover:bg-bg-card rounded-lg transition-colors font-dm-sans text-sm"
                  >
                    💬 {module}
                  </button>
                ))}
              </div>
            </Card>

            <Card className="mt-6">
              <h3 className="font-syne font-600 text-lg text-text-primary mb-4">
                Dúvidas?
              </h3>
              <p className="text-text-secondary font-dm-sans text-sm mb-4">
                Fale com o time no WhatsApp.
              </p>
              <Button
                variant="primary"
                size="sm"
                className="w-full"
                onClick={() => window.open('https://wa.me/5511934041003')}
              >
                WhatsApp →
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
