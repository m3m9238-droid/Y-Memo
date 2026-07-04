// 재사용 UI 컴포넌트 모음
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Icon, type IconName } from '../../icons/DuotoneIcons'
import './ui.css'

/* 버튼 — 외곽선 스타일(디자인 시스템). variant/active/block 지원 */
type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost'
  active?: boolean
  block?: boolean
  size?: 'sm' | 'md'
  icon?: IconName
}
export function Button({
  variant = 'primary',
  active = false,
  block = false,
  size = 'md',
  icon,
  className = '',
  children,
  ...rest
}: BtnProps) {
  const cls = [
    'btn',
    variant === 'ghost' && 'btn--ghost',
    active && 'is-active',
    block && 'btn--block',
    size === 'sm' && 'btn--sm',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <button className={cls} aria-pressed={active || undefined} {...rest}>
      {icon && <Icon name={icon} size={size === 'sm' ? 16 : 18} />}
      {children}
    </button>
  )
}

/* 카드 컨테이너 */
export function Card({
  title,
  action,
  children,
  className = '',
}: {
  title?: string
  action?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`card ${className}`}>
      {(title || action) && (
        <header className="card__head">
          {title && <h3 className="card__title">{title}</h3>}
          {action}
        </header>
      )}
      {children}
    </section>
  )
}

/* 통계(요약) 카드 */
export function StatCard({
  icon,
  label,
  value,
  foot,
}: {
  icon: IconName
  label: string
  value: string
  foot?: ReactNode
}) {
  return (
    <div className="card stat">
      <div className="stat__top">
        <span className="stat__icon">
          <Icon name={icon} size={20} />
        </span>
        {label}
      </div>
      <div className="stat__value">{value}</div>
      {foot && <div className="stat__foot">{foot}</div>}
    </div>
  )
}

/* 라벨 인풋 */
export function Field({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
    </div>
  )
}

/* 통화 포맷 */
export function won(n: number): string {
  return n.toLocaleString('ko-KR') + '원'
}
