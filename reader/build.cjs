// Run node reader/build.cjs after changing a guide. Build dependency: marked.
const fs = require('node:fs'), path=require('node:path'),{marked}=require('marked')
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8').replace(/\r/g,'')
const files=['README.md','README-CS.txt','README-ML.txt','README-GenAI.txt','README-AgenticAI.txt','README-Projects-FDE.txt']
const titles=['Role map & applications','CS fundamentals','Machine learning','Generative AI','Agentic AI & MLOps','Projects & FDE']
const labels=[
[],
['DSA in C++','Operating systems','DBMS','Computer networks','OOP','SQL','System design','C++ lab','SQL lab','Project defence'],
['ML FAQs & evaluation','Statistics & validation','FastAPI & Pytest','Credit Copilot & ML','Deep learning','NLP & embeddings','Air-quality forecasting','Fine-tuning','Story lab','Python lab','Research notes'],
['GenAI FAQ','LLM fundamentals','LLM APIs & LangChain','RAG & search','Evaluation','Project defence','Python lab','Research notes'],
['Agentic AI & LangGraph','Evaluation','Security & privacy','Production & MLOps','AWS','AI system design','Story lab','LangGraph lab','Research notes'],
['FDE','CertiVault','Credit Copilot','TokenSaver','RAG Doctor','SaansSaathi','SatarkSMS','Sarthak AI','MCP','Agentic coding','Portfolio','Role picker','Mock room','2027 watch','Sources']]
const visuals=require('./visuals.js')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let part,fig
const roc=`<svg class="roc" viewBox="0 0 380 224" role="img" aria-label="Illustrative ROC curve with area 0.75"><path d="M58 12V180H352" fill="none" stroke="currentColor"/><path d="M58 180V100H198V20H338V180Z" fill="var(--accent)" opacity=".12"/><path d="M58 180L338 20" stroke="currentColor" stroke-dasharray="5 6" opacity=".65"/><path d="M58 180V100H198V20H338" fill="none" stroke="var(--accent)" stroke-width="4"/><g fill="currentColor" font-size="13"><text x="35" y="24">1</text><text x="24" y="104">0.5</text><text x="38" y="184">0</text><text x="187" y="197">0.5</text><text x="335" y="197">1</text><text x="124" y="217">False positive rate</text><text transform="translate(15,123)rotate(-90)">Recall</text><text x="230" y="149" fill="var(--accent)" font-weight="700">AUC = 0.75</text></g></svg>`
function diagram(raw){
 const [spec,caption]=visuals[part][fig++].split('|')
 const body=spec==='ROC'?roc:spec.startsWith('#')?'<div class="scroll"><table>'+spec.slice(1).split('/').map((row,i)=>'<tr>'+row.split(';').map(t=>i?'<td>'+esc(t)+'</td>':'<th>'+esc(t)+'</th>').join('')+'</tr>').join('')+'</table></div>':spec.split('/').map(row=>'<div class="flow">'+row.split('>').map(t=>'<span>'+esc(t)+'</span>').join('<em>→</em>')+'</div>').join('')
 return `<figure><figcaption>Diagram<button class="expand">Enlarge ↗</button></figcaption>${body}${caption?'<p class="caption">'+esc(caption)+'</p>':''}<details><summary>Original diagram</summary><pre>${esc(raw.trimEnd())}</pre></details></figure>`
}
const single=s=>esc(s.trim().replace(/\n +/g,' '))
// Keep existing Part 6 deep links stable around the new Sarthak AI topic.
const topicId=j=>part===5&&j>=15?(j===15?'sarthak-ai':'s'+(j-2)):'s'+j
function prose(raw){
 return raw.trim().split(/\n{2,}/).filter(Boolean).map(p=>{
 if(/^SOURCES  \/  researched/.test(p))return '<div id="sources">'+prose(p.replace(/^SOURCES  \/  /,'Sources · '))+'</div>'
 if(/^PORTFOLIO  \/  What to bring/.test(p))return '<div id="portfolio">'+prose(p.replace(/^PORTFOLIO  \/  /,'Portfolio · '))+'</div>'
 if(/^--- (.*?) ---$/.test(p))return '<div class="priority">'+esc(p.slice(4,-4))+'</div>'
 if(/^Q01  \[/.test(p))return '<pre>'+esc(p)+'</pre>'
 return '<div class="prose">'+esc(p).replace(/https?:\/\/[^\s]+/g,u=>'<a href="'+u+'">'+u+'</a>').replace(/^(STORY DRILL[^\n]*|[A-Z][A-Z0-9 &.\-()]+(?:  \/  [^\n]+)?)$/gm,'<strong>$1</strong>')+'</div>'
 }).join('')
}
function textContent(s){
 const lab=s.match(/^(?:#include <algorithm>|-- SQLite practice fixture|import sqlite3$|import asyncio$|from typing import TypedDict$)/m)
 if(lab){
 const start=lab.index
 const end=s.slice(start).search(/^Expected (results|output)/m)
 const tail=end<0?s.length:start+end
 return prose(s.slice(0,start))+'<div class="codebar">Practice code<button class="copy">Copy code</button></div><pre><code>'+esc(s.slice(start,tail).trim())+'</code></pre>'+prose(s.slice(tail))
 }
 const rx=/^(\S+)  Q: ([^\n]+)\n\[([^\n]+)\]\nWhy they ask: ([^\n]+)\n(?:Weak answer: ([^\n]+)\n)?Answer outline[^:]*:\n([\s\S]*?)\nCross-questions:\n([\s\S]*?)\nLinked project\/block: ([^\n]+)\nMy project: ____/gm
 let pos=0, html=''
 for(const m of s.matchAll(rx)){
 const [full,id,q,tag,why,weak,ans,cross,linked]=m
 const [points,raw]=ans.split('  DRAW IT\n')
 const items=points.trimEnd().split(/^  - /m).filter(Boolean)
 const follow=cross.split(/^  > \[Likely\] /m).filter(Boolean)
 if(items.length!==4||follow.length!==2)throw Error(id)
 html+=prose(s.slice(pos,m.index))+`<div class="qa" id="${id}"><span class="id">${id}</span>${tag.startsWith('Reported: ')?'<a class="tag" href="'+esc(tag.slice(10))+'">Reported ↗</a>':'<span class="tag">Likely</span>'}
 <h3>${esc(q)}</h3><p class="why"><b>Why they ask</b> · ${esc(why)}</p>
 ${weak?'<p class="weak"><b>Weak answer</b> '+esc(weak)+'</p>':''}
 <b>${weak?'Strong answer':'Answer outline'}</b><ul>${items.map(p=>'<li>'+single(p)+'</li>').join('')}</ul>
 ${raw?diagram(raw.replace(/^    /gm,'')):''}
 <div class="label">Cross-questions · Likely</div>${follow.map(p=>'<div class="cross">'+single(p).replace(/^(.+?\?)/,'<b>$1</b>')+'</div>').join('')}
 <div class="linked">Linked project · ${esc(linked)}<br>My project: ____</div></div>`
 pos=m.index+full.length
 }
 return html+prose(s.slice(pos))
}
function markdown(s){
 let body=marked.parse(s.replace(/<a id="(?!s\d)\w+"><\/a>/g,'').replace(/^# .+$/m,'').replace(/<details>/g,'<details open>').replace(/____/g,'&#95;&#95;&#95;&#95;').replace(/^```text\n([\s\S]*?)```/gm,(_,raw)=>'\n\n@@FIG'+encodeURIComponent(raw).replace(/_/g,'%5F')+'@@\n\n'))
 body=body.replace(/<p>@@FIG(.*?)@@<\/p>/g,(_,raw)=>diagram(decodeURIComponent(raw))).replace(/<table>/g,'<div class="scroll"><table>').replaceAll('</table>','</table></div>')
 return body.replace(/href="(#\w[\w-]*|README-[\w-]+\.txt)"/g,(_,url)=>url.startsWith('#')?'href="#1/'+url.slice(1)+'"':'href="#'+(files.indexOf(url)+1)+'"')
}
function sections(s){
 if(!part){
 const ids=['top','tomorrow','index','role-map','ml','gen','agent','ops','fde','sde','apply','sources']
 return s.split(/^## /m).map((chunk,j)=>{
 const title=j?chunk.split('\n')[0]:'Overview'
 return {title,id:ids[j],html:'<div class="note">'+markdown(j?chunk.slice(title.length):chunk)+'</div>'}
 })
 }
 const chunks=s.split(/^={20,}\n([^\n]+)\n={20,}$/m)
 const [lead,content]=chunks[0].split(/^FAST INDEX[^\n]*\n/m)
 const [list,...rest]=content.trim().split(/\n{2,}/)
 const index=list.replace(/\n +/g,' ').split('\n').map((line,i)=>{
   const [key,...info]=line.split(/ {2,}/)
   const id=part===1&&i===9?'sources':part===4&&i===7?'portfolio':topicId(2*(part===4&&i>7?i-1:i)+1)
   return `<a class="topic" href="#${part+1}/${id}"><b>${esc(key)}</b><span>${esc(info.join(' · '))}</span><strong>→</strong></a>`
 }).join('')
 const desc=lead.split('\n')[1]
 const intro=`<p class="why">${esc(desc)}</p><div class="intro"><div class="label">Jump to a topic</div>${index}</div>`
 let result=[{title:'Overview',id:'top',html:intro+'<div class="note">'+prose(rest.join('\n\n'))+'</div>'}]
 if(chunks.length!==labels[part].length*2+1)throw Error(part+' sections')
 for(let j=1;j<chunks.length;j+=2){
 const title=labels[part][(j-1)/2]
 result.push({title,id:topicId(j),html:'<div class="caption">'+esc(chunks[j])+'</div>'+textContent(chunks[j+1])})
 }
 const ids=new Set([...s.matchAll(/^(\S+)  Q:/gm)].map(m=>m[1]))
 for(const item of result)item.html=item.html.replace(/<div class="prose">.*?<\/div>/gs,t=>t.replace(/\b[A-Z]+\d?-?\d\d\b/g,k=>ids.has(k)?'<a href="#'+(part+1)+'/'+k+'">'+k+'</a>':k))
 return result
}
const books=files.map((file,i)=>{
 part=i;fig=0
 const s=read('../'+file)
 const chapters=sections(s)
 if(fig!==visuals[i].length)throw Error(file+' '+fig)
 const n=i?(s.match(/^\S+  Q:/gm)||[]).length:6
 if(i&&chapters.map(c=>c.html).join('').split('class="qa"').length-1!==n)throw Error(file)
 return {title:titles[i],count:n,fig,chapters}
})
const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>PrepShelf · Interview playbook</title>
<style>${read('style.css')}</style></head>
<body><header><div class="bar"></div></header><main></main>
<dialog><button class="icon close" aria-label="Close diagram">✕</button><div></div></dialog>
<script>const books=${JSON.stringify(books).replaceAll('<','\\u003c')};
${read('art.js')}
${read('app.js')}</script></body></html>`
fs.writeFileSync(path.join(__dirname,'../index.html'),html)

