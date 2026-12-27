const $ = s => document.querySelector(s)
const tracks = [
  {
    key: 'release',
    weekTitle:['서로의 앱을','함께 더 좋게 만들어요.'],
    activities:[
      ['앱을 직접 써보고 피드백','“핵심 기능을 한번 써볼래요?”','설명 없이 쓰는 모습을 지켜봐요.'],
      ['막힌 문제와 배운 것 공유','막힌 화면을 보여주면','개발·심사·ASO 경험을 나눠요.'],
      ['다시 만나 개선 확인','고친 화면을 다시 써보고','다음에 할 일을 함께 고민해요.']
    ],
    title: '첫 출시를 준비하는 중이라면',
    description: '직접 만든 화면을 동료가 사용해 보는 모습을 관찰하고, 출시 전에 손볼 곳을 찾아요. 막힌 개발 문제도 함께 이야기해요.',
    prepare: '직접 눌러볼 수 있는 화면 하나',
    goal: '사용성 피드백 · 개선 우선순위 · 출시 경험 공유',
    art: 'modi-dev-04',
  },
  {
    key: 'growth',
    weekTitle:['쓰이는 앱을 만드는 고민도','함께 나눠요.'],
    activities:[
      ['실제 사용 경험과 데이터 공유','“그 뒤에 또 열어봤어요?”','어디서 막혔는지, 다시 쓰는 이유를 들어봐요.'],
      ['성장·수익화 아이디어 나눔','설치·전환·재방문 고민을 공유하고','해볼 실험을 함께 생각해요.'],
      ['시도와 배운 점 돌아보기','바뀐 화면과 결과를 다시 보고','다음 실험을 함께 고민해요.']
    ],
    title: '출시 이후 더 성장시키고 싶다면',
    description: '사용자 피드백과 확보·전환·재방문·수익화 고민을 나눠요. 다음에 시험해 볼 개선 아이디어를 서로 제안해요.',
    prepare: '바꾸고 싶은 화면과 사용 기록',
    goal: '개선 의견 · 운영 인사이트 · 다음 실험 아이디어',
    art: 'modi-business-03',
  },
]
const buttons = [...document.querySelectorAll('.switch button')]
const params = new URLSearchParams(location.search)
function show(n, remember = true) {
  const track = tracks[n]
  if (remember && /^https?:$/.test(location.protocol)) {
    const url = new URL(location.href)
    url.searchParams.set('plan', track.key)
    history.replaceState(history.state, '', url)
  }
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',n===i))
  $('.track h3').textContent = track.title
  $('.track p').textContent = track.description
  $('#prep').textContent = track.prepare
  $('#goal').textContent = track.goal
  $('.track img').src = 'assets/' + track.art + '.png'
  const [first,second] = track.weekTitle
  $('#together h2').replaceChildren(first, document.createElement('br'), second)
  document.querySelectorAll('.trio article').forEach((article,i)=>{
    const [title,line1,line2]=track.activities[i]
    article.querySelector('h3').textContent=title
    article.querySelector('span:first-child').textContent=line1
    article.querySelector('span:last-child').textContent=line2
  })
}
buttons.forEach((button,i)=>button.onclick=()=>show(i))
show(params.get('plan')==='growth'?1:0,false)
function menu(open){
 $('#menu').setAttribute('aria-expanded',open)
 $('#nav').classList.toggle('open',open)
 $('#menu').textContent=open?'×':'☰'
}
document.addEventListener('click',e=>menu(e.target===$('#menu')&&!$('#nav').classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})

const dialog=$('#waitlist-dialog'), form=$('#waitlist-form'), submit=$('#waitlist-submit'), status=$('#waitlist-status'), success=$('#waitlist-success')
const endpoint='https://yofefibgjkbnxsuorcti.supabase.co/functions/v1/appbuildingclub-waitlist'
const anonKey="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvZmVmaWJnamtibnhzdW9yY3RpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI5MDg4MTIsImV4cCI6MjA5ODQ4NDgxMn0.-Q2epO4lqqXr3WIHw_7w-ouPu7VDqYYYF4VCa4D1XOs"
let sending=false
for(const button of document.querySelectorAll('.inquiry,#apply')){
 button.addEventListener('click',()=>{
  if(success.hidden===false){form.reset();form.hidden=false;success.hidden=true;status.textContent=''}
  dialog.showModal();dialog.scrollTop=0
 })
}
$('#close').onclick=()=>dialog.close()
$('#waitlist-done').onclick=()=>dialog.close()
form.addEventListener('submit',async e=>{
 e.preventDefault()
 if(sending||!form.reportValidity())return
 const email=$('#waitlist-email').value.trim()
 const consent=form.elements.consent.checked
 if(!email||!consent){status.textContent='이메일과 동의를 확인해 주세요.';return}
 const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),12000)
 sending=true;submit.disabled=true;submit.textContent='신청 중…';status.textContent=''
 try{
  const result=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',apikey:anonKey,Authorization:'Bearer '+anonKey},body:JSON.stringify({email,consent,consentVersion:'2026-12-27-v1',website:form.elements.website.value}),signal:controller.signal})
  const response=await result.json()
  if(result.ok&&response.ok===true&&response.code==='accepted'){
   form.hidden=true;success.hidden=false;$('#waitlist-done').focus()
  }else if(result.status===429)status.textContent='신청 요청이 많아요. 잠시 뒤 다시 시도해 주세요.'
  else if(result.status===400)status.textContent='이메일 주소와 동의 항목을 다시 확인해 주세요.'
  else status.textContent='지금 연결이 원활하지 않아요. 잠시 뒤 다시 시도해 주세요.'
 }catch{status.textContent='연결에 실패했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.'}
 finally{clearTimeout(timeout);sending=false;submit.disabled=false;submit.textContent='오픈 알림 신청하기'}
})
const aliases={'#community-intro':'#start','#weekly':'#news','#practice':'#program','#peer-test':'#library','#notes':'#library','#return-visit':'#program','#archive':'#library','#club-host':'#host','#apps':'#host','#join':'#price','#schedule':'#weeks','#demo':'#together'}
function restoreSection(){
 const destination=aliases[location.hash]
 if(destination)location.replace(destination)
}
window.addEventListener('hashchange',restoreSection)
restoreSection()
