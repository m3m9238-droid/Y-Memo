// 공통 타입 정의

export type TxType = 'income' | 'expense'

export type Category =
  | '식비'
  | '교통'
  | '고정지출'
  | '생활비'
  | '문화'
  | '의료'
  | '급여'
  | '용돈'
  | '기타'

export interface Transaction {
  id: string
  date: string // YYYY-MM-DD
  title: string
  category: Category
  type: TxType
  amount: number // 원 단위 (양수)
  fixed?: boolean // 고정지출 여부
}

export interface UserProfile {
  id: string
  name: string
  email: string
  avatar?: string
  joinedAt: string
  monthlyBudget: number // 월 예산
  weeklyAllowance: number // 주간 생활비
  emergencyFund: number // 비상금 잔액
}
