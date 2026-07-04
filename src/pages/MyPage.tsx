// 마이페이지: 프로필 조회/수정 (더미 — 본인 데이터만. 실제 API는 PART 2)
import { useState } from 'react'
import { Button, Card, Field, StatCard, won } from '../components/ui'
import { Icon } from '../icons/DuotoneIcons'
import { useAuth } from '../context/AuthContext'
import './pages.css'

export default function MyPage() {
  const { user, updateProfile } = useAuth()
  const [edit, setEdit] = useState(false)
  const [saved, setSaved] = useState(false)

  // 폼 로컬 상태
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [budget, setBudget] = useState(String(user?.monthlyBudget ?? 0))
  const [weekly, setWeekly] = useState(String(user?.weeklyAllowance ?? 50000))
  const [emergency, setEmergency] = useState(String(user?.emergencyFund ?? 0))

  if (!user) return null

  function save(e: React.FormEvent) {
    e.preventDefault()
    updateProfile({
      name,
      email,
      monthlyBudget: Number(budget) || 0,
      weeklyAllowance: Number(weekly) || 0,
      emergencyFund: Number(emergency) || 0,
    })
    setEdit(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2200)
  }

  return (
    <div className="page">
      <div className="page__intro">
        <h1>마이페이지</h1>
        <p>내 프로필과 예산 설정을 관리해요. (본인 데이터만 조회·수정 가능)</p>
      </div>

      {/* 프로필 헤더 */}
      <Card>
        <div className="profile__head">
          <span className="avatar">{user.name.charAt(0)}</span>
          <div style={{ flex: 1 }}>
            <div className="profile__name">{user.name}</div>
            <div className="muted">{user.email}</div>
            <div className="muted" style={{ fontSize: 12.5, marginTop: 4 }}>
              가입일 {user.joinedAt}
            </div>
          </div>
          {!edit && (
            <Button icon="pencil" size="sm" onClick={() => setEdit(true)}>
              프로필 수정
            </Button>
          )}
        </div>
      </Card>

      {/* 예산 요약 */}
      <div className="grid grid--stats">
        <StatCard icon="wallet" label="월 예산" value={won(user.monthlyBudget)} />
        <StatCard icon="coins" label="주간 생활비" value={won(user.weeklyAllowance)} />
        <StatCard icon="piggy" label="비상금" value={won(user.emergencyFund)} />
        <StatCard icon="calendar" label="사용 개월" value="8개월" />
      </div>

      {/* 수정 폼 */}
      {edit ? (
        <Card title="프로필 · 예산 수정">
          <form className="form-grid" onSubmit={save}>
            <Field label="이름">
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <Field label="이메일">
              <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
            <Field label="월 예산(원)">
              <input className="input" type="number" value={budget} onChange={(e) => setBudget(e.target.value)} />
            </Field>
            <Field label="주간 생활비(원)">
              <input className="input" type="number" value={weekly} onChange={(e) => setWeekly(e.target.value)} />
            </Field>
            <Field label="비상금(원)">
              <input className="input" type="number" value={emergency} onChange={(e) => setEmergency(e.target.value)} />
            </Field>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
              <Button type="submit" block>
                저장
              </Button>
              <Button type="button" variant="ghost" onClick={() => setEdit(false)}>
                취소
              </Button>
            </div>
          </form>
          <p className="muted" style={{ fontSize: 12.5, marginTop: 14 }}>
            ⚠️ 지금은 화면(더미) 저장이에요. 실제 서버 저장은 PART 2에서 연동합니다.
          </p>
        </Card>
      ) : (
        saved && (
          <div className="badge badge--fixed" style={{ alignSelf: 'flex-start' }}>
            <Icon name="check" size={15} /> 프로필이 저장되었어요
          </div>
        )
      )}
    </div>
  )
}
