// 더미 데이터 — 화면이 비어 보이지 않도록 채움 (백엔드 연동은 PART 2)
import type { Transaction, UserProfile } from '../types'

export const dummyProfile: UserProfile = {
  id: 'u_001',
  name: '김뽀글',
  email: 'bboggl@ymemo.app',
  joinedAt: '2025-11-02',
  monthlyBudget: 1_800_000,
  weeklyAllowance: 50_000, // 주마다 사용하는 생활비 5만원
  emergencyFund: 2_400_000, // 비상금
}

// 이번 달(2026-07) 거래 내역
export const dummyTransactions: Transaction[] = [
  { id: 't01', date: '2026-07-03', title: '점심 - 김치찌개', category: '식비', type: 'expense', amount: 9_000 },
  { id: 't02', date: '2026-07-03', title: '지하철', category: '교통', type: 'expense', amount: 2_800 },
  { id: 't03', date: '2026-07-02', title: '넷플릭스 구독', category: '고정지출', type: 'expense', amount: 17_000, fixed: true },
  { id: 't04', date: '2026-07-02', title: '카페 아메리카노', category: '문화', type: 'expense', amount: 4_500 },
  { id: 't05', date: '2026-07-01', title: '7월 급여', category: '급여', type: 'income', amount: 3_200_000 },
  { id: 't06', date: '2026-07-01', title: '월세', category: '고정지출', type: 'expense', amount: 550_000, fixed: true },
  { id: 't07', date: '2026-07-01', title: '통신비', category: '고정지출', type: 'expense', amount: 55_000, fixed: true },
  { id: 't08', date: '2026-07-01', title: '헬스장 정기권', category: '고정지출', type: 'expense', amount: 69_000, fixed: true },
  { id: 't09', date: '2026-06-30', title: '마트 장보기', category: '생활비', type: 'expense', amount: 42_300 },
  { id: 't10', date: '2026-06-29', title: '병원 진료', category: '의료', type: 'expense', amount: 15_000 },
  { id: 't11', date: '2026-06-28', title: '영화 관람', category: '문화', type: 'expense', amount: 14_000 },
  { id: 't12', date: '2026-06-27', title: '버스 정기권', category: '교통', type: 'expense', amount: 62_000 },
  { id: 't13', date: '2026-06-26', title: '친구 용돈', category: '용돈', type: 'income', amount: 50_000 },
  { id: 't14', date: '2026-06-25', title: '저녁 - 삼겹살', category: '식비', type: 'expense', amount: 28_000 },
  { id: 't15', date: '2026-06-24', title: '전기요금', category: '고정지출', type: 'expense', amount: 34_000, fixed: true },
]

// 최근 6개월 지출 추이 (차트용 더미)
export const spendingTrend = [
  { month: '2월', 수입: 3_100_000, 지출: 1_650_000 },
  { month: '3월', 수입: 3_200_000, 지출: 1_890_000 },
  { month: '4월', 수입: 3_150_000, 지출: 1_720_000 },
  { month: '5월', 수입: 3_400_000, 지출: 2_010_000 },
  { month: '6월', 수입: 3_250_000, 지출: 1_540_000 },
  { month: '7월', 수입: 3_250_000, 지출: 851_600 },
]
