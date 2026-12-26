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
