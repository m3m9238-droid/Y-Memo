// 대시보드: 이번 달 요약(잔액·고정지출·생활비·비상금) + 추이 차트 + 최근 내역
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import { Card, StatCard, Button, won } from '../components/ui'
import { Icon } from '../icons/DuotoneIcons'
import { useAuth } from '../context/AuthContext'
import { dummyTransactions, spendingTrend } from '../data/dummy'
import type { Transaction } from '../types'
import './pages.css'

const THIS_MONTH = '2026-07'

export default function Dashboard() {
  const { user } = useAuth()

  // 이번 달 수입/지출/고정지출 집계
  const { income, expense, fixed, balance } = useMemo(() => {
    const inMonth = dummyTransactions.filter((t) => t.date.startsWith(THIS_MONTH))
    const income = sum(inMonth.filter((t) => t.type === 'income'))
    const expense = sum(inMonth.filter((t) => t.type === 'expense'))
    const fixed = sum(inMonth.filter((t) => t.type === 'expense' && t.fixed))
    return { income, expense, fixed, balance: income - expense }
  }, [])

  // 주간 생활비(5만원) 소진 현황 (더미: 생활비 카테고리 기준)
  const weekly = user?.weeklyAllowance ?? 50_000
  const weeklySpent = 42_300
  const weeklyPct = Math.min(100, Math.round((weeklySpent / weekly) * 100))

  const recent = dummyTransactions.slice(0, 6)

  return (
    <div className="page">
      <div className="page__intro">
        <h1>안녕하세요, {user?.name ?? '뽀글'}님 👋</h1>
        <p>2026년 7월의 가계부 요약이에요.</p>
      </div>

      {/* 요약 통계 4종 */}
      <div className="grid grid--stats">
        <StatCard
          icon="wallet"
          label="이번 달 잔액"
          value={won(balance)}
          foot={
            <>
              수입 <b className="amount-in">{won(income)}</b> · 지출{' '}
              <b className="amount-out">{won(expense)}</b>
            </>
          }
        />
        <StatCard
          icon="pushpin"
          label="고정지출"
          value={won(fixed)}
          foot="월세·통신·구독 등 매달 나가는 돈"
        />
        <StatCard
          icon="coins"
          label="주간 생활비"
          value={won(weekly)}
          foot={`이번 주 ${won(weeklySpent)} 사용 (${weeklyPct}%)`}
        />
        <StatCard
          icon="piggy"
          label="비상금"
          value={won(user?.emergencyFund ?? 0)}
          foot="목표 300만원까지 60만원"
        />
      </div>

      <div className="grid grid--2">
        {/* 수입/지출 추이 */}
        <Card
          title="최근 6개월 추이"
          action={
            <span className="badge">
              <Icon name="trend" size={14} /> 월별
            </span>
          }
        >
          <div style={{ width: '100%', height: 280 }}>
            <ResponsiveContainer>
              <BarChart data={spendingTrend} barGap={6}>
                <CartesianGrid vertical={false} stroke="#EFF3F4" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#536471', fontSize: 12 }} />
                <YAxis
                  tickFormatter={(v) => `${v / 10000}만`}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#536471', fontSize: 12 }}
                  width={40}
                />
                <Tooltip
                  formatter={(v: number) => won(v)}
                  contentStyle={{ borderRadius: 12, border: '1px solid #EFF3F4', fontSize: 13 }}
                />
                <Legend wrapperStyle={{ fontSize: 13 }} />
                <Bar dataKey="수입" fill="#1D9BF0" radius={[6, 6, 0, 0]} maxBarSize={22} />
                <Bar dataKey="지출" fill="#0F1419" radius={[6, 6, 0, 0]} maxBarSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* 주간 생활비 게이지 + 비상금 */}
        <Card title="이번 주 생활비">
          <div className="stat__value">{won(weekly - weeklySpent)}</div>
          <div className="muted" style={{ fontSize: 13 }}>
            남은 생활비 · 주 예산 {won(weekly)}
          </div>
          <div className="progress" aria-label={`생활비 ${weeklyPct}% 사용`}>
            <span style={{ width: `${weeklyPct}%` }} />
          </div>
          <p className="muted" style={{ fontSize: 12.5, marginTop: 10 }}>
            매주 월요일 {won(weekly)}이 충전돼요.
          </p>

          <div className="card__head" style={{ marginTop: 24 }}>
            <h3 className="card__title" style={{ fontSize: 15 }}>비상금</h3>
            <Icon name="piggy" size={20} style={{ color: 'var(--primary)' }} />
          </div>
          <div className="stat__value" style={{ fontSize: 22 }}>
            {won(user?.emergencyFund ?? 0)}
          </div>
          <div className="progress">
            <span style={{ width: '80%' }} />
          </div>
          <p className="muted" style={{ fontSize: 12.5, marginTop: 10 }}>
            목표 300만원의 80% 달성
          </p>
        </Card>
      </div>

      {/* 최근 거래 */}
      <Card
        title="최근 거래"
        action={
          <Link to="/transactions">
            <Button variant="ghost" size="sm">
              전체 보기
            </Button>
          </Link>
        }
      >
        <ul className="txlist">
          {recent.map((t) => (
            <TxRow key={t.id} tx={t} />
          ))}
        </ul>
      </Card>
    </div>
  )
}

function TxRow({ tx }: { tx: Transaction }) {
  const isIn = tx.type === 'income'
  return (
    <li className="tx">
      <span className={`tx__ico ${isIn ? 'tx__ico--in' : ''}`}>
        <Icon name={isIn ? 'trend' : tx.fixed ? 'pushpin' : 'receipt'} size={20} />
      </span>
      <div className="tx__main">
        <div className="tx__title">
          {tx.title}
          {tx.fixed && <span className="badge badge--fixed">고정</span>}
        </div>
        <div className="tx__meta">
          {tx.category} · {tx.date}
        </div>
      </div>
      <div className={`tx__amt ${isIn ? 'amount-in' : 'amount-out'}`}>
        {isIn ? '+' : '-'}
        {won(tx.amount)}
      </div>
    </li>
  )
}

function sum(list: Transaction[]): number {
  return list.reduce((acc, t) => acc + t.amount, 0)
}
