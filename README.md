# SP·IA Gemini - Plataforma de Curso IA

Uma plataforma completa de e-learning para o curso "IA na Prática com Gemini: Prompts que Fazem seu Negócio Crescer" da Escola de Negócios Saint Paul.

## 🚀 Características

- **Landing Page Completa** com 12 seções otimizadas
- **Plataforma de Curso** com dashboard, aulas, lab de prompts
- **Comunidade Interativa** com chat e forum
- **Sistema de Conquistas** com XP e níveis
- **Certificado Digital** ao concluir o curso
- **Design System Profissional** com cores e animações personalizadas
- **Responsivo** para desktop, tablet e mobile
- **Autenticação** com Context API

## 📋 Requisitos

- Node.js 16+
- npm ou yarn

## 🔧 Instalação

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Button.jsx
│   ├── Card.jsx
│   ├── CustomCursor.jsx
│   ├── DashboardLayout.jsx
│   ├── Header.jsx
│   ├── Input.jsx
│   ├── Logo.jsx
│   ├── Modal.jsx
│   ├── ParticleCanvas.jsx
│   ├── ProtectedRoute.jsx
│   ├── ScrollReveal.jsx
│   ├── Textarea.jsx
│   └── VideoModal.jsx
├── context/             # Context API
│   └── AuthContext.jsx
├── pages/               # Páginas da aplicação
│   ├── Landing.jsx
│   ├── Plans.jsx
│   ├── LeadCapture.jsx
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Lesson.jsx
│   ├── PromptLab.jsx
│   ├── Community.jsx
│   ├── Profile.jsx
│   ├── Settings.jsx
│   ├── Achievements.jsx
│   └── Certificate.jsx
├── App.jsx              # Roteador principal
├── main.jsx
└── index.css
```

## 🎨 Cores e Fontes

### Cores
- **Primary**: #2563EB (Azul)
- **Background**: #0a0a0a (Preto)
- **Secondary BG**: #111111
- **Card BG**: #1a1a1a
- **Text Primary**: #FFFFFF
- **Text Secondary**: #A1A1AA

### Fontes
- **Syne** (Headlines, 700-800)
- **DM Sans** (Body, 300-500)
- **JetBrains Mono** (Code blocks)

## 📱 Rotas

### Públicas
- `/` - Landing Page
- `/planos` - Página de Planos
- `/cadastro` - Lead Capture
- `/login` - Login

### Protegidas (requer autenticação)
- `/dashboard` - Dashboard principal
- `/dashboard/aula/:lessonId` - Lição
- `/dashboard/lab` - Prompt Lab
- `/dashboard/comunidade` - Comunidade
- `/dashboard/perfil` - Perfil do aluno
- `/dashboard/configuracoes` - Configurações
- `/dashboard/conquistas` - Achievements
- `/dashboard/certificado` - Certificado

## 🔐 Autenticação

A autenticação é mockada com:
- **Email**: qualquer email válido
- **Senha**: qualquer valor

Os dados são salvos em `localStorage` para persistência entre sessões.

## 🎬 Vídeo Introdutório

Para usar o vídeo introdutório:

1. Copie o arquivo de vídeo para: `public/videos/intro.mp4`
2. O vídeo será exibido na seção de aula com uma capa profissional

## 💬 WhatsApp

O número de WhatsApp está configurado em:
- Footer da landing page
- FAQ
- Settings
- Community

Número: `11 934041003`

## 🎯 Recursos Especiais

### Animações
- Scroll Reveal (fade + slideUp)
- Particle Network no Hero
- Typewriter effect no Framework C.T.F.R.
- Custom Cursor
- Smooth transitions em todos os elementos

### Funcionalidades
- Avaliação automática de prompts
- Chat com Professor Virtual
- Galeria de prompts da comunidade
- Sistema de XP e conquistas
- Certificado digital compartilhável
- Dark mode nativo

## 📝 Notas de Desenvolvimento

- Mock data está integrado no `AuthContext.jsx`
- Todos os components usam Tailwind CSS
- Sem bibliotecas externas de componentes
- Otimizado para performance
- SEO-friendly metadata

## 🚀 Deploy

O projeto está pronto para deploy em:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## 📄 Licença

Todos os direitos reservados © 2026 Escola de Negócios Saint Paul

## 👥 Instrutores

- Victor Fascina
- Arthur Faja
- Kalil Missen
