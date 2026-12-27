const icons = {
  code: 'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  terminal: 'M3 4h18v16H3zM7 9l3 3-3 3m6 0h4',
  moon: 'M21 14A9.3 9.3 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  quiz: 'M8 5H5v17h14V5h-3M8 3h8v4H8zM9 14l2 2 4-5',
  file: 'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h5',
  flag: 'M5 22V4c5-5 9 5 16 0v11c-7 5-11-5-16 0',
  copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
  list: 'M3 6h1m4 0h13M3 12h1m4 0h13M3 18h1m4 0h13'
}
const $ = selector => document.querySelector(selector)
for (const element of document.querySelectorAll('[data-icon]')) {
  element.insertAdjacentHTML('afterbegin', `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[element.dataset.icon]}"/></svg>`)
}

const tabs = [...document.querySelectorAll('.tabs a')]
const panels = [...document.querySelectorAll('.lesson-panel')]
const outline = $('#outline')
const bookmarks = [...document.querySelectorAll('[data-bookmark]')]
const headings = new Map(bookmarks.map(button => {
  const id = button.dataset.bookmark
  return [id, document.getElementById(id)]
}))

function showFragment() {
  let id
  try {
    id = decodeURIComponent(location.hash.slice(1))
  } catch {
    id = ''
  }
  const heading = headings.get(id) || headings.get('start')
  const panel = heading.closest('.lesson-panel')
  panels.forEach(item => { item.hidden = item !== panel })
  tabs.forEach((tab, index) => {
    if (panels[index] === panel) tab.setAttribute('aria-current', 'location')
    else tab.removeAttribute('aria-current')
  })

  if (location.hash) {
    heading.focus({ preventScroll: true })
    heading.scrollIntoView()
  }
}

showFragment()
window.addEventListener('hashchange', showFragment)
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]')
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  if (link.matches('.course-unit')) outline.setAttribute('aria-expanded', 'false')
  if (link.hasAttribute('data-close-dialog')) dialog.close()
  if (link.hash === location.hash) {
    event.preventDefault()
    showFragment()
  }
})

outline.addEventListener('click', () => {
  outline.setAttribute('aria-expanded', outline.getAttribute('aria-expanded') !== 'true')
})
$('#theme').addEventListener('click', event => {
  event.currentTarget.setAttribute('aria-pressed', document.body.classList.toggle('dark'))
})

const dialog = $('dialog')
let dialogTrigger
function showInfo(trigger, kind, title, template) {
  dialogTrigger = trigger
  $('#kind').textContent = kind
  $('#heading').textContent = title
  $('#description').replaceChildren(template.content.cloneNode(true))
  dialog.showModal()
}

dialog.addEventListener('close', () => {
  // A dialog link sends focus to a lesson heading. Closing alone returns it.
  if (!headings.has(document.activeElement.id)) dialogTrigger.focus()
})
$('#setup').addEventListener('click', event => {
  showInfo(event.currentTarget, 'LOCAL SETUP', 'Run Go on your computer', $('#setup-preview'))
})

const units = new Map([...document.querySelectorAll('[data-unit]')].map(button => [button.dataset.unit, button]))
for (const trigger of document.querySelectorAll('[data-unit], [data-preview]')) {
  trigger.addEventListener('click', () => {
    const unit = units.get(trigger.dataset.unit || trigger.dataset.preview)
    showInfo(trigger, `${unit.dataset.unit} · PLANNED`, unit.dataset.title,
      unit.parentElement.querySelector('template'))
  })
}

for (const control of document.querySelectorAll('[data-line]')) {
  control.addEventListener('click', () => {
    const note = document.getElementById(`line-${control.dataset.line}`)
    for (const button of document.querySelectorAll('[data-line][aria-pressed="true"]')) {
      button.setAttribute('aria-pressed', 'false')
    }
    control.setAttribute('aria-pressed', 'true')
    $('#line-note').replaceChildren(`Line ${control.dataset.line}. `,
      ...[...note.childNodes].map(node => node.cloneNode(true)))
  })
}

for (const button of document.querySelectorAll('[data-copy]')) {
  const source = button.closest('[data-copy-block]').querySelector('[data-copy-text] code')
  const caption = button.lastChild
  let resetTimer
  button.addEventListener('click', async () => {
    const status = $('#copy-status')
    try {
      await navigator.clipboard.writeText(source.textContent)
      caption.textContent = 'Copied!'
      status.textContent = 'Copied to clipboard.'
    } catch {
      window.getSelection().selectAllChildren(source)
      caption.textContent = 'Selected · copy manually'
      status.textContent = 'Clipboard unavailable. The text is selected. Use your copy shortcut.'
    }
    clearTimeout(resetTimer)
    resetTimer = setTimeout(() => {
      caption.textContent = 'Copy'
      status.textContent = ''
    }, 4000)
  })
}

const codeBlocks = new ResizeObserver(entries => {
  for (const { target } of entries) {
    if (target.scrollWidth > target.clientWidth) target.tabIndex = 0
    else target.removeAttribute('tabindex')
  }
})
for (const block of document.querySelectorAll('pre')) codeBlocks.observe(block)

const quiz = $('#quiz')
const questions = [...quiz.querySelectorAll('fieldset')]
const total = questions.length
const storageKey = 'go-lab.v2.1.1'
let storage
let state = {
  read: false,
  practice: false,
  latest: null,
  best: null,
  bookmark: null,
  legacySeen: false
}

