import { units, items, walks } from './materials.js'
import { award, read, save, dateKey, applyDailyCare, HOP_UNLOCK } from './store.js'
import { shell, home, topics, topic, chooser, study, empty, pond, shop, gameView, unitById } from './views.js'

const app = document.getElementById('app')
const notice = document.getElementById('announce')
const state = read()
const itemById = Object.fromEntries(items.map(item => [item.id, item]))
const activities = { quiz: 'quiz', practice: 'practice', flash: 'notes' }
const screens = new Set(['home','topics','topic','quiz','practice','flash','pond','shop','game'])
let sourceList = []
let route
let category
let session
let trail
let filter = 'all'
let game = newGame()
let gameTimer
let toastTimer

function newGame() {
  return { sequence: [], phase: 'idle', lit: -1, position: -1, cursor: 0 }
}

function persist() {
  try {
    save(state)
  } catch {
    toast('Progress is only saved for this tab. Browser storage is unavailable.')
  }
}

function toast(message) {
  clearTimeout(toastTimer)
  notice.textContent = message
  toastTimer = setTimeout(() => { notice.textContent = '' }, 4200)
}

function shuffle(entries) {
  const result = [...entries]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function begin() {
  const isUnit = Object.hasOwn(unitById,category)
  const chosen = isUnit ? [unitById[category]] :
    category === 'final' ? units.filter(unit => unit.priority !== 'foundation') : units
  const entries = chosen.flatMap(unit => unit[activities[route]].map((item, i) => ({
    unit, item, key: unit.id + ':' + i,
    choices: route === 'quiz' ? shuffle(item.options.map((_, index) => index)) : [],
  })))
  let queue = shuffle(category === 'missed' ? entries.filter(entry => state.missed[entry.key]) : entries)
  if (!isUnit && category !== 'missed') {
    const done = route === 'quiz' ? state.solved : state[route]
    queue = [...queue.filter(entry => !done[entry.key]), ...queue.filter(entry => done[entry.key])]
    queue = queue.slice(0, route === 'quiz' ? 8 : 6)
  }
  session = { category, queue, index: 0, response: null, revealed: false, correct: 0, earned: 0 }
}

function render(focus) {
  let body
  switch (route) {
    case 'topics': body = topics(state,filter); break
    case 'topic': body = topic(state,Object.hasOwn(unitById,category) ? unitById[category] : undefined,sourceList); break
    case 'quiz':
    case 'practice':
    case 'flash':
      body = !session ? chooser(route,state) : session.queue.length
        ? study(route,session,state)
        : empty('No missed questions', 'Questions you miss appear here until you answer them correctly.', 'quiz', 'Choose a quiz')
      break
    case 'pond': body = pond(state,trail); break
    case 'shop': body = shop(state); break
    case 'game': body = gameView(state,game); break
    default: body = home(state)
  }
  app.innerHTML = shell(route, state, body)
  if (focus) app.querySelector(focus)?.focus({ preventScroll: true })
}

function navigate() {
  const [next, param] = location.hash.slice(1).split('/')
  const prev = route
  if (prev === 'game' && next !== 'game') {
    clearTimeout(gameTimer)
    game = newGame()
  }
  if (applyDailyCare(state)) persist()
  route = screens.has(next) ? next : 'home'
  category = param
  session = undefined
  if (activities[route] && (unitById[category] || ['all','final'].includes(category) || route === 'quiz' && category === 'missed')) begin()
  render(prev ? 'main h1[tabindex], main' : undefined)
  window.scrollTo(0,0)
}

function studyAction(action, value) {
  const entry = session?.queue[session.index]
  if (action === 'restart') {
    begin()
    render('[data-question]')
    return
  }
  if (!entry) return
  if (action === 'next' && session.response !== null) {
    session.index++
    session.revealed = false
    session.response = null
    render('[data-question], [data-focus]')
    return
  }
  if (action === 'reveal' && route !== 'quiz') {
    session.revealed = true
    render('[data-focus]')
    return
  }
  if (session.response !== null) return
  const isQuiz = action === 'answer' && route === 'quiz'
  if (!isQuiz && (action !== 'self' || route === 'quiz' || !session.revealed)) return
  session.response = isQuiz ? Number(value) : value
  const correct = isQuiz ? session.response === entry.item.answer : value === 'yes'
  if (isQuiz && !correct) state.missed[entry.key] = true
  if (correct) {
    session.correct++
    if (isQuiz) delete state.missed[entry.key]
    const completed = isQuiz ? state.solved : state[route]
    if (!completed[entry.key]) {
      completed[entry.key] = true
      const coins = { quiz: 8, practice: 12, flash: 4 }[route]
      session.earned += coins
      toast('+' + award(state,coins))
    }
  }
  persist()
  render(isQuiz ? '[data-focus]' : '[data-action="next"]')
}

function careAction(action,value) {
  const item = itemById[value]
  switch (action) {
    case 'buy':
      if (!item || state.coins < item.cost || state.owned[value]) return
      state.coins -= item.cost
      if (item.kind === 'food') state.food[value] = (state.food[value] || 0) + 1
      else state.owned[value] = true
      toast('Bought ' + item.name + '.')
      break
    case 'equip':
      if (!item || !state.owned[value]) return
      if (state.outfit[item.kind] === value) delete state.outfit[item.kind]
      else state.outfit[item.kind] = value
      toast(state.outfit[item.kind] ? 'Equipped ' + item.name + '.' : 'Put away ' + item.name + '.')
      break
    case 'feed':
      if (!item || !state.food[value] || state.fullness >= 100) return
      state.food[value]--
      state.fullness = Math.min(100,state.fullness + (value === 'snack' ? 26 : 44))
      state.mood = Math.min(100,state.mood + 6)
      toast(state.name + ' enjoyed the snack.')
      break
    case 'pet':
      state.mood = Math.min(100,state.mood + 8)
      toast(state.name + ' gave a happy little croak.')
      break
    case 'walk':
      trail = { index: Number(value), step: 0 }
      break
    case 'walk-next':
      if (!trail) return
      if (trail.step < 2) trail.step++
      else {
        const stopped = walks[trail.index]
        const first = !state.stamps[trail.index]
        state.stamps[trail.index] = stopped.stamp
        state.mood = Math.min(100,state.mood + 20)
        state.fullness = Math.max(20,state.fullness - 5)
        trail = undefined
        toast(first ? 'Keepsake found · ' + stopped.stamp : 'Back from the walk.')
      }
      break
  }
  persist()
  const focus = action === 'walk' || action === 'walk-next' && trail
    ? '[data-action="walk-next"]' : '[data-action="' + action + '"][data-value="' + value + '"]'
  render(focus)
  if (action === 'pet' || action === 'feed') reactToCare(action)
}

function reactToCare(action) {
  const scene = app.querySelector('.pet-scene')
  const frog = scene.querySelector('.pond-frame')
  const showHeart = () => {
    if (!frog.isConnected) return
    frog.classList.remove('is-eating')
    frog.classList.add('is-petted')
    setTimeout(() => frog.classList.remove('is-petted'), 1500)
  }

  if (action === 'pet') {
    showHeart()
    return
  }

  const bounds = scene.getBoundingClientRect()
  const navigationHeight = window.matchMedia('(max-width: 700px)').matches
    ? app.querySelector('.sidebar').offsetHeight
    : 0
  if (bounds.top < navigationHeight || bounds.bottom > window.innerHeight) {
    scene.scrollIntoView({ block: 'center', behavior: 'instant' })
  }
  frog.classList.add('is-eating')
  setTimeout(showHeart, 1200)
}

function playSequence() {
  game.phase = 'show'
  game.position = -1
  game.cursor = 0
  let i = 0
  function showPad() {
    game.lit = game.sequence[i]
    render()
    gameTimer = setTimeout(() => {
      game.lit = -1
      i++
      if (i >= game.sequence.length) {
        game.phase = 'play'
        render('[data-action="pad"]')
      } else {
        render()
        gameTimer = setTimeout(showPad,230)
      }
    },530)
  }
  showPad()
}

function gameAction(action,value) {
  if (state.total < HOP_UNLOCK) return
  if (action === 'game-reset') {
    clearTimeout(gameTimer)
    game = newGame()
    render('[data-action="game-start"]')
    return
  }
  if (action === 'game-start' && ['idle','complete','lost'].includes(game.phase)) {
    if (game.phase !== 'lost') game.sequence.push(Math.floor(Math.random() * 6))
    playSequence()
    return
  }
  if (action !== 'pad' || game.phase !== 'play') return
  const cell = Number(value)
  if (cell !== game.sequence[game.cursor]) {
    game.phase = 'lost'
    render('[data-action="game-start"]')
    return
  }
  game.position = cell
  game.cursor++
  if (game.cursor === game.sequence.length) {
    game.phase = 'complete'
    state.best = Math.max(game.sequence.length,state.best)
    state.mood = Math.min(100,state.mood + 5)
    if (game.sequence.length >= 4 && state.gameRewardDay !== dateKey()) {
      state.gameRewardDay = dateKey()
      state.coins += 6
      toast('+6 coins for winning round 4')
    }
    persist()
    render('[data-action="game-start"]')
    return
  }
  render('[data-action="pad"][data-value="' + cell + '"]')
}

app.addEventListener('click',event => {
  const control = event.target.closest('button[data-action]')
  if (!control || control.disabled) return
  const { action,value } = control.dataset
  if (action === 'filter') {
    filter = value
    render('[data-action="filter"][aria-pressed="true"]')
  } else if (action === 'mark') {
    if (state.marked[value]) delete state.marked[value]
    else state.marked[value] = true
    persist()
    render('[data-action="mark"]')
  } else if (route === 'game') gameAction(action,value)
  else if (route === 'pond' || route === 'shop') careAction(action,value)
  else studyAction(action,value)
})

app.addEventListener('submit',event => {
  if (event.target.dataset.action !== 'name') return
  event.preventDefault()
  const name = new FormData(event.target).get('name').trim().slice(0,22)
  if (!name) return
  state.name = name
  persist()
  render('[name="name"]')
  toast('Your frog is now called ' + name + '.')
})

document.querySelector('.skip').addEventListener('click',event => {
  event.preventDefault()
  document.getElementById('main').focus()
})
window.addEventListener('hashchange',navigate)
window.addEventListener('keydown',event => {
  if (route === 'game' && !event.repeat && /^[1-6]$/.test(event.key)) gameAction('pad',Number(event.key) - 1)
})

navigate()
fetch('/materials.json').then(response => response.ok ? response.json() : []).then(files => {
  sourceList = files
  if (route === 'topic') render()
}).catch(() => {})
