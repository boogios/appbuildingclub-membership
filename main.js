const $ = s => document.querySelector(s)
const tracks = [
  {
    "key": "release",
    "title": "아이디어를 첫 버전으로 만들 때",
    "art": "modi-dev-04",
    "steps": [
      "기획할 때는 누가 어떤 순간에 쓸 앱인지, 첫 버전에 어떤 기능을 넣을지 얘기해요.",
      "“이 화면을 처음 보면 어디를 누를 것 같아요?” 서로 만든 화면을 보면서 물어봐요.",
      "개발하다 막힌 부분을 풀고, 테스트부터 스토어 심사까지 어떻게 준비했는지 나눠요."
    ]
  },
  {
    "key": "growth",
    "title": "출시한 앱을 키워갈 때",
    "art": "modi-business-03",
    "steps": [
      "첫 사용자를 어디서 만났는지, 스토어 검색어와 소개 화면은 어떻게 바꿨는지 나눠요.",
      "리뷰와 사용 기록을 보며 사람들이 다시 오는 이유를 찾고 다음 업데이트를 정해요.",
      "직접 해본 마케팅과 광고·구독 수익을 비교하고, 다음에 시도할 방법을 얘기해요."
    ]
  }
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
  $('.journey').replaceChildren(...track.steps.map(text=>{
    const item=document.createElement('li')
    item.textContent=text
    return item
  }))
  $('.track img').src='assets/'+track.art+'.png'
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
 finally{clearTimeout(timeout);sending=false;submit.disabled=false;submit.textContent='사전 오픈 알림 신청하기'}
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

// Keep the floating invitation between the hero and the price section.
const dock = $('.membership-dock')
const hero = $('.sky')
const price = $('#price')
const mobile = window.matchMedia('(max-width:820px)')
function updateDock() {
  dock.hidden = !mobile.matches || hero.getBoundingClientRect().bottom > $('header').getBoundingClientRect().bottom
    || price.getBoundingClientRect().top <= window.innerHeight
}
window.addEventListener('scroll',updateDock,{passive:true})
window.addEventListener('resize',updateDock)
window.addEventListener('pageshow',updateDock)
updateDock()
