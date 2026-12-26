const $ = s => document.querySelector(s)
const tracks = [
  {
    key: 'release',
    title: '설명 없이도 쓸 수 있을까요?',
    description: '동료에게 앱을 건네고 잠깐 지켜봐요. 어디서 망설였는지 물어보고, 출시 전에 고칠 곳을 정해요.',
    prepare: '직접 눌러볼 수 있는 화면 하나',
    goal: '테스트 버전 또는 심사 제출 자료',
    art: 'modi-dev-04',
    example: '예시  “가계부에 지출을 적는 화면까지 만들었어요.”',
    weeks: ['앱에서 꼭 필요한 기능 하나 정하기', '동료가 처음 쓰는 모습 지켜보기', '오류를 고치고 배포 준비하기', '작동하는 앱과 출시 계획 공유하기'],
  },
  {
    key: 'growth',
    title: '어느 화면에서 망설일까요?',
    description: '사람들이 자주 멈추는 화면을 같이 써봐요. 한 곳만 바꿔보고 반응이 어떻게 달라지는지 살펴봐요.',
    prepare: '바꾸고 싶은 화면과 사용 기록',
    goal: '개선 전후 화면과 다음 실험 계획',
    art: 'modi-business-03',
    example: '예시  “일기 앱을 출시했는데 첫 화면을 바꾸고 싶어요.”',
    weeks: ['바꿀 화면과 현재 수치 기록하기', '동료가 망설인 이유 들어보기', '한 곳을 바꾸고 반응 살펴보기', '바뀐 모습과 다음 계획 나누기'],
  },
]
const buttons = [...document.querySelectorAll('.switch button')]
const choices = [...document.querySelectorAll('.choice button')]
const dates = ['1. 6 (수)', '1. 13 (수)', '1. 20 (수)', '1. 30 (토)']
const draft = $('dialog textarea')
const params = new URLSearchParams(location.search)

function show(n, remember = true) {
  const track = tracks[n]
  if (remember && /^https?:$/.test(location.protocol)) {
    const url = new URL(location.href)
    url.searchParams.set('plan', track.key)
    history.replaceState(history.state, '', url)
  }
  const label = buttons[n].textContent
  const previousLabel = $('#plan-name').textContent
  $('#plan-name').textContent = label
  for (const group of [buttons, choices]) {
    group.forEach((button, i) => button.setAttribute('aria-pressed', n === i))
  }
  $('.track h3').textContent = track.title
  $('.track p').textContent = track.description
  $('#prep').textContent = track.prepare
  $('#goal').textContent = track.goal
  $('.track img').src = 'assets/' + track.art + '.png'
  $('#rows').innerHTML = dates.map((date, i) =>
    `<div><em>${i+1}주 차</em><strong>${track.weeks[i]}</strong><span>${date}　${i === 3 ? '14:00–16:00' : '21:00–22:30'}</span></div>`
  ).join('')
  $('#app-example').textContent = track.example
  const greeting = name => '안녕하세요, 부기님! 1월 ' + name + ' 모임에 관심이 있어요.'
  if (!draft.dataset.edited) {
    draft.value = greeting(label) + '\n\n제 앱으로도 함께할 수 있을까요?'
  } else if (draft.value.startsWith(greeting(previousLabel))) {
    // Only update our greeting. Leave anything the visitor wrote in place.
    draft.value = greeting(label) + draft.value.slice(greeting(previousLabel).length)
  }
  $('#copy').textContent = '문의 문구 복사'
}

for (const group of [buttons, choices]) {
  group.forEach((button, i) => button.onclick = () => show(i))
}
show(params.get('plan') === 'growth' ? 1 : 0, false)

$('#close').onclick = () => $('dialog').close()
$('#copy').onclick=async()=>{
 const input = draft
 try {await navigator.clipboard.writeText(input.value);$('#copy').textContent='복사했어요'}
 catch {input.select();$('#copy').textContent='선택한 문구를 복사해 주세요'}
}
draft.oninput = () => {
  draft.dataset.edited = 'true'
  $('#copy').disabled = !draft.value.trim()
  $('#copy').textContent = '문의 문구 복사'
}
function menu(open){
 $('#menu').setAttribute('aria-expanded',open)
 $('#nav').classList.toggle('open',open)
 $('#menu').textContent=open?'×':'☰'
}
document.addEventListener('click',e=>menu(e.target===$('#menu')&&!$('#nav').classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})

document.querySelectorAll('.inquiry, #apply').forEach(button => {
  button.onclick = () => {
    const dialog = $('dialog')
    $('#copy').textContent = '문의 문구 복사'
    dialog.showModal()
    dialog.scrollTop = 0
  }
})

function openClubSection() {
 const target = { '#archive':'library', '#peer-test':'peer-test', '#notes':'notes' }[location.hash]
 if (target) location.replace('index.html#' + target)
}
window.addEventListener('hashchange', openClubSection)
openClubSection()
