const $ = s => document.querySelector(s)
const tracks = [
 ['첫 출시를 준비하고 있어요','만들고 있는 앱을 동료에게 처음 건네보세요. 설명 없이도 핵심 기능을 쓸 수 있는지 함께 확인하고, 막힌 부분을 고쳐요.','테스트 버전 또는 심사 제출 자료','modi-dev-04','앱에서 꼭 필요한 기능 하나 정하기','동료가 앱을 처음 쓰는 모습 관찰하기','발견한 오류를 고치고 배포 준비하기','작동하는 앱 시연과 출시 계획 공유'],
 ['출시한 앱을 더 키우고 싶어요','다운로드부터 첫 사용, 결제까지 어디에서 사용자가 망설이는지 살펴봐요. 화면 하나를 바꾸고 반응을 비교해요.','개선 전후 화면과 실험 기록','modi-business-03','바꾸고 싶은 화면과 현재 수치 기록하기','동료가 화면에서 망설인 이유 듣기','화면 하나를 바꾸고 반응 살펴보기','전후 화면 시연과 다음 실험 공유']
]
const buttons = [...document.querySelectorAll('.switch button')]
const choices = [...document.querySelectorAll('.choice button')]
const dates = ['1. 6 (수)','1. 13 (수)','1. 20 (수)','1. 30 (토)']
function show(n){
 const t=tracks[n]
 choices.forEach((b,i)=>b.setAttribute('aria-pressed',n===i))
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',n===i))
 $('.track h3').textContent=t[0]
 $('.track p').textContent=t[1]
 $('.track strong').textContent='4주 후 남는 것  ·  '+t[2]
 $('.track img').src='assets/'+t[3]+'.png'
 $('#rows').innerHTML=dates.map((d,i)=>`<div><em>${i+1}주 차</em><strong>${t[i+4]}</strong><span>${d}　${i===3?'14:00–16:00':'21:00–22:30'}</span></div>`).join('')
 $('dialog textarea').value='안녕하세요, 부기님! 앱빌딩클럽 1월 멤버십 '+buttons[n].textContent+' 활동에 관심이 있어요. 모집 일정과 신청 방법을 알 수 있을까요?'
 $('#copy').textContent='문의 문구 복사'
}
buttons.forEach((b,i)=>b.onclick=()=>show(i))
choices.forEach((b,i)=>b.onclick=()=>{
 const field=$('dialog textarea')
 const draft=field.value
 const old=buttons.find(button=>button.getAttribute('aria-pressed')==='true').textContent
 show(i)
 field.value=draft.replace(old,b.textContent)
})
show(0)
$('#apply').onclick=()=>$('dialog').showModal()
$('#close').onclick=()=>$('dialog').close()
$('#copy').onclick=async()=>{
 const input=$('dialog textarea')
 try {await navigator.clipboard.writeText(input.value);$('#copy').textContent='복사했어요'}
 catch {input.select();$('#copy').textContent='선택한 문구를 복사해주세요'}
}
$('dialog textarea').oninput=()=>$('#copy').textContent='문의 문구 복사'
function menu(open){
 $('#menu').setAttribute('aria-expanded',open)
 $('#nav').classList.toggle('open',open)
 $('#menu').textContent=open?'×':'☰'
}
document.addEventListener('click',e=>menu(e.target===$('#menu')&&!$('#nav').classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})

const lessons = [
 $('#lesson').textContent,
 '오른쪽 아래 +를 누르면 기록 화면이 열려요. 금액을 적고 어디서 저장할지 물어보세요. 화면 위와 아래 중 어디를 먼저 보나요?',
 '“저장 버튼이 아래에 있을 줄 알았어요”라는 답을 들었다면, 버튼을 아래로 옮긴 시안을 만들어 다른 동료와 다시 테스트해 보세요.'
]
const steps = [...document.querySelectorAll('.steps button')]
steps.forEach((button,index)=>button.onclick=()=>{
  steps.forEach((step,i)=>step.setAttribute('aria-pressed',i===index))
  $('#lesson').textContent=lessons[index]
  $('.phones').dataset.step=index
})
document.querySelectorAll('.inquiry').forEach(button=>button.onclick=()=>$('dialog').showModal())
const pages = [
 ['slide-08','습관 관리와 가계부 앱에서 첫 기능을 고르는 실습 예시','12.05 · 앱빌딩클럽 1기 실습 자료'],
 ['slide-18','할 일을 추가하고 앱을 다시 열 때까지 확인하는 테스트표','12.05 · 앱빌딩클럽 1기 실습 자료'],
 ['discussion-5','첫 사용자와 만난 경로, 다음 7일 동안 해볼 실험을 묻는 질문 3개','12월 모임 준비 자료 · 첫 사용자'],
 ['discussion-6','결제 이유와 가격, 광고에 관한 질문 3개','12월 모임 준비 자료 · 수익화'],
 ['goal','출시, 수익, 유료 전환 중 한 가지 목표 적기','12.12 · 1인 앱 개발자 모임 발표 자료']
]
const tabs = [...document.querySelectorAll('.albumtabs button')]
tabs.forEach((tab,i)=>tab.onclick=()=>{
  const [name,alt,date] = pages[i]
  tabs.forEach((item,j)=>item.setAttribute('aria-pressed',i===j))
  $('#slide').alt=alt
  $('#slide').src=$('#original').href=$('#enlarge').href='assets/'+name+'.png'
  $('figcaption span').textContent=date
})

$('#save-note').onclick = () => {
 const fields = [...document.querySelectorAll('.note-grid textarea')]
 const notes = fields.map(field => field.labels[0].textContent.trim() + '\n' + (field.value.trim() || '______________________'))
 const file = new Blob(['\uFEFF앱빌딩클럽 · 동료 테스트 기록지\n\n' + notes.join('\n\n')], {type:'text/plain;charset=utf-8'})
 const link = document.createElement('a')
 link.download = '앱빌딩클럽-동료테스트.txt'
 link.href = URL.createObjectURL(file)
 document.body.append(link)
 link.click()
 link.remove()
 setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}
