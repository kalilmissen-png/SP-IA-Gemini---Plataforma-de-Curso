import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import CustomCursor from './components/CustomCursor'
import ProtectedRoute from './components/ProtectedRoute'

// Pages
import Landing from './pages/Landing'
import Plans from './pages/Plans'
import LeadCapture from './pages/LeadCapture'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Lesson from './pages/Lesson'
import PromptLab from './pages/PromptLab'
import Community from './pages/Community'
import Profile from './pages/Profile'
import Settings from './pages/Settings'
import Achievements from './pages/Achievements'
import Certificate from './pages/Certificate'

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <CustomCursor />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/planos" element={<Plans />} />
          <Route path="/cadastro" element={<LeadCapture />} />
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/aula/:lessonId"
            element={
              <ProtectedRoute>
                <Lesson />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/lab"
            element={
              <ProtectedRoute>
                <PromptLab />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/comunidade"
            element={
              <ProtectedRoute>
                <Community />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/perfil"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/configuracoes"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/conquistas"
            element={
              <ProtectedRoute>
                <Achievements />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/certificado"
            element={
              <ProtectedRoute>
                <Certificate />
              </ProtectedRoute>
            }
          />

          {/* Catch All */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}
