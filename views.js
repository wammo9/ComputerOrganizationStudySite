import { units, priority, lectureLabel, lectureNumbers, items, walks } from './materials.js'
import { DAILY_GOAL, HOP_UNLOCK, dateKey, streak } from './store.js'
import { icon } from './icons.js'

export const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char])

export const unitById = Object.fromEntries(units.map(unit => [unit.id, unit]))
export const unitOrder = ['cache', 'cache-policy', 'virtual-memory', 'ilp', 'advanced', 'memory-hardware', 'io', 'power', 'pipeline', 'hazards', 'riscv', 'datapath', 'logic', 'isa']
const ordered = unitOrder.map(id => unitById[id])

const navs = [
  ['Study', [['home','Study Room','home'], ['topics','Topic Library','book'], ['quiz','Quizzes','quiz'], ['practice','Practice Problems','practice'], ['flash','Flashcards','flash']]],
  ['Play', [['pond','My Frog','heart'], ['shop','Pond Shop','shop'], ['game','Leapfrog','game']]],
]
const shortNames = { home: 'Home', topics: 'Topics', quiz: 'Quiz', practice: 'Problems', flash: 'Cards', pond: 'My Frog', shop: 'Shop', game: 'Leapfrog' }
const names = Object.fromEntries(navs.flatMap(([, links]) => links.map(([id, label]) => [id, label])))

export function shell(route, state, body) {
  const active = route === 'topic' ? 'topics' : route
  const days = streak(state)
  return `<div class="app"><aside class="sidebar">
    <a class="brand" href="#home"><span class="brand-mark" aria-hidden="true">${icon('frog')}</span><span><strong>Frog Pond</strong><small>ECEN 3593</small></span></a>
    <div class="navs">${navs.map(([heading, links]) => `<div><span class="nav-label">${heading}</span><nav class="nav" aria-label="${heading}">
      ${links.map(([id, label, glyph]) => `<a href="#${id}" ${id === active ? 'aria-current="page"' : ''}>${icon(glyph)} <span class="nav-full">${label}</span><span class="nav-short" aria-hidden="true">${shortNames[id]}</span></a>`).join('')}
    </nav></div>`).join('')}</div>
    <a class="sidebar-pet" href="#pond"><span class="avatar" aria-hidden="true">${icon('frog')}</span><span><strong>${esc(state.name)}</strong><small>${state.mood >= 65 ? 'Happy at the pond' : 'Ready for a walk'}</small></span></a></aside>
    <div class="workspace"><header class="topbar">
      <div class="crumb"><span>ECEN 3593</span>${icon('chevron')}<strong>${names[active] ?? names.home}</strong></div>
      <div class="stats"><a class="stat coins" href="#shop" aria-label="${state.coins} lily coins, visit the shop">${icon('coin')} ${state.coins} coins</a>
      <span class="stat streak">${icon('fire')} ${days}-day streak</span></div>
    </header><main class="content" id="main" tabindex="-1">${body}</main></div></div>`
}

function section(title, subtitle, extra = '') {
  return `<div class="section-head"><div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div>${extra}</div>`
}

export function heading(title, subtitle = '') {
  return `<header class="page-heading"><h1 tabindex="-1">${esc(title)}</h1>${subtitle ? `<p>${esc(subtitle)}</p>` : ''}</header>`
}

export function back(label, href) {
  return `<a class="back" href="#${href}">${icon('back')} ${label}</a>`
}

function badge(unit) {
  return `<span class="badge ${unit.priority}">${priority[unit.priority]}</span>`
}

export function button(label, action, value = '', tone = '', disabled = false) {
  return `<button class="button ${tone}" type="button" data-action="${action}" data-value="${value}" ${disabled ? 'disabled' : ''}>${label}</button>`
}

function meter(value, max, label) {
  return `<div class="meter" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${Math.min(value,max)}"><span style="width:${Math.min(value / max * 100, 100)}%"></span></div>`
}

const activities = [
  ['quiz','quiz','', 'Quick Quiz', '+8 per answer', 'Test a topic or mix final priorities.'],
  ['practice','practice','green', 'Practice Problems', '+12 per problem', 'Work through exam-style problems.'],
  ['flash','flash','peach', 'Flashcards', '+4 per card', 'Recall a concept before you flip.'],
]

