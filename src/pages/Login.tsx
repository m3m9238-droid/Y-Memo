// 로그인: 이메일 + 소셜(OAuth) — 더미. 실제 인증은 PART 2.
import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Button, Field } from '../components/ui'
import { Icon } from '../icons/DuotoneIcons'
import { useAuth } from '../context/AuthContext'
import './pages.css'

export default function Login() {
  const { login, loginWithProvider } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string })?.from ?? '/'

  const [email, setEmail] = useState('bboggl@ymemo.app')
  const [pw, setPw] = useState('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    login(email.trim())
    navigate(from, { replace: true })
  }

  function social(p: 'google' | 'kakao') {
    loginWithProvider(p)
    navigate(from, { replace: true })
  }

  return (
    <div className="auth">
      <div className="auth__card">
        <div className="auth__brand">
          <span className="brand__mark">🍲</span> 뽀글 가계부
        </div>
        <p className="auth__sub">다시 오셨네요! 로그인하고 가계부를 관리하세요.</p>

        <form className="auth__form" onSubmit={submit}>
          <Field label="이메일">
            <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
          </Field>
          <Field label="비밀번호">
            <input className="input" type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••" />
          </Field>
          <Button type="submit" block>
            로그인
          </Button>
        </form>

        <div className="divider">또는 소셜 계정으로</div>
        <div className="social">
          <Button variant="ghost" block onClick={() => social('google')}>
            <Icon name="google" size={18} /> Google로 계속하기
          </Button>
          <Button variant="ghost" block onClick={() => social('kakao')}>
            <Icon name="kakao" size={18} /> 카카오로 계속하기
          </Button>
        </div>

        <p className="auth__switch">
          아직 계정이 없으신가요? <Link to="/signup">회원가입</Link>
        </p>
      </div>
    </div>
  )
}
