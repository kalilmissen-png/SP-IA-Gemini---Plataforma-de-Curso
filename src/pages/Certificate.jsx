import { useRef } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import Button from '../components/Button'
import Card from '../components/Card'
import Logo from '../components/Logo'

export default function Certificate() {
  const certificateRef = useRef(null)

  const courseComplete = true // Mock: simular curso completo
  const progress = 100

  const handleDownloadPDF = () => {
    alert('PDF download iniciado: certificado.pdf')
  }

  const handleShareLinkedIn = () => {
    window.open('https://linkedin.com', '_blank')
  }

  return (
    <DashboardLayout title="Certificado">
      <div className="max-w-4xl mx-auto">
        {!courseComplete ? (
          <Card className="text-center py-12">
            <div className="mb-6">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-bg-card border-2 border-accent-primary/30 flex items-center justify-center">
                <span className="text-3xl">🔒</span>
              </div>
              <h2 className="font-syne font-700 text-2xl text-text-primary mb-4">
                Certificado Bloqueado
              </h2>
              <p className="text-text-secondary font-dm-sans mb-8 max-w-md mx-auto">
                Complete 100% do curso e o quiz final para desbloquear seu certificado digital.
              </p>

              {/* Progress */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-text-muted font-dm-sans text-sm">Seu Progresso</p>
                  <p className="font-syne font-800 text-accent-primary">{progress}%</p>
                </div>
                <div className="w-full bg-bg-card rounded-full h-4 overflow-hidden max-w-xs mx-auto">
                  <div
                    className="bg-accent-primary h-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              <p className="text-text-secondary font-dm-sans">
                ✓ 3 módulos completos · 2 módulos faltam
              </p>
            </div>
          </Card>
        ) : (
          <div className="space-y-8">
            {/* Certificate Display */}
            <div ref={certificateRef} className="bg-gradient-to-br from-bg-card to-bg-secondary border-4 border-accent-primary rounded-2xl p-16 text-center relative overflow-hidden">
              {/* Decorative corners */}
              <div className="absolute top-4 left-4 w-8 h-8 border-2 border-accent-primary/50"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-2 border-accent-primary/50"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-2 border-accent-primary/50"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-2 border-accent-primary/50"></div>

              {/* Content */}
              <div className="relative z-10">
                {/* Logo */}
                <div className="mb-12">
                  <Logo size="lg" />
                </div>

                {/* Header */}
                <p className="text-text-muted text-sm font-dm-sans mb-2">
                  Escola de Negócios Saint Paul
                </p>

                {/* Title */}
                <h1 className="font-syne font-800 text-4xl text-text-primary mb-8">
                  Certificado de Conclusão
                </h1>

                {/* Body */}
                <div className="space-y-4 mb-12">
                  <p className="font-dm-sans text-text-secondary">Certificamos que</p>

                  <p className="font-syne font-700 text-3xl text-text-primary">
                    Kalil Missen
                  </p>

                  <p className="font-dm-sans text-text-secondary">
                    concluiu com êxito o curso
                  </p>

                  <p className="font-syne font-600 text-xl text-accent-primary">
                    IA na Prática com Gemini:<br />
                    Prompts que Fazem seu Negócio Crescer
                  </p>
                </div>

                {/* Details */}
                <div className="flex justify-around mb-12 text-text-secondary font-dm-sans text-sm">
                  <div>
                    <p className="text-text-muted">Carga Horária</p>
                    <p className="text-text-primary font-600">7 horas</p>
                  </div>
                  <div>
                    <p className="text-text-muted">Data de Conclusão</p>
                    <p className="text-text-primary font-600">15 de Janeiro, 2026</p>
                  </div>
                </div>

                {/* Signatures */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { name: 'Victor Fascina', initials: 'VF' },
                    { name: 'Arthur Faja', initials: 'AF' },
                    { name: 'Kalil Missen', initials: 'KM' }
                  ].map((instructor, i) => (
                    <div key={i} className="text-center">
                      <div className="border-b border-accent-primary/40 mb-2 pb-2 h-6"></div>
                      <p className="text-text-secondary text-xs font-dm-sans">{instructor.name}</p>
                    </div>
                  ))}
                </div>

                {/* QR Code & ID */}
                <div className="flex items-center justify-center gap-4 border-t border-accent-primary/20 pt-8">
                  <div className="w-16 h-16 bg-text-muted/10 rounded border border-text-muted/20"></div>
                  <div>
                    <p className="text-text-muted text-xs font-dm-sans">Verificar Autenticidade</p>
                    <p className="text-text-secondary font-mono text-xs">ID: CERT-2026-001847</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="grid md:grid-cols-2 gap-4">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={handleDownloadPDF}
              >
                📥 Baixar PDF
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="w-full"
                onClick={handleShareLinkedIn}
              >
                🔗 Compartilhar no LinkedIn
              </Button>
            </div>

            {/* Info */}
            <Card className="bg-accent-glow border-border-accent text-center">
              <p className="text-text-primary font-dm-sans">
                🎉 Parabéns pela conclusão! Seu certificado está pronto para compartilhar com o mundo.
              </p>
            </Card>
          </div>
        )}

        {/* Certificate History */}
        {courseComplete && (
          <Card className="mt-8">
            <h2 className="font-syne font-700 text-2xl text-text-primary mb-6">
              Histórico de Certificados
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-bg-card rounded-lg hover:bg-bg-card/80 transition-colors cursor-pointer">
                <div>
                  <p className="text-text-primary font-dm-sans font-600">
                    IA na Prática com Gemini
                  </p>
                  <p className="text-text-muted text-sm font-dm-sans">Emitido em 15 Jan 2026</p>
                </div>
                <span className="text-2xl">🎓</span>
              </div>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