function activityCards() {
  return `<div class="action-grid">${activities.map(([url,glyph,color,title,reward,description]) => `<a class="action-card card" href="#${url}">
    <div class="action-top"><span class="icon-box ${color}">${icon(glyph)}</span><span class="reward">${reward}</span></div><h3>${title}</h3><p>${description}</p></a>`).join('')}</div>`
}

export function home(state) {
  const amount = state.daily[dateKey()] ?? 0
  const priorities = ['cache','cache-policy','virtual-memory','ilp']
  const completed = Object.keys(state.solved).length + Object.keys(state.practice).length + Object.keys(state.flash).length
  return `
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-art" aria-hidden="true">${pondArtwork()}</div>
      <div class="hero-copy">
      <div class="eyebrow">${icon('date')} Final exam · December 7</div>
      <h1 id="hero-title" tabindex="-1">Study for your<br><span>Computer Org final.</span></h1>
      <p>Earn lily coins as you study, then spend them on your little frog.</p>
      <div class="hero-actions"><a class="button lime" href="#quiz/final">${icon('quiz')} Start a quick quiz</a><a class="button outline" href="#topics">${icon('book')} Browse topics</a></div>
    </div></section>
    <div class="dashboard-grid">
      <div>${section('Choose a study activity', 'Turn practice into lily coins.')}
        ${activityCards()}
        ${section('Final exam priorities', 'Post-midterm material and earlier cache topics.', '<a class="text-link" href="#topics">View all topics</a>')}
        <div class="topic-list">${priorities.map((id, index) => {
          const u = unitById[id]
          return `<a class="topic-row card" href="#topic/${id}"><span class="icon-box ${index === 0 ? 'green' : ''}">${icon(index < 2 ? 'cache' : 'chip')}</span>
            <span class="topic-text"><h3>${esc(u.title)}</h3><p>Lectures ${lectureLabel(u.lectures)}${state.marked[u.id] ? ' · Reviewed' : ''}</p></span>${badge(u)}${icon('chevron')}</a>`
        }).join('')}</div></div>
      <aside>
        <section class="goal"><div class="goal-head"><h2>Daily study goal</h2>${icon('flag')}</div>
         <p>${amount >= DAILY_GOAL ? 'Goal met! Your bonus is in the shop balance.' : 'Earn 40 study coins to get a 15-coin bonus.'}</p>
         ${meter(amount, DAILY_GOAL, 'Daily study goal')}<div class="goal-foot"><span>${amount} / ${DAILY_GOAL} coins</span><span>${amount >= DAILY_GOAL ? 'Complete' : 'Today'}</span></div></section>
        <section class="goal"><div class="goal-head"><h2>Your progress</h2>${icon('spark')}</div>
         <p>${completed} activities earned coins · ${Object.keys(state.marked).length} / ${units.length} topics reviewed</p>
         <p><a class="text-link" href="#quiz/missed">Review missed questions</a></p></section>
        <section class="goal exam-card"><div class="goal-head"><h2>Exam details</h2>${icon('date')}</div>
         <p>Monday, Dec 7 · 4:30–7:00 p.m.<br>BACA 157<br>One cheat sheet · No calculator</p></section>
      </aside>
    </div>`
}

export function topics(state, filter) {
  const visible = ordered.filter(unit => filter === 'all' || unit.priority === filter)
  const filters = { all: 'All topics', ...priority }
  return heading('Topic Library', 'The final is cumulative, with more weight on post-midterm material. Early cache topics are study priorities inferred from the lecture sequence.') +
    `<div class="filter" aria-label="Filter topics">${Object.entries(filters).map(([id,label]) => `<button type="button" data-action="filter" data-value="${id}" aria-pressed="${id === filter}">${label}</button>`).join('')}</div>
    <div class="unit-grid">${visible.map(unit => `<a class="unit-card card" href="#topic/${unit.id}">${badge(unit)}<h2>${esc(unit.title)}</h2><p>${esc(unit.summary)}</p>
    <small>Lectures ${lectureLabel(unit.lectures)}${state.marked[unit.id] ? ' · Reviewed' : ''}</small></a>`).join('')}</div>`
}

