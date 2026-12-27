const $ = s => document.querySelector(s)
function menu(open){
 $('#menu').setAttribute('aria-expanded',open)
 $('#nav').classList.toggle('open',open)
 $('#menu').textContent=open?'×':'☰'
}
document.addEventListener('click',e=>menu(e.target===$('#menu')&&!$('#nav').classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})


document.querySelectorAll('[data-story]').forEach(button=>{
  button.onclick=()=>{
    const story=document.getElementById(button.dataset.story)
    story.showModal()
    story.scrollTop=0
  }
})
// Close the story before moving to a practice on the page behind it.
document.querySelectorAll('dialog a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => link.closest('dialog').close())
})
function restoreSection(){
  if (location.hash === '#archive') location.replace('#library')
  if (location.hash === '#schedule') location.replace('membership.html#weeks')
  if(/^#(program|weeks|host|price|faq|together|mentoring)$/.test(location.hash))
    location.replace('membership.html'+location.hash)
}
window.addEventListener('hashchange',restoreSection)
restoreSection()

const stages = document.querySelector('.stages')
const choices = stages.querySelectorAll('button')
function showExample(selected) {
  const stage = selected.getAttribute('aria-controls')
  const plan = {test:'release', launch:'growth'}[stage]
  const joinLink = $('#join-path')
  joinLink.href = plan ? 'membership.html?plan=' + plan + '#start' : 'membership.html'
  $('#club-membership').href = joinLink.getAttribute('href')
  joinLink.textContent = plan ? (plan === 'release' ? '출시 준비 한 달 보기 →' : '운영·성장 한 달 보기 →') : '멤버십 살펴보기 →'
  choices.forEach(button => {
    const active = button === selected
    button.setAttribute('aria-pressed', String(active))
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active
  })
}
choices.forEach(button => button.addEventListener('click', () => showExample(button)))
showExample(choices[0])
stages.hidden = false

function revealHostApps() {
  if (location.hash === '#apps') document.getElementById('club-host').open = true
}
window.addEventListener('hashchange', revealHostApps)
revealHostApps()

const practiceScreen = $('.practice-screen')
const target = $('.practice-hit')
const steps = [...document.querySelectorAll('.steps button')]
const lessons = [
  {
    prompt: $('#lesson').textContent,
    image: 'assets/sumora-home.png',
    alt: $('#practice-image').alt,
    action: '지출 추가',
    hint: '오른쪽 아래 파란색 +를 눌러보세요.'
  },
  {
    prompt: '24,000원을 적어뒀어요. 저장해 볼까요?',
    image: 'assets/sumora-quick.png',
    alt: '지출 금액 24,000원이 입력된 화면이에요.',
    action: '저장',
    hint: '오른쪽 위에 있는 ‘저장’을 눌러보세요.'
  },
  {
    prompt: '저장 버튼을 찾을 때 어디부터 봤나요?',
    image: 'assets/sumora-quick.png',
    alt: '오른쪽 위에 저장 버튼이 있어요.',
    action: '저장 버튼 위치',
    hint: '이번엔 동료에게 내 앱을 건네보세요. 어디를 먼저 누르나요?'
  }
]
let step = 0
function showStep(index) {
  step = index
  const lesson = lessons[index]
  const finished = index === lessons.length - 1
  steps.forEach((button, i) => button.setAttribute('aria-pressed', i === index))
  practiceScreen.dataset.step = index
  practiceScreen.classList.toggle('is-hinted', finished)
  $('#lesson').textContent = lesson.prompt
  $('#practice-image').src = $('#practice-full').href = lesson.image
  $('#practice-image').alt = lesson.alt
  target.setAttribute('aria-label', lesson.action)
  target.disabled = finished
  $('#lab-hint').hidden = finished
  $('#lab-next').textContent = finished ? '다시 해보기 ↺' : '다음 단계 →'
  $('#tap-hint').textContent = finished ? lesson.hint : ''
  // The next target is near the top after tapping + at the bottom of the phone.
  const prompt = $('#lesson')
  prompt.focus({preventScroll:true})
  if (prompt.getBoundingClientRect().top < 76 || target.getBoundingClientRect().bottom > window.innerHeight)
    prompt.scrollIntoView?.({block:'start', behavior:'instant'})
}
function revealHint() {
  if (target.disabled) return
  practiceScreen.classList.add('is-hinted')
  $('#tap-hint').textContent = lessons[step].hint
  const rect = target.getBoundingClientRect()
  if (rect.top < 76 || rect.bottom > window.innerHeight)
    target.scrollIntoView?.({block:'center', behavior:'instant'})
}
steps.forEach((button, i) => button.onclick = () => showStep(i))
target.onclick = () => showStep(step + 1)
$('#lab-hint').onclick = revealHint
$('#practice-image').onclick = revealHint
$('#lab-next').onclick = () => showStep((step + 1) % lessons.length)

const pages = [
 ['slide-08','습관 관리와 가계부 앱에서 첫 기능을 고르는 실습 예시','12.05 · 앱빌딩클럽 1기 실습 자료'],
 ['slide-18','할 일을 추가하고 앱을 다시 열 때까지 확인하는 테스트표','12.05 · 앱빌딩클럽 1기 실습 자료'],
 ['discussion-5','첫 사용자와 만난 경로, 다음 7일 동안 해볼 실험을 묻는 질문 3개','12월 모임 준비 자료 · 첫 사용자'],
 ['discussion-6','결제 이유와 가격, 광고에 관한 질문 3개','12월 모임 준비 자료 · 수익화'],
 ['goal','출시, 수익, 유료 전환 중 한 가지 목표 적기','12.12 · 1인 앱 개발자 모임 발표 자료']
]
const tabs = [...document.querySelectorAll('.albumtabs button')]
document.querySelectorAll('[data-material]').forEach(link => {
  const index = pages.findIndex(([name]) => name === link.dataset.material)
  link.addEventListener('click', () => tabs[index]?.click())
})
tabs.forEach((tab,i)=>tab.onclick=()=>{
  const [name,alt,date] = pages[i]
  tabs.forEach((item,j)=>item.setAttribute('aria-pressed',i===j))
  $('#slide').alt=alt
  $('#slide').src=$('#original').href=$('#enlarge').href='assets/'+name+'.png'
  $('.album figcaption span').textContent=date
})

const fields = [...document.querySelectorAll('.note-grid textarea')]
const labels = [...document.querySelectorAll('.note-grid label span')]
const modes = [...document.querySelectorAll('.note-types button')]
const guide = $('#note-guide')
const weekly = $('#weekly')
const forms = [
  {
    heading:'동료 테스트', labels:labels.map(label => label.textContent),
    prompts:fields.map(field => field.placeholder), guide:guide.textContent
  },
  {
    heading:'출시 후 대화',
    labels:['01　처음 쓴 계기', '02　일주일 뒤에 들은 말', '03　다음 7일에 해볼 일'],
    prompts:['점심값을 기록하려고 깔았다.', '“어제 쓴 금액이 궁금해서 다시 열었어요.”', '어제 쓴 금액을 첫 화면에 보여주고 반응 듣기'],
    guide:'들은 말을 적고 다음에 해볼 일을 하나 정해요.'
  }
]
const drafts = forms.map(() => fields.map(() => ''))
let mode = 0
let includeChecklist = false
function prepareNote(index, fromWeekly = false) {
  drafts[mode] = fields.map(field => field.value)
  mode = index
  includeChecklist = index === 0 && fromWeekly
  const form = forms[mode]
  const {task, observation, question} = weekly.dataset
  const prompts = includeChecklist ? [task, observation, question] : form.prompts
  modes.forEach((button,i) => button.setAttribute('aria-pressed', i === mode))
  $('.pair-guide').hidden = mode !== 0
  $('.visit-intro').hidden = mode === 0
  fields.forEach((field, i) => {
    labels[i].textContent = form.labels[i]
    field.placeholder = prompts[i]
    field.value = drafts[mode][i]
  })
  guide.textContent = includeChecklist ? '위에서 체크한 내용도 같이 저장돼요.' : form.guide
  showExample(choices[mode + 1])
}
function readNoteHash() {
  if (location.hash === '#return-visit') prepareNote(1)
  if (location.hash === '#notes' && mode === 1) prepareNote(0)
}
modes.forEach((button, i) => button.addEventListener('click', () => {
  if (mode !== i) prepareNote(i, i === 0 && !!weekly.querySelector('input:checked'))
  if (/^https?:$/.test(location.protocol))
    history.replaceState(history.state, '', i === 1 ? '#return-visit' : '#notes')
}))
$('#weekly-record').addEventListener('click', () => prepareNote(0, true))
$('.record-link').addEventListener('click', () => prepareNote(0))
document.querySelectorAll('[data-visit]').forEach(link =>
  link.addEventListener('click', () => prepareNote(1)))
window.addEventListener('hashchange', readNoteHash)
readNoteHash()

$('#save-note').onclick = () => {
 const notes = fields.map((field,i) => labels[i].textContent + '\n' + (field.value.trim() || '______________________'))
 if (includeChecklist) {
   const checks = [...weekly.querySelectorAll('input')].map(input =>
     (input.checked ? '☑ ' : '☐ ') + input.labels[0].textContent.trim())
   notes.unshift(weekly.querySelector('legend strong').textContent.trim() + '\n' + checks.join('\n'))
 }
 const name = forms[mode].heading
 const file = new Blob(['\uFEFF앱빌딩클럽 · ' + name + ' 기록지\n\n' + notes.join('\n\n')], {type:'text/plain;charset=utf-8'})
 const link = document.createElement('a')
 link.download = '앱빌딩클럽-' + name.replaceAll(' ', '') + '.txt'
 link.href = URL.createObjectURL(file)
 document.body.append(link)
 link.click()
 link.remove()
 setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}

function refreshWeekly() {
  const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10)
  const current = today >= weekly.dataset.weekStart && today <= weekly.dataset.weekEnd
  $('#weekly-title').textContent = current ? '이번 주 앱빌딩클럽' : '지난 앱빌딩클럽 소식'
  $('#weekly-jump').textContent = current ? '이번 주 소식 ↓' : '지난 소식 보기 ↓'
  const checked = weekly.querySelectorAll('input:checked').length
  const total = weekly.querySelectorAll('input').length
  weekly.querySelector('output').textContent = checked + ' / ' + total + ' 확인'
}
weekly.addEventListener('change', () => {
  refreshWeekly()
  prepareNote(0, true)
})
window.addEventListener('pageshow', refreshWeekly)
document.addEventListener('visibilitychange', refreshWeekly)
refreshWeekly()
