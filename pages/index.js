import { useSession } from 'next-auth/react'
import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import withAuth from '../components/withAuth'
import Link from 'next/link'
import { GITHUB_BASE } from '../lib/constants'

function Home() {
  const { data: session } = useSession()
  const [count, setCount] = useState('...')
  const [countries, setCountries] = useState('...')

  useEffect(() => {
    fetch('/api/participants').then(r => r.json()).then(data => {
      if (Array.isArray(data)) {
        setCount(data.length)
        setCountries(new Set(data.map(p => p.country).filter(Boolean)).size)
      }
    }).catch(() => {})
  }, [])

  return (
    <Layout>
      {th => (
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', height:'100%' }}>
          {/* LEFT */}
          <div style={{ padding:'28px 32px', overflowY:'auto', display:'flex', flexDirection:'column', gap:20 }}>
            <div>
              <h1 style={{ fontFamily:'Rajdhani,sans-serif', fontSize:36, fontWeight:700, lineHeight:1.1 }}>
                Марафон<br/><span style={{ color:th.primary }}>Skills 2026</span>
              </h1>
              {session?.user && (
                <p style={{ color:th.textSec, fontSize:13, marginTop:6 }}>
                  Добро пожаловать, <strong style={{ color:th.text }}>{session.user.name}</strong>!
                </p>
              )}
              <p style={{ color:th.textSec, fontSize:13, marginTop:6, lineHeight:1.6 }}>
                Официальная система регистрации участников. Проверьте готовность, рассчитайте BMI и отслеживайте статистику.
              </p>
            </div>

            <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
              <Link href="/register"><button style={{ background:`linear-gradient(135deg,${th.primary},${th.primaryDk})`, color:'#fff', borderRadius:10, padding:'10px 20px', fontSize:13, fontWeight:700, border:'none', cursor:'pointer', boxShadow:`0 4px 16px ${th.shadow}`, fontFamily:'inherit' }}>📝 Регистрация</button></Link>
              <Link href="/participants"><button style={{ background:'rgba(255,255,255,0.06)', border:`1px solid ${th.border}`, color:th.textSec, borderRadius:10, padding:'10px 20px', fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>👥 Участники</button></Link>
              <Link href="/bmi"><button style={{ background:'rgba(255,255,255,0.06)', border:`1px solid ${th.border}`, color:th.textSec, borderRadius:10, padding:'10px 20px', fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'inherit' }}>⚖️ Расчёт BMI</button></Link>
            </div>

            {/* Stats */}
            <div style={{ display:'flex', gap:10 }}>
              {[
                { icon:'👤', label:'Участников', value:count },
                { icon:'🌍', label:'Стран',       value:countries },
                { icon:'🏆', label:'Забегов',     value:8 },
                { icon:'🏙️', label:'Городов',     value:12 },
              ].map(s => (
                <div key={s.label} style={{ background:th.card, border:`1px solid ${th.border}`, borderRadius:14, padding:'14px 18px', flex:1, transition:'background 0.4s' }}>
                  <div style={{ fontSize:18, color:th.primary, marginBottom:6 }}>{s.icon}</div>
                  <div style={{ fontSize:10, fontWeight:700, letterSpacing:1, color:th.textSec, textTransform:'uppercase' }}>{s.label}</div>
                  <div style={{ fontFamily:'Rajdhani,sans-serif', fontSize:28, fontWeight:700 }}>{s.value}</div>
                </div>
              ))}
            </div>

            {/* Info cards */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
              <div style={{ background:th.card, border:`1px solid ${th.border}`, borderRadius:14, padding:'14px 18px' }}>
                <div style={{ fontSize:11, color:th.textSec, fontWeight:600, marginBottom:4 }}>📏 Дистанция</div>
                <div style={{ fontFamily:'Rajdhani,sans-serif', fontSize:22, fontWeight:700, color:th.primary }}>42,195 <span style={{ fontSize:13, color:th.textSec, fontFamily:'Inter' }}>км</span></div>
              </div>
              <div style={{ background:th.card, border:`1px solid ${th.border}`, borderRadius:14, padding:'14px 18px' }}>
                <div style={{ fontSize:11, color:th.textSec, fontWeight:600, marginBottom:4 }}>🥇 Рекорд</div>
                <div style={{ fontFamily:'Rajdhani,sans-serif', fontSize:22, fontWeight:700, color:th.primary }}>2:01 <span style={{ fontSize:13, color:th.textSec, fontFamily:'Inter' }}>ч/мин</span></div>
              </div>
            </div>

            {/* Pace badge */}
            <div style={{ background:th.badgeBg, border:`1px solid ${th.badgeBd}`, borderRadius:12, padding:'10px 16px', display:'inline-flex', alignItems:'center', gap:10, alignSelf:'flex-start' }}>
              <span style={{ fontSize:18 }}>👟</span>
              <div>
                <div style={{ fontSize:10, color:th.textSec, fontWeight:600, letterSpacing:0.5 }}>Средний результат</div>
                <div style={{ fontFamily:'Rajdhani,sans-serif', fontSize:18, fontWeight:700, color:th.primary }}>4:32 мин/км</div>
              </div>
            </div>

            {/* Quote */}
            <div style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:'16px 20px', fontSize:13, color:th.textSec, lineHeight:1.7 }}>
              Примерно на <strong style={{ color:th.text }}>30–35 километре</strong> многие бегуны сталкиваются с явлением, которое называют «стеной». Преодоление этого барьера — это уже не вопрос физики, а вопрос чистого упрямства и силы духа.
            </div>
          </div>

          {/* RIGHT hero */}
          <div style={{ position:'relative', overflow:'hidden' }}>
            <img src={`${GITHUB_BASE}marathon_hero.png`} style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', opacity:0.55 }} alt=""
                 onError={e => e.target.style.display='none'}/>
            <div style={{ position:'absolute', inset:0, background:`linear-gradient(to right, ${th.bg} 0%, rgba(0,0,0,0.4) 35%, transparent 70%)` }}/>

            {/* Date badge */}
            <div style={{ position:'absolute', top:20, left:20, background:'rgba(0,0,0,0.55)', border:`1px solid ${th.badgeBd}`, borderRadius:16, padding:'14px 20px', backdropFilter:'blur(8px)' }}>
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:1, color:th.textSec, textTransform:'uppercase', marginBottom:4 }}>🗓 Дата марафона</div>
              <div style={{ fontFamily:'Rajdhani,sans-serif', fontSize:22, fontWeight:700, color:th.primary }}>15 ИЮНЯ 2026</div>
            </div>

            {/* Weather */}
            <div style={{ position:'absolute', bottom:16, left:16, right:16, background:'rgba(0,0,0,0.7)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:12, padding:'12px 16px', display:'grid', gridTemplateColumns:'1fr 1fr 1fr', backdropFilter:'blur(8px)' }}>
              {[['🥇','Медали','Gold'],['🌡️','Температура','+18°C'],['💨','Ветер','12 км/ч']].map(([icon,lbl,val]) => (
                <div key={lbl} style={{ textAlign:'center' }}>
                  <div style={{ fontSize:18, color:th.primary, marginBottom:2 }}>{icon}</div>
                  <div style={{ fontSize:10, color:th.textSec }}>{lbl}</div>
                  <div style={{ fontSize:12, fontWeight:700, color:th.primary }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}

export default withAuth(Home)
