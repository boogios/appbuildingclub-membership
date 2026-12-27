const $ = s => document.querySelector(s)
const tracks = [
  {
    key: 'release',
    activities:[
      ['앱 테스트 및 피드백','서로 만든 앱을 직접 써보고','불편한 부분이나 개선 의견을 나눠요'],
      ['개발 질문','개발하다 막힌 부분을 보여주고','서로 해결했던 방법을 공유해요'],
      ['개발 근황 공유','최근 어떤 기능을 만들었는지','다음에 해보려는 것도 이야기해요']
    ],
    title: '앱을 만들고 있다면',
    description: '만들고 있는 앱을 서로 써보고 UI나 사용성을 피드백해요. 개발하다 막힌 부분이나 스토어 출시 과정도 같이 이야기해요',
    prepare: '직접 만든 앱이나 테스트 화면',
    goal: 'UI, 앱 사용성, 개발, 출시',
    art: 'modi-dev-04',
  },
  {
    key: 'growth',
    activities:[
      ['출시한 앱 피드백','앱을 직접 써보고','불편한 부분과 개선 의견을 나눠요'],
      ['수익화와 마케팅','설치, 결제 전환, 재방문 같은 고민을','각자 어떤 방식으로 해결했는지 이야기해요'],
      ['앱 운영 경험 공유','최근 업데이트한 기능이나 결과를 보고','다음에 해보고 싶은 일을 이야기해요']
    ],
    title: '앱을 이미 출시했다면',
    description: '앱을 출시하고 나면 마케팅이나 수익화도 고민되잖아요. 각자 앱을 운영하면서 해본 것과 개선하고 싶은 부분을 이야기해요',
    prepare: '출시한 앱이나 개선하고 싶은 화면',
    goal: '앱 운영, ASO, 마케팅, 수익화',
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
 if(!email||!consent){status.textContent='이메일과 동의를 확인해 주세요';return}
 const controller=new AbortController(), timeout=setTimeout(()=>controller.abort(),12000)
 sending=true;submit.disabled=true;submit.textContent='신청 중…';status.textContent=''
 try{
  const result=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',apikey:anonKey,Authorization:'Bearer '+anonKey},body:JSON.stringify({email,consent,consentVersion:'2026-12-27-v1',website:form.elements.website.value}),signal:controller.signal})
  const response=await result.json()
  if(result.ok&&response.ok===true&&response.code==='accepted'){
   form.hidden=true;success.hidden=false;$('#waitlist-done').focus()
  }else if(result.status===429)status.textContent='잠시 후 다시 신청해 주세요'
  else if(result.status===400)status.textContent='이메일 주소와 동의 항목을 확인해 주세요'
  else status.textContent='연결이 원활하지 않아요. 잠시 후 다시 시도해 주세요'
 }catch{status.textContent='연결에 실패했어요. 인터넷 연결을 확인하고 다시 시도해 주세요'}
 finally{clearTimeout(timeout);sending=false;submit.disabled=false;submit.textContent='오픈 알림 신청하기'}
})
const aliases={'#community-intro':'#start','#weekly':'#weeks','#news':'#library','#mentoring':'#host','#practice':'#program','#peer-test':'#library','#notes':'#library','#return-visit':'#program','#archive':'#library','#club-host':'#host','#apps':'#host','#join':'#price','#schedule':'#weeks','#demo':'#together'}
function restoreSection(){
 const destination=aliases[location.hash]
 if(destination)location.replace(destination)
}
window.addEventListener('hashchange',restoreSection)
restoreSection()


// Native details semantics remain available if animation is disabled or unsupported.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)')
document.querySelectorAll('#faq details').forEach(detail=>{
 const summary=detail.querySelector('summary')
 let animation=null, opening=detail.open
 summary.addEventListener('click',event=>{
  if(reduceMotion.matches || typeof detail.animate!=='function')return
  event.preventDefault()
  const current=detail.getBoundingClientRect().height
  opening=animation?!opening:!detail.open
  if(animation){animation.cancel();animation=null}
  detail.style.height=current+'px'
  detail.style.overflow='hidden'
  if(opening)detail.open=true
  detail.style.height='auto'
  const expanded=detail.getBoundingClientRect().height
  const collapsed=summary.getBoundingClientRect().height+parseFloat(getComputedStyle(detail).paddingTop)+parseFloat(getComputedStyle(detail).paddingBottom)+parseFloat(getComputedStyle(detail).borderTopWidth)+parseFloat(getComputedStyle(detail).borderBottomWidth)
  detail.style.height=current+'px'
  const target=opening?expanded:collapsed
  const next=detail.animate([{height:current+'px'},{height:target+'px'}],{duration:260,easing:'cubic-bezier(.22,.61,.36,1)',fill:'forwards'})
  animation=next
  next.onfinish=()=>{
   if(animation!==next)return
   detail.open=opening
   detail.style.height=''
   detail.style.overflow=''
   animation=null
   next.cancel()
  }
 })
})
