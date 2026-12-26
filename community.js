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
function restoreSection(){
  if(/^#(archive|program|weeks|host|price|faq|together)$/.test(location.hash))
    location.replace('membership.html'+location.hash)
}
window.addEventListener('hashchange',restoreSection)
restoreSection()

const stages = document.querySelector('.stages')
const choices = stages.querySelectorAll('button')
function showExample(selected) {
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