export function topic(state, unit, sourceList) {
  if (!unit) return empty('Topic unavailable', 'Choose a topic from the library.', 'topics')
  const nums = lectureNumbers(unit.lectures)
  const sources = sourceList.filter(source => nums.includes(source.lecture) || source.related === unit.id)
  return back('Topic Library', 'topics') + heading(unit.title, unit.summary) +
    `<div class="study-actions">${badge(unit)}<a class="button" href="#quiz/${unit.id}">Take quiz</a>
      <a class="button light" href="#practice/${unit.id}">Practice problems</a>
      <a class="button outline" href="#flash/${unit.id}">Flashcards</a></div>
    <div class="topic-details"><section class="notes card"><h2>Study notes</h2>
    ${unit.notes.map(note => `<article><h3>${esc(note.title)}</h3><p>${esc(note.body)}</p></article>`).join('')}
    <div class="controls">${button(state.marked[unit.id] ? 'Mark as unread' : 'Mark as reviewed','mark',unit.id,'light')}</div></section>
    <aside class="sources card"><h2>Lecture PDFs</h2>${sources.length ? `<ul>${sources.map(source => `<li><a href="/slides/${encodeURIComponent(source.file)}" target="_blank" rel="noopener">${esc(source.label)}</a></li>`).join('')}</ul>` : '<p>Original slides are unavailable. Set SLIDES_DIR to the folder containing them.</p>'}</aside></div>`
}

export function chooser(route, state) {
  const [title, description, action] = {
    quiz: ['Quizzes','Earn 8 coins the first time you get each question right. Every question includes an explanation.','Start quiz'],
    practice: ['Practice Problems','Try each problem before revealing the worked solution. Earn 12 coins the first time you solve it.','Start practice'],
    flash: ['Flashcards','Say or write your answer before flipping the card. Earn 4 coins the first time you recall it.','Start flashcards'],
  }[route]
  return heading(title,description) + `<div class="study-actions">
    <a class="button" href="#${route}/final">${action} · final priorities</a>
    <a class="button light" href="#${route}/all">Mix all topics</a>
    ${route === 'quiz' ? `<a class="button outline" href="#quiz/missed">Missed questions (${Object.keys(state.missed).length})</a>` : ''}
    </div><div class="unit-grid">${ordered.map(unit => `<a class="unit-card card" href="#${route}/${unit.id}">${badge(unit)}<h2>${esc(unit.title)}</h2>
    <p>${route === 'quiz' ? unit.quiz.length + ' questions' : route === 'practice' ? unit.practice.length + ' worked problems' : unit.notes.length + ' cards'}</p></a>`).join('')}</div>`
}

export function empty(title, copy, target, label = 'Go back') {
  return heading(title) + `<section class="card empty"><p>${copy}</p><div class="controls"><a class="button light" href="#${target}">${label}</a></div></section>`
}

