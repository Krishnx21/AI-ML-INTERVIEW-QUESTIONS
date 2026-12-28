const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const icons={moon:'M20.5 14.1A9 9 0 0 1 9.9 3.5a9 9 0 1 0 10.6 10.6Z',sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7'}
const icon=(k,n=19)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`
const logo='<svg aria-hidden="true" width="35" height="36" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="10" fill="#5b4de6"/><path d="M7 21l11 5 11-5M7 16l11 5 11-5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 11.8 18 7l11 4.8L18 17Z" fill="white"/></svg>'
const tints=['#cff3e6','#dbe7ff','#ffe2cd','#e9deff','#cef1f7','#ffedbc']
const deeps=['#10725a','#3754ab','#af5022','#7142b2','#116a85','#965717']
let active=0,tracking=false
const root=document.documentElement
try{root.toggleAttribute('data-dark',localStorage.getItem('prep-dark')==='true')}catch{}
function theme(){
 const dark=root.hasAttribute('data-dark')
 $('.theme').innerHTML=icon(dark?'sun':'moon')
 $('.theme').setAttribute('aria-label','Switch to '+(dark?'light':'dark')+' theme')
}
function header(){
 $('.bar').innerHTML=`<a href="#" class="brand">${logo}PrepShelf</a><div class="tools">${active?'<a class="back" href="#">'+icon('back',16)+'All parts</a>':''}<button class="icon theme"></button></div>`
 theme()
 $('.theme').onclick=()=>{let on=root.toggleAttribute('data-dark');theme();try{localStorage.setItem('prep-dark',on)}catch{}}
}
function library(){
 document.title='PrepShelf · Interview playbook'
 $('main').innerHTML=`<div class="library"><h1>Interview playbook</h1><div class="shelf">${books.map((b,i)=>`
 <a class="card" href="#${i+1}" style="--tint:${tints[i]};--deep:${deeps[i]}">
 <div class="cover">${cover(i)}<div class="part">PART 0${i+1}</div></div>
 <div class="row"><div><h2>${b.title}</h2><div class="meta">${b.count} questions<i></i>${b.fig} diagrams</div></div><span class="arrow">${icon('arrow')}</span></div></a>`).join('')}</div></div>`
}
function reader(b){
 document.title=b.title+' · PrepShelf'
 $('main').innerHTML=`<div class="reader"><aside><input type="search" aria-label="Search this part" placeholder="Search this part…"><select aria-label="Jump to topic">${b.chapters.map(c=>`<option value="${c.id}">${c.title}</option>`).join('')}</select><div id="matches" role="status"></div><nav>${b.chapters.map(c=>`<a href="#${active}/${c.id}">${c.title}</a>`).join('')}</nav></aside><article><div class="label">Part 0${active}</div><h1>${b.title}</h1>${b.chapters.map(c=>`<section id="${c.id}"><h2>${c.title}</h2>${c.html}</section>`).join('')}<a href="#" class="back">${icon('back')} All parts</a></article></div>`
 $('select').onchange=e=>go(e.target.value)
 $('input').oninput=filter
 track()
}
function filter(){
 const q=$('input').value.trim().toLowerCase()
 let count=0
 all('section').forEach((section,i)=>{
 const matchTitle=section.querySelector('h2').textContent.toLowerCase().includes(q)
 const blocks=Array.from(section.children).slice(1)
 for(const block of blocks)block.hidden=!matchTitle&&!block.textContent.toLowerCase().includes(q)
 section.hidden=!blocks.some(e=>!e.hidden)
 $('nav').children[i].hidden=section.hidden
 $('select').options[i].disabled=section.hidden
 if(!section.hidden)count++
 })
 $('#matches').textContent=q?(count?count+' matching topic'+(count===1?'':'s'):'No matching topics'):''
 window.scrollTo(0,0);track()
}
function track(){
 if(!active)return
 let v=all('section:not([hidden])'),curr=v.filter(el=>el.getBoundingClientRect().top<170).pop()||v[0]
 if(!curr)return
 $('select').value=curr.id
 all('nav a').forEach(a=>a.classList.toggle('current',a.hash==='#'+active+'/'+curr.id))
}
function go(id){
 let el=document.getElementById(id)
 if(!el)return
 if(el.closest('[hidden]')){$('input').value='';filter()}
 el.scrollIntoView()
 track()
}
function route(){
 const [num,id]=location.hash.slice(1).split('/')
 const next=books[Number(num)-1]?Number(num):0
 if(active!==next||!$('main').children.length){
 active=next; header()
 if(active)reader(books[active-1]);else library()
 scrollTo(0,0)
 }
 if(active&&id)go(id)
}
const dialog=$('dialog')
dialog.addEventListener('close',()=>dialog.querySelector('div').replaceChildren())
dialog.querySelector('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
document.addEventListener('click',async e=>{
 const a=e.target.closest('a')
 if(a&&a.getAttribute('href')?.startsWith('#')&&a.hash===location.hash&&a.hash.includes('/')){e.preventDefault();go(a.hash.split('/')[1]);return}
 if(e.target.closest('.expand')){
 const f=e.target.closest('figure').cloneNode(true)
 f.querySelector('button').remove()
 dialog.querySelector('div').replaceChildren(f)
 dialog.showModal()
 }
 if(e.target.matches('.copy')){
 const btn=e.target,pre=btn.parentElement.nextElementSibling
 try{await navigator.clipboard.writeText(pre.textContent);btn.textContent='Copied'}
 catch{const r=document.createRange();r.selectNodeContents(pre);getSelection().removeAllRanges();getSelection().addRange(r);btn.textContent='Selected · copy manually'}
 setTimeout(()=>btn.textContent='Copy code',2200)
 }
})
addEventListener('scroll',()=>{if(!tracking){tracking=true;requestAnimationFrame(()=>{track();tracking=false})}},{passive:true})
addEventListener('hashchange',route)
route()
