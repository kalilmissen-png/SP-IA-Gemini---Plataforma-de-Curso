import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout'
import Button from '../components/Button'
import Card from '../components/Card'
import Modal from '../components/Modal'

export default function Lesson() {
  const { lessonId } = useParams()
  const navigate = useNavigate()
  const [videoModalOpen, setVideoModalOpen] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [virtualTeacherOpen, setVirtualTeacherOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState([
    { from: 'teacher', text: 'Olá! Sou seu Professor Virtual. Como posso ajudá-lo com a aula de hoje?' }
  ])
  const [chatInput, setChatInput] = useState('')

  const lesson = {
    id: lessonId,
    title: '1.3 O Framework C.T.F.R.',
    module: 'O que é IA e como conversar com ela',
    type: 'video', // video, leitura, quiz
    duration: '8:35',
    description: 'Aprenda o framework C.T.F.R. que vai transformar seus prompts em resultados consistentes.'
  }

  const handleSendMessage = () => {
    if (!chatInput.trim()) return

    setChatMessages(prev => [...prev, { from: 'user', text: chatInput }])
    setChatInput('')

    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        from: 'teacher',
        text: 'Ótima pergunta! Este é exatamente um ponto importante do curso. Essa prática vai se reforçar nos módulos seguintes.'
      }])
    }, 500)
  }

  return (
    <DashboardLayout title={lesson.title}>
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-text-secondary text-sm font-dm-sans">
          <button onClick={() => navigate('/dashboard')} className="hover:text-text-primary">
            Dashboard
          </button>
          <span>/</span>
          <button className="text-text-primary">{lesson.module}</button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="md:col-span-2">
            <Card className="mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-accent-primary text-xs font-dm-sans font-600 uppercase mb-2">
                    {lesson.type === 'video' ? '🎬 Vídeo' : lesson.type === 'leitura' ? '📖 Leitura' : '📝 Quiz'}
                  </p>
                  <h1 className="font-syne font-700 text-3xl text-text-primary">
                    {lesson.title}
                  </h1>
                  <p className="text-text-secondary font-dm-sans mt-2">{lesson.duration}</p>
                </div>
              </div>

              {lesson.type === 'video' && (
                <div
                  className="bg-bg-terminal rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setVideoModalOpen(true)}
                >
                  <div className="aspect-video flex items-center justify-center">
                    <button className="text-6xl hover:scale-110 transition-transform">
                      ▶️
                    </button>
                  </div>
                  <p className="text-text-muted text-sm font-dm-sans text-center py-4">
                    Clique para assistir ao vídeo
                  </p>
                </div>
              )}

              {lesson.type === 'leitura' && (
                <div className="prose prose-invert max-w-none">
                  <div className="text-text-secondary font-dm-sans leading-relaxed space-y-4">
                    <p>
                      O Framework C.T.F.R. é a base de qualquer prompt efetivo. Ele guia você na construção de pedidos precisos para a IA.
                    </p>
                    <h3 className="font-syne font-600 text-text-primary text-xl mt-6">O que significa C.T.F.R.?</h3>
                    <p>
                      <strong>C - Contexto:</strong> Forneça o máximo de contexto relevante. A IA precisa entender a situação completa.
                    </p>
                    <p>
                      <strong>T - Tarefa:</strong> Seja específico sobre o que você quer. Não diga "escreva um texto", diga "escreva um email de boas-vindas de 100-150 palavras".
                    </p>
                    <p>
                      <strong>F - Formato:</strong> Especifique exatamente como quer o resultado. Lista? Parágrafo? JSON?
                    </p>
                    <p>
                      <strong>R - Restrições:</strong> Adicione limitações para refinar o output. "Sem jargão técnico", "Tom descontraído", etc.
                    </p>
                  </div>
                </div>
              )}

              {lesson.type === 'quiz' && (
                <div className="space-y-6">
                  <div>
                    <p className="text-text-primary font-dm-sans mb-4 font-600">
                      1. Qual letra do C.T.F.R. significa "especificar como você quer o resultado"?
                    </p>
                    <div className="space-y-2">
                      {['Contexto', 'Tarefa', 'Formato', 'Restrições'].map((option, i) => (
                        <label key={i} className="flex items-center gap-3 cursor-pointer">
                          <input type="radio" name="q1" className="w-4 h-4" />
                          <span className="text-text-secondary font-dm-sans">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <Button variant="primary">Enviar Respostas →</Button>
                </div>
              )}
            </Card>

            {/* Lesson Description */}
            <Card className="mb-6">
              <h2 className="font-syne font-600 text-xl text-text-primary mb-4">Sobre esta aula</h2>
              <p className="text-text-secondary font-dm-sans leading-relaxed mb-6">
                {lesson.description}
              </p>
              <div className="flex gap-4">
                <Button
                  variant={completed ? 'secondary' : 'primary'}
                  onClick={() => setCompleted(!completed)}
                >
                  {completed ? '✓ Marcar como não concluído' : '✓ Marcar como concluído'}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setVirtualTeacherOpen(true)}
                >
                  💬 Abrir Professor Virtual
                </Button>
              </div>
            </Card>

            {/* Navigation */}
            <div className="flex gap-4">
              <Button variant="secondary" onClick={() => navigate('/dashboard')}>
                ← Aula Anterior
              </Button>
              <Button variant="primary" onClick={() => navigate('/dashboard')}>
                Próxima Aula →
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="md:col-span-1">
            <Card className="mb-6 sticky top-24">
              <h2 className="font-syne font-600 text-lg text-text-primary mb-4">Aulas do Módulo</h2>
              <div className="space-y-2">
                {[
                  { id: 'intro-1', title: '1.1 Introdução', status: 'done' },
                  { id: 'intro-2', title: '1.2 Conceitos Básicos', status: 'done' },
                  { id: 'mod1-1', title: '1.3 O Framework C.T.F.R.', status: 'current' },
                  { id: 'mod1-2', title: '1.4 Construindo Prompts', status: 'locked' },
                  { id: 'mod1-3', title: '1.5 Exercício Prático', status: 'locked' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigate(`/dashboard/aula/${item.id}`)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all font-dm-sans text-sm ${
                      item.status === 'current'
                        ? 'bg-accent-primary text-text-primary'
                        : item.status === 'done'
                        ? 'text-text-secondary hover:bg-bg-card'
                        : 'text-text-muted opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <span className="mr-2">
                      {item.status === 'done' ? '✓' : item.status === 'current' ? '▶' : '🔒'}
                    </span>
                    {item.title}
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <Modal isOpen={videoModalOpen} onClose={() => setVideoModalOpen(false)}>
        <div className="bg-bg-terminal rounded-lg overflow-hidden w-full">
          <video
            controls
            autoPlay
            className="w-full aspect-video"
            src="/videos/intro.mp4"
          >
            Seu navegador não suporta reprodução de vídeo.
          </video>
        </div>
      </Modal>

      {/* Virtual Teacher */}
      <div
        className={`fixed right-0 top-0 bottom-0 w-96 bg-bg-secondary border-l border-border-subtle z-40 transform transition-transform duration-300 ${
          virtualTeacherOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-border-subtle flex items-center justify-between">
            <h3 className="font-syne font-600 text-text-primary">Professor Virtual</h3>
            <button
              onClick={() => setVirtualTeacherOpen(false)}
              className="text-text-secondary hover:text-text-primary"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {chatMessages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg font-dm-sans text-sm ${
                    msg.from === 'user'
                      ? 'bg-accent-primary text-text-primary'
                      : 'bg-bg-card text-text-secondary'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-border-subtle">
            <div className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Tire sua dúvida..."
                className="flex-1 bg-bg-card border border-border-subtle rounded-lg px-3 py-2 text-text-primary font-dm-sans text-sm focus:outline-none focus:border-accent-primary"
              />
              <button
                onClick={handleSendMessage}
                className="bg-accent-primary text-text-primary px-4 py-2 rounded-lg hover:bg-accent-light transition-colors"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Virtual Teacher Overlay */}
      {virtualTeacherOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setVirtualTeacherOpen(false)}
        ></div>
      )}
    </DashboardLayout>
  )
}
