import { useAuth } from '@/hooks/useAuth'
import Landing from '@/components/pages/Landing'
import Dashboard from '@/components/pages/Dashboard'

function App() {
  const { user, loading, login, logout } = useAuth()

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center" style={{ background: '#F0FFDF' }}>
        <div className="text-center">
          <div className="text-5xl animate-bounce">🌷</div>
          <p className="font-pacifico text-[#A8DF8E] mt-4 text-xl">Cargando...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Landing onLogin={login} />
  }

  return <Dashboard userName={user.name} onLogout={logout} />
}

export default App
