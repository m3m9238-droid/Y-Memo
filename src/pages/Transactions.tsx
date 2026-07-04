// 거래내역: 키워드 검색 + 카테고리 필터 + 정렬 + 거래 추가(더미)
import { useMemo, useState } from 'react'
import { Button, Card, Field, won } from '../components/ui'
import { Icon } from '../icons/DuotoneIcons'
import { dummyTransactions } from '../data/dummy'
import type { Category, Transaction, TxType } from '../types'
import './pages.css'

type SortKey = 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'
const CATEGORIES: (Category | '전체')[] = ['전체', '식비', '교통', '고정지출', '생활비', '문화', '의료', '급여', '용돈', '기타']

export default function Transactions() {
  const [items, setItems] = useState<Transaction[]>(dummyTransactions)
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<Category | '전체'>('전체')
  const [sort, setSort] = useState<SortKey>('date-desc')
  const [showForm, setShowForm] = useState(false)

  // 검색 + 필터 + 정렬 (소규모이므로 클라이언트 필터)
  const filtered = useMemo(() => {
    const key = q.trim().toLowerCase()
    let list = items.filter((t) => {
      const matchQ = !key || t.title.toLowerCase().includes(key) || t.category.toLowerCase().includes(key)
      const matchCat = cat === '전체' || t.category === cat
      return matchQ && matchCat
    })
    list = [...list].sort((a, b) => {
      switch (sort) {
        case 'date-asc':
          return a.date.localeCompare(b.date)
        case 'amount-desc':
          return b.amount - a.amount
        case 'amount-asc':
          return a.amount - b.amount
        default:
          return b.date.localeCompare(a.date)
      }
    })
    return list
  }, [items, q, cat, sort])

  const total = useMemo(() => {
    const income = filtered.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const expense = filtered.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    return { income, expense }
  }, [filtered])

  function addTx(tx: Transaction) {
    setItems((prev) => [tx, ...prev])
    setShowForm(false)
  }

  return (
    <div className="page">
      <div className="page__intro" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h1>거래내역</h1>
          <p>
            총 {filtered.length}건 · 수입 <b className="amount-in">{won(total.income)}</b> · 지출{' '}
            <b className="amount-out">{won(total.expense)}</b>
          </p>
        </div>
        <Button icon="plus" active={showForm} onClick={() => setShowForm((v) => !v)}>
          거래 추가
        </Button>
      </div>

      {showForm && <AddForm onAdd={addTx} onCancel={() => setShowForm(false)} />}

      <Card>
        {/* 검색 / 필터 / 정렬 툴바 */}
        <div className="toolbar" style={{ marginBottom: 16 }}>
          <div className="searchbox">
            <Icon name="search" size={18} />
            <input
              className="input"
              placeholder="내역·카테고리 검색"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <select className="select" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
            <option value="date-desc">최신순</option>
            <option value="date-asc">오래된순</option>
            <option value="amount-desc">금액 높은순</option>
            <option value="amount-asc">금액 낮은순</option>
          </select>
        </div>

        <div className="chips" style={{ marginBottom: 8 }}>
          {CATEGORIES.map((c) => (
            <Button key={c} size="sm" variant="ghost" active={cat === c} onClick={() => setCat(c)}>
              {c}
            </Button>
          ))}
        </div>

        {/* 리스트 */}
        {filtered.length === 0 ? (
          <div className="empty">
            <Icon name="search" size={36} style={{ opacity: 0.4 }} />
            <p>검색 결과가 없어요.</p>
          </div>
        ) : (
          <ul className="txlist">
            {filtered.map((t) => (
              <li className="tx" key={t.id}>
                <span className={`tx__ico ${t.type === 'income' ? 'tx__ico--in' : ''}`}>
                  <Icon name={t.type === 'income' ? 'trend' : t.fixed ? 'pushpin' : 'receipt'} size={20} />
                </span>
                <div className="tx__main">
                  <div className="tx__title">
                    {t.title}
                    {t.fixed && <span className="badge badge--fixed">고정</span>}
                  </div>
                  <div className="tx__meta">
                    {t.category} · {t.date}
                  </div>
                </div>
                <div className={`tx__amt ${t.type === 'income' ? 'amount-in' : 'amount-out'}`}>
                  {t.type === 'income' ? '+' : '-'}
                  {won(t.amount)}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}

/* 거래 추가 폼 (더미 — 로컬 상태에만 반영) */
function AddForm({ onAdd, onCancel }: { onAdd: (t: Transaction) => void; onCancel: () => void }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState<TxType>('expense')
  const [category, setCategory] = useState<Category>('식비')
  const [date, setDate] = useState('2026-07-04')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const amt = Number(amount)
    if (!title.trim() || !amt) return
    onAdd({
      id: 't_' + Date.now(),
      title: title.trim(),
      amount: amt,
      type,
      category,
      date,
      fixed: category === '고정지출',
    })
  }

  return (
    <Card title="새 거래 추가">
      <form className="form-grid" onSubmit={submit}>
        <Field label="내용">
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="예: 점심 - 김밥" />
        </Field>
        <Field label="금액(원)">
          <input className="input" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="9000" />
        </Field>
        <Field label="분류">
          <select className="select" value={type} onChange={(e) => setType(e.target.value as TxType)}>
            <option value="expense">지출</option>
            <option value="income">수입</option>
          </select>
        </Field>
        <Field label="카테고리">
          <select className="select" value={category} onChange={(e) => setCategory(e.target.value as Category)}>
            {CATEGORIES.filter((c) => c !== '전체').map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="날짜">
          <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </Field>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
          <Button type="submit" block>
            저장
          </Button>
          <Button type="button" variant="ghost" onClick={onCancel}>
            취소
          </Button>
        </div>
      </form>
    </Card>
  )
}