function useTemporaryProgress() {
  storage = null
  const notice = $('#storage-note')
  notice.hidden = false
  notice.textContent = 'Progress is temporary in this tab. Browser storage is unavailable.'
}

function validScore(score) {
  return Number.isInteger(score) && score >= 0 && score <= total
}

function validState(saved) {
  return saved && typeof saved.read === 'boolean' && typeof saved.practice === 'boolean' &&
    typeof saved.legacySeen === 'boolean' &&
    (saved.bookmark === null || headings.has(saved.bookmark)) &&
    ((saved.latest === null && saved.best === null) ||
      (validScore(saved.latest) && validScore(saved.best) && saved.latest <= saved.best))
}

function saveProgress() {
  if (!storage) return
  try {
    storage.setItem(storageKey, JSON.stringify(state))
  } catch {
    useTemporaryProgress()
  }
}

try {
  storage = window.localStorage
  const raw = storage.getItem(storageKey)
  if (raw !== null) {
    const saved = JSON.parse(raw)
    if (!validState(saved)) throw new Error('Invalid lesson progress')
    state = saved
  }
  if (!state.legacySeen && storage.getItem('go-lab.lesson1')) {
    $('#legacy-note').hidden = false
    state.legacySeen = true
    saveProgress()
  }
} catch {
  useTemporaryProgress()
}
$('#dismiss-legacy').addEventListener('click', () => {
  $('#legacy-note').hidden = true
  outline.getClientRects().length ? outline.focus() : $('.course-unit').focus()
})

function renderProgress() {
  $('#reading-progress').textContent = state.read ? 'Read' : 'Unread'
  $('#mark-read').setAttribute('aria-pressed', state.read)
  $('#mark-read').textContent = state.read ? 'Marked as read' : 'Mark as read'
  $('#practice-progress').textContent = state.practice ? 'Confirmed' : 'Unconfirmed'
  $('#practice-confirm').checked = state.practice
  const assessment = state.latest === null ? 'Unattempted' :
    `Latest ${state.latest}/${total} · Best ${state.best}/${total}`
  $('#assessment-progress').textContent = assessment
  $('#quiz-progress').textContent = assessment
  for (const button of bookmarks) {
    const selected = button.dataset.bookmark === state.bookmark
    const label = selected ? 'Remove bookmark' : 'Bookmark this section'
    button.setAttribute('aria-pressed', selected)
    button.textContent = label
    button.setAttribute('aria-label', `${label}, ${headings.get(button.dataset.bookmark).textContent}`)
  }
  const resume = $('#resume')
  resume.hidden = state.bookmark === null
  if (state.bookmark === null) {
    resume.removeAttribute('href')
    resume.textContent = ''
  } else {
    resume.href = `#${state.bookmark}`
    resume.textContent = `Resume at ${headings.get(state.bookmark).textContent}`
  }
}

function updateProgress(changes) {
  Object.assign(state, changes)
  renderProgress()
  saveProgress()
}

renderProgress()
$('#mark-read').addEventListener('click', () => updateProgress({ read: !state.read }))
$('#practice-confirm').addEventListener('change', event => {
  updateProgress({ practice: event.target.checked })
})
for (const button of bookmarks) {
  button.addEventListener('click', () => {
    const id = button.dataset.bookmark
    const bookmark = state.bookmark === id ? null : id
    updateProgress({ bookmark })
    $('#bookmark-status').textContent = bookmark ?
      `Bookmarked ${headings.get(id).textContent}.` : 'Bookmark removed.'
  })
}

const score = $('#score')
const recap = $('#quiz-recap')
let graded = false

function clearFeedback(question) {
  const feedback = question.querySelector('.feedback')
  feedback.hidden = true
  feedback.textContent = ''
  question.querySelector('.revisit').hidden = true
  question.removeAttribute('data-result')
}

quiz.addEventListener('change', event => {
  clearFeedback(event.target.closest('fieldset'))
  if (graded) {
    score.textContent = 'Answers changed. Check answers again to grade this attempt.'
    recap.hidden = true
  } else {
    score.textContent = ''
  }
})

quiz.addEventListener('submit', event => {
  event.preventDefault()
  const answers = questions.map(question => question.querySelector('input:checked'))
  const missing = answers.indexOf(null)
  if (missing !== -1) {
    score.textContent = `Choose an answer for question ${missing + 1} and complete all ${total} questions.`
    questions[missing].querySelector('input').focus()
    return
  }

  let correctCount = 0
  for (const [index, question] of questions.entries()) {
    const choice = answers[index].value
    const correct = choice === question.dataset.answer
    if (correct) correctCount++
    question.dataset.result = correct ? 'correct' : 'incorrect'
    const feedback = question.querySelector('.feedback')
    const explanation = question.querySelector(`[data-feedback="${choice}"]`)
    feedback.replaceChildren(correct ? 'Correct. ' : 'Incorrect. ', explanation.content.cloneNode(true))
    feedback.hidden = false
    question.querySelector('.revisit').hidden = correct
  }
  graded = true
  updateProgress({ latest: correctCount, best: Math.max(correctCount, state.best ?? 0) })
  score.textContent = `You answered ${correctCount} of ${total} correctly.`
  recap.hidden = correctCount !== total
  score.focus()
})

$('#retry').addEventListener('click', () => {
  quiz.reset()
  questions.forEach(clearFeedback)
  graded = false
  score.textContent = ''
  recap.hidden = true
  questions[0].querySelector('input').focus()
})