export function study(route, session, state) {
  const label = { quiz: 'Quizzes', practice: 'Practice Problems', flash: 'Flashcards' }[route]
  const title = unitById[session.category]?.title ?? { final: 'Final priorities', all: 'All topics', missed: 'Missed questions' }[session.category]
  const top = back(label, route) + heading(title)
  if (session.index >= session.queue.length) {
    return top + `<section class="card question"><h2 tabindex="-1" data-focus>Session complete</h2>
      <p>${session.correct} / ${session.queue.length} ${route === 'flash' ? 'recalled' : 'solved'} · ${session.earned} study coins earned</p>
      <div class="controls">${button('Study this set again','restart','', 'light')}<a class="button outline" href="#pond">Visit your frog</a></div></section>`
  }
  const entry = session.queue[session.index]
  const item = entry.item
  const isQuiz = route === 'quiz'
  const isPractice = route === 'practice'
  const wasScored = session.response !== null
  const seen = isQuiz ? state.solved[entry.key] : (isPractice ? state.practice : state.flash)[entry.key]
  const left = isQuiz ? 'Question' : isPractice ? 'Problem' : 'Card'
  const options = isQuiz ? `<div class="options">${entry.choices.map((index, position) => {
    const correct = wasScored && index === item.answer
    const incorrect = wasScored && index === session.response && !correct
    return `<button type="button" class="option ${correct ? 'correct' : ''} ${incorrect ? 'incorrect' : ''}" data-action="answer" data-value="${index}" ${wasScored ? 'disabled' : ''}>
      <span>${String.fromCharCode(65 + position)}</span> ${esc(item.options[index])}${correct ? icon('check') : ''}${incorrect ? icon('close') : ''}</button>`
  }).join('')}</div>` : ''
  const solution = isQuiz && wasScored
    ? `<div class="explanation" tabindex="-1" data-focus><strong>${session.response === item.answer ? 'Correct' : 'Review this one'}</strong><p>${esc(item.explanation)}</p></div>`
    : !isQuiz && session.revealed
      ? `<div class="explanation" tabindex="-1" data-focus><strong>${isPractice ? 'Worked answer' : 'Answer'}</strong><p>${esc(isPractice ? item.answer : item.body)}</p>
        ${isPractice ? `<ol>${item.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>` : ''}</div>`
      : ''
  return top + `<section class="card question"><div class="progress-info"><span>${left} ${session.index + 1} of ${session.queue.length}</span><span>${seen ? 'Previously completed' : esc(entry.unit.title)}</span></div>
     ${meter(session.index, session.queue.length, 'Session progress')}
     <h2 tabindex="-1" data-question>${esc(isQuiz || isPractice ? item.prompt : item.title)}</h2>${options}${solution}
     <div class="controls">
     ${!isQuiz && !session.revealed ? button(isPractice ? 'Reveal worked solution' : 'Flip card','reveal') : ''}
     ${!isQuiz && session.revealed && !wasScored ? button(isPractice ? 'I got it right' : 'I remembered','self','yes') + button('Keep practicing','self','no','outline') : ''}
     ${wasScored ? button(session.index + 1 === session.queue.length ? 'See results' : 'Continue','next') : ''}
     </div></section>`
}

function trailClass(walk) {
  return walk ? ['lilybank','firefly','grove'][walk.index] : ''
}

function pondArtwork(clothes = null, label = '') {
  const hat = clothes?.find(item => item.kind === 'hat')
  const neck = clothes?.find(item => item.kind === 'neck')
  return `<div class="pond-frame"${label ? ` role="img" aria-label="${esc(label)}"` : ''}>
    <img class="pond-layer" src="/assets/pond-background.jpg" width="1536" height="1024" alt="">
    <div class="pond-character">
      ${hat ? `<span class="pet-outfit pet-hat ${hat.id}" aria-hidden="true">${icon(hat.icon)}</span>` : ''}
      <img class="pond-layer frog-body" src="/assets/twilight-pond.jpg?v=2" width="1536" height="1024" alt="">
      ${clothes ? `<img class="pond-layer frog-eyes" src="/assets/pond-eyes-closed.jpg" width="1536" height="1024" alt="">
        <img class="pond-layer frog-chew" src="/assets/pond-chew-closed.jpg" width="1536" height="1024" alt="">
        <img class="pond-layer frog-chew frog-chew-open" src="/assets/pond-chew-open.jpg" width="1536" height="1024" alt="">` : ''}
      ${neck ? `<span class="pet-outfit ${neck.id}" aria-hidden="true">${icon(neck.icon)}</span>` : ''}
    </div>
    ${clothes ? `<span class="pet-heart" aria-hidden="true">${icon('heart')}</span>` : ''}
  </div>`
}

export function pond(state, walk) {
  const clothes = Object.values(state.outfit).map(id => items.find(item => item.id === id)).filter(Boolean)
  const caption = state.name + ' on a lily pad at twilight' +
    (clothes.length ? ', wearing ' + clothes.map(item => item.name).join(' and ') : '')
  return heading('My Frog', 'Feed your frog, try on an outfit, or take a walk between study sessions.') +
    `<div class="pet-grid"><div><div class="pet-scene ${trailClass(walk)}">
      ${pondArtwork(clothes, caption)}
      <span class="pet-caption">${icon('frog')} ${esc(state.name)}</span>
      <div class="pet-action">${button(`${icon('heart')} Give a pet`,'pet','', 'light')}</div></div>
    <section class="card pet-panel stacked"><h2>Take a walk</h2>
      ${walk ? `<div class="walk-stop">${icon(walks[walk.index].icon)}<div><strong>${walks[walk.index].name}</strong><p>${walks[walk.index].steps[walk.step]}</p></div></div>
      <div class="controls">${button(walk.step === 2 ? 'Finish walk' : 'Keep walking','walk-next')}</div>`
      : `<div class="controls">${walks.map((trail, index) => button(icon(trail.icon) + ' ' + trail.name,'walk',index,'light')).join('')}</div>`}
      <p><strong>Walk keepsakes</strong> · ${Object.keys(state.stamps).length} / ${walks.length}</p>
      ${Object.values(state.stamps).map(stamp => `<span class="badge carryover">${esc(stamp)}</span>`).join(' ')}</section></div>
    <aside class="card pet-panel"><h2>Frog care</h2>
      <form data-action="name"><label class="field">Your frog’s name <input name="name" maxlength="22" required value="${esc(state.name)}"></label>
      <button type="submit" class="button outline">Save name</button></form>
      <div class="pet-need"><div class="goal-foot"><span>Fullness</span><span>${state.fullness}%</span></div>${meter(state.fullness,100,'Fullness')}</div>
      <div class="pet-need"><div class="goal-foot"><span>Happiness</span><span>${state.mood}%</span></div>${meter(state.mood,100,'Happiness')}</div>
      <div class="section-head"><h2>Snacks</h2><a class="text-link" href="#shop">Shop</a></div>
      <div class="controls">${items.filter(item => item.kind === 'food').map(item => button(`${icon(item.icon)} ${item.name} (${state.food[item.id] || 0})`,'feed',item.id,'outline',!state.food[item.id] || state.fullness >= 100)).join('')}</div>
      <div class="section-head"><h2>Wardrobe</h2></div>
      ${items.some(item => state.owned[item.id]) ? `<div class="controls">${items.filter(item => state.owned[item.id]).map(item => button(`${icon(item.icon)} ${item.name}${state.outfit[item.kind] === item.id ? icon('check') : ''}`,'equip',item.id,'light')).join('')}</div><p>Choose an equipped item again to take it off.</p>` : '<p>Buy an outfit at the Pond Shop to add it to your wardrobe.</p>'}
    </aside></div>`
}

export function shop(state) {
  return heading('Pond Shop', `You have ${state.coins} lily coins. Earn more by studying, then pick out a treat or an outfit for ${state.name}.`) +
    `<div class="shop-grid">${items.map(item => {
      const purchased = state.owned[item.id]
      const worn = state.outfit[item.kind] === item.id
      return `<article class="card shop-card"><div class="shop-art" aria-hidden="true">${icon(item.icon)}</div><h2>${item.name}</h2><p>${item.description}</p>
      ${purchased ? button(worn ? 'Take off' : 'Equip','equip',item.id,'light') : button(`${icon('coin')} Buy · ${item.cost} coins`,'buy',item.id,'',state.coins < item.cost)}
      ${item.kind === 'food' ? `<small>${state.food[item.id] || 0} in your snack bag</small>` : ''}</article>`
    }).join('')}</div>`
}

export function gameView(state, game) {
  const top = heading('Leapfrog', 'Watch the lily pads light up, then help your frog repeat the sequence.')
  if (state.total < HOP_UNLOCK) {
    return top + `<section class="card game-card"><h2>Unlock at ${HOP_UNLOCK} study coins</h2><p>You’ve earned ${state.total} so far. Coins spent in the shop still count toward the unlock.</p>
      ${meter(state.total,HOP_UNLOCK,'Leapfrog unlock')}<div class="controls"><a class="button" href="#quiz/final">Earn study coins</a></div></section>`
  }
  const prompts = { idle: 'Start a round when you’re ready.', show: 'Watch the highlighted pads.', play: 'Your turn. Tap the pads or press keys 1–6.', complete: 'Sequence complete! Ready for a longer one?', lost: 'That was a different pad. Try the same sequence again.' }
  return top + `<section class="card game-card"><h2>Round ${game.sequence.length || 1}</h2><p aria-live="polite">${prompts[game.phase]}</p>
      <div class="hop-field" aria-label="Lily pads">${Array.from({length:6}, (_,i) => {
        const lit = game.lit === i
        const hasFrog = lit || game.position === i
        return `<button type="button" class="pad ${lit ? 'lit' : ''}" data-action="pad" data-value="${i}" aria-label="Lily pad ${i + 1}${lit ? ', lit' : ''}" ${game.phase !== 'play' ? 'disabled' : ''}><span class="${hasFrog ? 'pad-frog' : ''}" aria-hidden="true">${icon(hasFrog ? 'frog' : 'lily')}</span><small>${i+1}</small></button>`
      }).join('')}</div>
      <div class="controls">${['idle','complete','lost'].includes(game.phase) ? button({idle:'Start Leapfrog',complete:'Next round',lost:'Replay sequence'}[game.phase],'game-start') : ''}
      ${game.phase !== 'idle' ? button('Reset game','game-reset','', 'outline') : ''}</div>
      <p>Best completed round · ${state.best}. Reach round 4 for a daily 6-coin bonus.</p></section>`
}
