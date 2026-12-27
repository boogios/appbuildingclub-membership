const $ = s => document.querySelector(s)
const tracks = [
  {
    key: 'release',
    weekTitle:['저장 버튼 하나도','같이 고민해요'],
    activities:[
      ['2주 차엔 앱 바꿔 쓰기','“점심값을 적어볼래요?”','설명 없이 쓰는 모습을 지켜봐요.'],
      ['3주 차엔 온라인 Q&A','막힌 화면을 보여주면','출시와 ASO를 같이 체크해요.'],
      ['4주 차엔 재테스트','고친 화면을 다시 써보고','다음 달 목표를 정해요.']
    ],
    practice:['peer-test','가계부로 먼저 해보기 →'],
    title: '처음 쓰는 모습을 지켜봐요',
    description: '동료에게 부탁할 일을 하나만 정해요. 설명 없이 해보는 모습을 보고, 출시 전에 손볼 곳을 찾아요.',
    prepare: '직접 눌러볼 수 있는 화면 하나',
    goal: '테스트 버전 또는 심사 제출 자료',
    art: 'modi-dev-04',
    example: '예시  “가계부에 지출을 적는 화면까지 만들었어요.”',
  },
  {
    key: 'growth',
    weekTitle:['다시 열어본 이유를','같이 찾아봐요'],
    activities:[
      ['2주 차엔 앱 바꿔 쓰기','“그 뒤에 또 열어봤어요?”','다시 연 날 뭘 했는지 들어봐요.'],
      ['3주 차엔 온라인 Q&A','막힌 화면을 보여주면','다음 실험을 같이 골라요.'],
      ['4주 차엔 재테스트','바뀐 화면을 다시 써보고','다음 달 목표를 정해요.']
    ],
    practice:['return-visit','출시 후 대화 기록지 써보기 →'],
    title: '앱을 다시 연 날, 뭘 하셨나요?',
    description: '처음 써본 분에게 일주일 뒤에 다시 물어봐요. 언제 앱을 열었는지 듣고, 다음에 바꿀 곳을 하나 정해요.',
    prepare: '바꾸고 싶은 화면과 사용 기록',
    goal: '개선 전후 화면과 다음 실험 계획',
    art: 'modi-business-03',
    example: '예시  “일기 앱을 출시했는데 첫 화면을 바꾸고 싶어요.”',
  },
]
const buttons = [...document.querySelectorAll('.switch button')]
const choices = [...document.querySelectorAll('.choice button')]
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
  const [first, second] = track.weekTitle
  $('#together h2').replaceChildren(first, document.createElement('br'), second)
  document.querySelectorAll('.trio article').forEach((article,i) => {
    const [title, line1, line2] = track.activities[i]
    article.querySelector('h3').textContent = title
    article.querySelector('span:first-child').textContent = line1
    article.querySelector('span:last-child').textContent = line2
  })
  $('#practice-path').href = 'index.html#' + track.practice[0]
  $('#practice-path').textContent = track.practice[1]
  $('#app-example').textContent = track.example
  const greeting = name => '안녕하세요, 부기님!\n1월 ' + name + ' 모임이 궁금해요.'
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

const versions = [
  {
    key:'july', src:'assets/sumora-july.png',
    alt:$('#compare-image').alt, caption:$('#demo-caption').textContent
  },
  {
    key:'december', src:'assets/sumora-quick.png',
    alt:'12월 지출 입력 화면. 오른쪽 위에 작은 저장 버튼이 있어요.',
    caption:'12월엔 저장 버튼을 오른쪽 위로 옮겼어요.'
  }
]
const compareButtons = [...document.querySelectorAll('#demo-switch button')]
compareButtons.forEach((button,i) => {
  button.onclick = () => {
    const version = versions[i]
    compareButtons.forEach((item, j) => item.setAttribute('aria-pressed', i === j))
    $('#compare-link').dataset.version = version.key
    $('#compare-link').href = $('#compare-image').src = version.src
    $('#compare-image').alt = version.alt
    $('#demo-caption').textContent = version.caption
  }
})

function openClubSection() {
 const target = { '#archive':'library', '#peer-test':'peer-test', '#notes':'notes', '#return-visit':'return-visit' }[location.hash]
 if (target) location.replace('index.html#' + target)
}
window.addEventListener('hashchange', openClubSection)
openClubSection()
