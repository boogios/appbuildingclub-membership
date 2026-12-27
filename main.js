const $ = s => document.querySelector(s)
const tracks = [
  {
    key: 'release',
    weekTitle:['서로의 앱을','함께 더 좋게 만들어요.'],
    activities:[
      ['앱을 직접 써보고 피드백','“점심값을 적어볼래요?”','설명 없이 쓰는 모습을 지켜봐요.'],
      ['막힌 문제와 배운 것 공유','막힌 화면을 보여주면','개발·심사·ASO 경험을 나눠요.'],
      ['다시 만나 개선 확인','고친 화면을 다시 써보고','다음에 할 일을 함께 고민해요.']
    ],
    practice:['peer-test','가계부로 먼저 해보기 →'],
    title: '첫 출시를 준비하는 중이라면',
    description: '직접 만든 화면을 동료가 사용해 보는 모습을 관찰하고, 출시 전에 손볼 곳을 찾아요. 막힌 개발 문제도 함께 이야기해요.',
    prepare: '직접 눌러볼 수 있는 화면 하나',
    goal: '사용성 피드백 · 개선 우선순위 · 출시 경험 공유',
    art: 'modi-dev-04',
    example: '예시  “가계부에 지출을 적는 화면까지 만들었어요.”',
  },
  {
    key: 'growth',
    weekTitle:['쓰이는 앱을 만드는 고민도','함께 나눠요.'],
    activities:[
      ['실제 사용 경험과 데이터 공유','“그 뒤에 또 열어봤어요?”','어디서 막혔는지, 다시 쓰는 이유를 들어봐요.'],
      ['성장·수익화 아이디어 나눔','설치·전환·재방문 고민을 공유하고','해볼 실험을 함께 생각해요.'],
      ['시도와 배운 점 돌아보기','바뀐 화면과 결과를 다시 보고','다음 실험을 함께 고민해요.']
    ],
    practice:['return-visit','출시 후 대화 기록지 써보기 →'],
    title: '출시 이후 더 성장시키고 싶다면',
    description: '사용자 피드백과 확보·전환·재방문·수익화 고민을 나눠요. 다음에 시험해 볼 개선 아이디어를 서로 제안해요.',
    prepare: '바꾸고 싶은 화면과 사용 기록',
    goal: '개선 의견 · 운영 인사이트 · 다음 실험 아이디어',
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
  const previousLabel = choices.find(button => button.getAttribute('aria-pressed') === 'true')?.textContent || label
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
  const greeting = name => '안녕하세요, 부기님!\n앱빌딩클럽 참여가 궁금해요.\n관심 주제: ' + name
  if (!draft.dataset.edited) {
    draft.value = greeting(label) + '\n\n제가 만들고 있는 앱과 현재 개발 단계:'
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
