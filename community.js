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
  joinLink.textContent = plan ? (plan === 'release' ? '출시 준비 4주 보기 →' : '운영·성장 4주 보기 →') : '멤버십 살펴보기 →'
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

const lessons = [
 $('#lesson').textContent,
 '오른쪽 아래 +를 누르면 기록 화면이 열려요. 24,000원을 적고 나면 어디를 눌러 저장할까요?',
 '“저장 버튼이 아래에 있을 줄 알았어요.” 이런 얘기를 들었다면 버튼을 아래로 옮겨서 다른 분께도 보여주세요.'
]
const steps = [...document.querySelectorAll('.steps button')]
steps.forEach((button,index)=>button.onclick=()=>{
  steps.forEach((step,i)=>step.setAttribute('aria-pressed',i===index))
  $('#lesson').textContent=lessons[index]
  $('.phones').dataset.step=index
})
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
  $('figcaption span').textContent=date
})

const fields = [...document.querySelectorAll('.note-grid textarea')]
const sample = fields.map(field => field.placeholder)
const guide = $('#note-guide')
const defaultGuide = guide.textContent
const weekly = $('#weekly')
let includeChecklist = false
function prepareNote(fromWeekly) {
  includeChecklist = fromWeekly
  const {task, observation, question} = weekly.dataset
  const prompts = fromWeekly ? [task, observation, question] : sample
  fields.forEach((field, i) => field.placeholder = prompts[i])
  guide.textContent = fromWeekly
    ? '위에서 체크한 내용도 같이 저장돼요.'
    : defaultGuide
}
$('#weekly-record').addEventListener('click', () => prepareNote(true))
$('.record-link').addEventListener('click', () => prepareNote(false))

$('#save-note').onclick = () => {
 const notes = fields.map(field => field.labels[0].textContent.trim() + '\n' + (field.value.trim() || '______________________'))
 if (includeChecklist) {
   const checks = [...weekly.querySelectorAll('input')].map(input =>
     (input.checked ? '☑ ' : '☐ ') + input.labels[0].textContent.trim())
   notes.unshift(weekly.querySelector('legend strong').textContent.trim() + '\n' + checks.join('\n'))
 }
 const file = new Blob(['\uFEFF앱빌딩클럽 · 동료 테스트 기록지\n\n' + notes.join('\n\n')], {type:'text/plain;charset=utf-8'})
 const link = document.createElement('a')
 link.download = '앱빌딩클럽-동료테스트.txt'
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
  prepareNote(true)
})
window.addEventListener('pageshow', refreshWeekly)
document.addEventListener('visibilitychange', refreshWeekly)
refreshWeekly()
