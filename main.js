const $ = s => document.querySelector(s)
const tracks = [
  {
    key: 'release',
    title: '처음 보는 사람도 쓸 수 있을까요?',
    description: '동료에게 핵심 기능 하나를 써달라고 부탁해요. 어디에서 멈췄는지 확인하고 출시 전에 고칠 순서를 정해요.',
    prepare: '직접 눌러볼 수 있는 화면 하나',
    goal: '테스트 버전 또는 심사 제출 자료',
    art: 'modi-dev-04',
    weeks: ['앱에서 꼭 필요한 기능 하나 정하기', '동료가 처음 쓰는 모습 관찰하기', '오류를 고치고 배포 준비하기', '작동하는 앱과 출시 계획 공유하기'],
  },
  {
    key: 'growth',
    title: '왜 한 번 쓰고 돌아오지 않을까요?',
    description: '사용자가 망설이는 지점을 골라 동료와 원인을 짚어봐요. 화면 하나를 바꾼 뒤 반응이 달라졌는지 비교해요.',
    prepare: '개선할 화면과 현재 사용 기록',
    goal: '개선 전후 화면과 다음 실험 계획',
    art: 'modi-business-03',
    weeks: ['바꾸고 싶은 화면과 현재 수치 기록하기', '동료가 화면에서 망설인 이유 듣기', '화면 한 곳을 바꾸고 반응 살펴보기', '전후 화면과 다음 실험 공유하기'],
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
  const old = $('#plan-name').textContent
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
  // Only change the plan in the supplied greeting. Preserve a visitor's own message.
  if (!draft.dataset.edited) {
    draft.value = '안녕하세요, 부기님! 앱빌딩클럽 1월 멤버십 ' + label + ' 활동에 관심이 있어요. 모집 일정과 신청 방법을 알 수 있을까요?'
  } else {
    draft.value = draft.value.replace('1월 멤버십 ' + old + ' 활동', '1월 멤버십 ' + label + ' 활동')
  }
  $('#copy').textContent = '문의 문구 복사'
}

for (const group of [buttons, choices]) {
  group.forEach((button, i) => button.onclick = () => show(i))
}
show(params.get('plan') === 'growth' ? 1 : 0, false)

$('#close').onclick=()=>$('dialog').close()
$('#copy').onclick=async()=>{
 const input=$('dialog textarea')
 try {await navigator.clipboard.writeText(input.value);$('#copy').textContent='복사했어요'}
 catch {input.select();$('#copy').textContent='선택한 문구를 복사해주세요'}
}
draft.oninput = () => {
  draft.dataset.edited = 'true'
  $('#copy').textContent = '문의 문구 복사'
}
function menu(open){
 $('#menu').setAttribute('aria-expanded',open)
 $('#nav').classList.toggle('open',open)
 $('#menu').textContent=open?'×':'☰'
}
document.addEventListener('click',e=>menu(e.target===$('#menu')&&!$('#nav').classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})

document.querySelectorAll('.inquiry, #apply').forEach(button=>button.onclick=()=>$('dialog').showModal())

function openClubSection() {
 const target = { '#archive':'library', '#peer-test':'peer-test', '#notes':'notes' }[location.hash]
 if (target) location.replace('index.html#' + target)
}
window.addEventListener('hashchange', openClubSection)
openClubSection()
