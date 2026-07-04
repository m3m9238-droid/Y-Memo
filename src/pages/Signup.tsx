// 회원가입: 이메일 + 소셜(OAuth) — 더미. 실제 인증은 PART 2.
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Field } from '../components/ui'
import { Icon } from '../icons/DuotoneIcons'
import { useAuth } from '../context/AuthContext'
import './pages.css'

export default function Signup() {
  const { signup, loginWithProvider } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    signup(name.trim(), email.trim())
    navigate('/', { replace: true })
  }

  function social(p: 'google' | 'kakao') {
    loginWithProvider(p)
    navigate('/', { replace: true })
  }

  return (
    <div className="auth">
      <div className="auth__card">
        <div className="auth__brand">
          <span className="brand__mark">🍲</span> 뽀글 가계부
        </div>
        <p className="auth__sub">30초면 시작해요. 무료로 가계부를 만들어보세요.</p>

        <form className="auth__form" onSubmit={submit}>
          <Field label="이름">
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="김뽀글" />
          </Field>
          <Field label="이메일">
            <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
          </Field>
          <Field label="비밀번호">
            <input className="input" type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="8자 이상" />
          </Field>
          <Button type="submit" block>
            회원가입
          </Button>
        </form>

        <div className="divider">또는 소셜 계정으로</div>
        <div className="social">
          <Button variant="ghost" block onClick={() => social('google')}>
            <Icon name="google" size={18} /> Google로 시작하기
          </Button>
          <Button variant="ghost" block onClick={() => social('kakao')}>
            <Icon name="kakao" size={18} /> 카카오로 시작하기
          </Button>
        </div>

        <p className="auth__switch">
          이미 계정이 있으신가요? <Link to="/login">로그인</Link>
        </p>
      </div>
    </div>
  )
}
