// Original spot illustrations. Each cover shares a small isometric grid.
function cover(i){
 const palettes=[['#d6f6ea','#2abf99','#096953'],['#dfeaff','#6293fe','#25409f'],['#ffe8d7','#fb9658','#a74513'],['#eee4ff','#a37bf9','#573197'],['#d2f4fa','#32bdd2','#11607e'],['#fff0c5','#ffbf38','#9b570e']]
 const [bg,m,d]=palettes[i], g='url(#tone'+i+')', w='url(#paper'+i+')'
 const p=(a,f='none',e='')=>`<path d="${a}" fill="${f}" ${e}/>`
 const circle=(x,y,r,f=m,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`
 const group=(t,b)=>`<g transform="${t}">${b}</g>`
 const repeat=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('')
 const tile=(y,f)=>group('translate(0 '+y+')',p('M-62 0v9q0 3 4 5l52 25q6 3 12 0l52-25q4-2 4-5V0',m)+p('M-59 -4l53-25q6-3 12 0l53 25q6 4 0 8L6 30q-6 3-12 0L-59 4q-6-4 0-8Z',f)+p('M0 32v8'))
 const star=(x,y,k=1)=>group(`translate(${x} ${y}) scale(${k})`,p('M0-12Q1-1 11 0Q1 1 0 12Q-1 1-11 0Q-1-1 0-12Z',w))
 let b=''
 if(i===0){
 b=p('M-72-13l43-17 46 17 46-18 11 62-47 18-45-16-46 16Z',w)+p('M-29-30l46 17 10 62-45-16Z',bg)+p('M-61-5l24-10m-21 20 14-6m81 32 27-10M35 24l15-6','none','opacity=".45"')+p('M-47 24C-45-8-6 33 3 11S24-7 41 5','none','stroke-dasharray="4 5" stroke-width="2.4"')+circle(-47,24,5,m)+group('translate(21,-25) rotate(10)',p('M-23 0a23 23 0 1 1 46 0Q23 15 0 42Q-23 15-23 0Z',d)+p('M-27-3a23 23 0 1 1 46 0Q19 11-4 39Q-27 11-27-3Z',g)+circle(-4,-3,9,w))+star(-52,-35,.68)
 }else if(i===1){
 b=repeat(4,j=>repeat(5,k=>group('rotate('+j*90+') translate('+(k*10-20)+' -45)',p('M-2-5v12h4V-5Z',m))))
 b=group('scale(1 .63) rotate(45)',b+p('M-40-40H40V40H-40Z',w))
 b+=tile(9,w)+tile(-3,g)+group('translate(0 -11)',p('M-30-6l-12 7 12 7M30-6l12 7-12 7M10-15l-20 30','none','stroke-width="5" stroke="white"'))+circle(0,-25,1.4,d)+star(72,-32,.7)
 }else if(i===2){
 let nodes=[[-61,-21],[-61,22],[-12,-43],[-12,0],[-12,43],[47,-20],[47,21]]
 b=group('rotate(-10)',repeat(2,z=>repeat(3,n=>repeat(2,k=>p('M'+nodes[(z?5:0)+k]+' L'+nodes[n+2],'none','stroke-width="2"'))))+nodes.map(([x,y],k)=>circle(x+2,y+3,11,d)+circle(x,y,11,k>=2&&k<=4?g:w)+circle(x-3,y-3,2.4,'white','stroke="none"')).join(''))+star(72,24,.8)
 }else if(i===3){
 const chat='M-44-34H42Q54-34 54-22V19Q54 31 42 31H4L-19 47L-16 31H-44Q-56 31-56 19V-22Q-56-34-44-34Z'
 b=group('translate(19 -8) rotate(9)',p(chat,d)+group('translate(-1 -5)',p(chat,g)))+group('translate(-14 4) rotate(-8)',p(chat,m)+group('translate(-2 -5)',p(chat,w)+group('translate(-4 -3) scale(1.7)',p('M0-14Q2-2 13 0Q2 2 0 14Q-2 2-13 0Q-2-2 0-14Z',g))+star(20,-14,.65)+star(-27,10,.55)))+star(82,-34,.72)
 }else if(i===4){
 b=p('M-42 0H-70v-27m112 27h28v31M0-29v-16M-32 19h-30v18M32-19h30v-18','none','stroke-width="2.4"')+circle(-70,-27,6,w)+circle(70,31,6,w)+circle(-62,37,5,m)+circle(62,-37,5,m)+circle(0,-44,6,g)
 b+=p('M-45-20q0-10 11-10h68q11 0 11 10v39q0 15-14 15h-62q-14 0-14-15Z',m)+p('M-45-17q0-14 13-14h64q13 0 13 14v30q0 15-14 15h-62q-14 0-14-15Z',w)+p('M-29-4q0-11 11-11h36q11 0 11 11v6q0 10-11 10h-36q-11 0-11-10Z',d)+p('M-12-5v7m24-7v7','none','stroke="#adfff9" stroke-width="5"')+star(-39,-38,.55)
 }else{
 b=group('rotate(-7)',p('M-60-28q0-8 7-8h33l12 12h54q8 0 8 8v53h-114Z',m)+group('rotate(10)',p('M-32-45h58l13 13v53h-71Z',w)+p('M26-45v13h13M-20-23H13M-20-14H24M-20-5H14'))+p('M-60 34l9-39q1-6 9-6H61q6 0 4 8L54 37q-1 6-10 6H-52q-10 0-8-9Z',g)+p('M-43 3h20','none','stroke="white" stroke-width="4"'))+circle(46,25,19,w)+p('M37 25l6 6 12-13','none','stroke-width="4"')+star(-74,-19,.75)
 }
 return `<svg aria-hidden="true" class="art" viewBox="-140 -68 280 136" fill="none" stroke="${d}" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><defs><linearGradient id="tone${i}" x2=".25" y2="1"><stop stop-color="${bg}"/><stop offset="1" stop-color="${m}"/></linearGradient><linearGradient id="paper${i}" x2=".4" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="${bg}"/></linearGradient></defs>
 <ellipse cy="44" rx="62" ry="7" fill="${d}" opacity=".09" stroke="none"/>
 <g opacity=".68">${circle(-98,13,2.6,m)}${circle(91,-6,2.2,m)}${p('M-88-24h8m-4-4v8M80 29h8m-4-4v8M-78 34h4')}</g>${b}</svg>`
}
