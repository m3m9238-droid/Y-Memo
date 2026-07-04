// 앱 셸: 사이드바 + 상단바 + 콘텐츠 아웃렛
import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Icon, type IconName } from '../../icons/DuotoneIcons'
import { useAuth } from '../../context/AuthContext'
import './layout.css'

const NAV: { to: string; label: string; icon: IconName }[] = [
  { to: '/', label: '대시보드', icon: 'dashboard' },
  { to: '/transactions', label: '거래내역', icon: 'receipt' },
  { to: '/mypage', label: '마이페이지', icon: 'user' },
]

const TITLES: Record<string, string> = {
  '/': '대시보드',
  '/transactions': '거래내역',
  '/mypage': '마이페이지',
}

export default function AppShell() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const title = TITLES[pathname] ?? '뽀글 가계부'

  return (
    <div className={`shell ${open ? 'is-open' : ''}`}>
      <div className="backdrop" onClick={() => setOpen(false)} />

      <aside className="sidebar">
        <div className="brand">
          <span className="brand__mark">🍲</span>
          뽀글 가계부
        </div>

        <nav className="nav" onClick={() => setOpen(false)}>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'}>
              <Icon name={n.icon} size={22} />
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__foot">
          {user && (
            <div className="userchip">
              <span className="avatar">{user.name.charAt(0)}</span>
              <div className="userchip__meta">
                <div className="userchip__name">{user.name}</div>
                <div className="userchip__mail">{user.email}</div>
              </div>
            </div>
          )}
          <button className="btn btn--ghost btn--sm" onClick={logout}>
            <Icon name="signout" size={16} />
            로그아웃
          </button>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="topbar__menu" onClick={() => setOpen((v) => !v)} aria-label="메뉴">
              <Icon name="menu" size={26} />
            </button>
            <span className="topbar__title">{title}</span>
          </div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
