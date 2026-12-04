export const DAILY_GOAL = 40
export const HOP_UNLOCK = 30
const key = 'frog-pond-ecen3593-v1'

function defaults() {
  return {
    coins: 0, total: 0, daily: {}, goalDays: {}, solved: {}, missed: {}, practice: {},
    flash: {}, marked: {}, name: 'Sprout', food: { snack: 1, cricket: 0 }, owned: {},
    outfit: {}, fullness: 78, mood: 72, stamps: {}, careDay: '', best: 0, gameRewardDay: '',
  }
}

export function read() {
  try {
    return { ...defaults(), ...JSON.parse(localStorage.getItem(key)) }
  } catch {
    return defaults()
  }
}

export function save(state) {
  localStorage.setItem(key, JSON.stringify(state))
}

export function dateKey(date = new Date()) {
  const values = [date.getFullYear(), date.getMonth() + 1, date.getDate()]
  return values.map(value => String(value).padStart(2, '0')).join('-')
}

export function streak(state, now = new Date()) {
  const day = new Date(now)
  if (!state.daily[dateKey(day)]) day.setDate(day.getDate() - 1)
  let count = 0
  while (state.daily[dateKey(day)]) {
    count++
    day.setDate(day.getDate() - 1)
  }
  return count
}

export function award(state, value, now = new Date()) {
  const date = dateKey(now)
  state.total += value
  state.coins += value
  state.daily[date] = (state.daily[date] || 0) + value
  if (state.daily[date] >= DAILY_GOAL && !state.goalDays[date]) {
    state.goalDays[date] = true
    state.coins += 15
    return value + ' study coins · +15 daily goal bonus'
  }
  return value + ' study coins'
}

export function applyDailyCare(state, date = dateKey()) {
  if (state.careDay === date) return false
  if (state.careDay) {
    state.fullness = Math.max(20, state.fullness - 12)
    state.mood = Math.max(25, state.mood - 8)
  }
  state.careDay = date
  return true
}
