import { signIn, getSession } from 'next-auth/react'
import { useState } from 'react'
import { GITHUB_BASE } from '../lib/constants'

export default function LoginPage() {
  const [adminLogin, setAdminLogin] = useState('')
  const [adminPwd, setAdminPwd]     = useState('')
  const [error, setError]           = useState('')

  function handleAdminLogin() {
    if (adminLogin === 'admin' && adminPwd === 'admin') {
      // Store admin flag and redirect
      sessionStorage.setItem('isAdmin', '1')
      window.location.href = '/admin'
    } else {
      setError('⚠ Неверный логин или пароль')
      setAdminPwd('')
    }
  }

  const inp = {
    background: '#0C1E34', border: '1px solid #1E3C64', borderRadius: 8,
    padding: '10px 12px', color: '#fff', fontSize: 14, outline: 'none', width: '100%',
    fontFamily: 'inherit',
  }
  const row = { display: 'grid', gridTemplateColumns: '90px 1fr', alignItems: 'center', gap: 12, marginBottom: 14 }
  const lbl = { fontSize: 13, fontWeight: 600, color: '#C9D4E5', textAlign: 'right' }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#081320', fontFamily: "'Inter', 'Segoe UI', sans-serif",
      backgroundImage: 'radial-gradient(ellipse at 40% 40%, rgba(0,198,255,0.07) 0%, transparent 60%)'
    }}>
      <div style={{
        background: '#11243B', border: '1px solid #1E3C64', borderRadius: 20,
        padding: '40px 48px', width: 440, maxWidth: '95vw',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 20 }}>
          <img src={`${GITHUB_BASE}nav_logo.png`} style={{ height: 36 }} alt="logo"
               onError={e => { e.target.style.display='none' }}/>
          <span style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 22, fontWeight: 700, letterSpacing: 1, color: '#fff' }}>
            MARATHON SKILLS
          </span>
        </div>

        <h2 style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: 24, fontWeight: 700, textAlign: 'center', marginBottom: 6 }}>
          Авторизация
        </h2>
        <p style={{ fontSize: 13, color: '#C9D4E5', textAlign: 'center', marginBottom: 28, lineHeight: 1.6 }}>
          Пожалуйста, авторизуйтесь в системе,<br/>используя ваш логин и пароль.
        </p>

        {/* Error */}
        {error && (
          <div style={{ background: 'rgba(255,72,96,0.1)', border: '1px solid rgba(255,72,96,0.3)', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#FF4860', textAlign: 'center', marginBottom: 14 }}>
            {error}
          </div>
        )}

        {/* Admin fields */}
        <div style={row}>
          <label style={lbl}>Логин:</label>
          <input style={inp} type="text" placeholder="Введите ваш логин" value={adminLogin}
            onChange={e => { setAdminLogin(e.target.value); setError('') }} autoComplete="off"/>
        </div>
        <div style={row}>
          <label style={lbl}>Пароль:</label>
          <input style={inp} type="password" placeholder="Введите ваш пароль" value={adminPwd}
            onChange={e => { setAdminPwd(e.target.value); setError('') }}
            onKeyDown={e => e.key === 'Enter' && handleAdminLogin()}/>
        </div>

        <button onClick={handleAdminLogin} style={{
          width: '100%', padding: '11px', borderRadius: 10, marginBottom: 16,
          background: 'linear-gradient(135deg, #00C6FF, #0072FF)',
          border: 'none', color: '#fff', fontSize: 14, fontWeight: 700,
          cursor: 'pointer', fontFamily: 'inherit',
        }}>
          Войти
        </button>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{ flex: 1, height: 1, background: '#1E3C64' }}/>
          <span style={{ fontSize: 12, color: '#C9D4E5' }}>или</span>
          <div style={{ flex: 1, height: 1, background: '#1E3C64' }}/>
        </div>

        {/* Google button */}
        <button
          onClick={() => signIn('google', { callbackUrl: '/' })}
          style={{
            width: '100%', padding: '11px', borderRadius: 10,
            background: '#fff', border: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            fontSize: 14, fontWeight: 600, color: '#1a1a1a', cursor: 'pointer',
            fontFamily: 'inherit', boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity='0.92'}
          onMouseLeave={e => e.currentTarget.style.opacity='1'}
        >
          <svg width="18" height="18" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.6 33.1 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9L37 9.7C33.4 6.5 29 4.5 24 4.5 12.7 4.5 3.5 13.7 3.5 25S12.7 45.5 24 45.5c11 0 20-8 20-20.5 0-1.4-.1-2.7-.4-5z"/>
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.7 1.1 7.8 2.9L37 9.7C33.4 6.5 29 4.5 24 4.5c-7.7 0-14.3 4.4-17.7 10.2z"/>
            <path fill="#4CAF50" d="M24 45.5c4.9 0 9.3-1.8 12.7-4.8l-5.9-5c-1.9 1.3-4.2 2-6.8 2-5.2 0-9.6-3.5-11.2-8.3l-6.5 5C9.6 41 16.3 45.5 24 45.5z"/>
            <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.8 2.3-2.3 4.2-4.2 5.5l5.9 5c3.5-3.2 5.5-8 5.5-13.5 0-1.4-.1-2.7-.4-5H43.6z"/>
          </svg>
          Войти через Google
        </button>

        <button onClick={() => window.history.back()} style={{
          width: '100%', marginTop: 12, padding: '9px', borderRadius: 10,
          background: 'rgba(255,255,255,0.05)', border: '1px solid #1E3C64',
          color: '#C9D4E5', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
        }}>
          Отмена
        </button>
      </div>
    </div>
  )
}

export async function getServerSideProps(context) {
  const session = await getSession(context)
  if (session) return { redirect: { destination: '/', permanent: false } }
  return { props: {} }
}
