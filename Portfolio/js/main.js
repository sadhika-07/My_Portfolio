const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const url=u=>/^(https?:|mailto:|assets\/)/.test(u)?esc(u):'#';
const a=(u,t,c='btn alt',x='')=>u?`<a class="${c}" href="${url(u)}" ${x}>${t}</a>`:'';
const map=(l,f)=>(l||[]).map(f).join('');
const chips=l=>`<div class="row">${map(l,s=>`<span class="chip">${esc(s)}</span>`)}</div>`;
const sec=(id,title,body)=>body?`<section id="${id}"><h2>${title}</h2>${body}</section>`:'';
const card=(t,body)=>`<div class="card"><h3>${esc(t)}</h3>${body}</div>`;
const detail=[['problem','Problem'],['solution','Solution'],['features','Key features'],['architecture','Architecture'],['deployment','Deployment'],['stack','Tech stack'],['evaluation','Evaluation'],['contribution','My contribution'],['limitations','Limitations']];
const details=(p,skip=[])=>map(detail,([k,l])=>p[k]?.length&&!skip.includes(k)?`<h3>${l}</h3><p>${esc([].concat(p[k]).join(k=='architecture'?' → ':', '))}</p>`:'');
const links=p=>a(p.demo,'Live demo','btn')+a(p.repo,'GitHub')+a(p.video,'Demo video');
const social=d=>a(d.github,'GH','ico','aria-label="GitHub"')+a(d.linkedin,'in','ico','aria-label="LinkedIn"')+a(d.email&&'mailto:'+d.email,'@','ico','aria-label="Email"');
const resume=(d,c)=>a(d.resume,'Download résumé',c,'download');

fetch('data/portfolio.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(render).catch(e=>{console.error(e);$('#main').innerHTML='<p class="wrap">The portfolio could not load. Run it through a local server and check that data/portfolio.json is valid.</p>'});

function render(d){
const cap=d.capstone||{},proj=d.projects||[];
const domains=[...new Set(proj.map(p=>p.domain).filter(Boolean))];
const html=`<section id="home" class="hero">${d.photo?`<img src="${url(d.photo)}" alt="Portrait of ${esc(d.name)}">`:''}<div>
<h1>${esc(d.name)}</h1><p class="role" aria-label="${esc(d.role)}"><span id="type" aria-hidden="true">${esc(d.role)}</span></p><p>${esc(d.value)}</p>
${d.available?`<span class="badge">● ${esc(d.available)}</span>`:''}
<div class="row">${a('#projects','View projects','btn')}${resume(d,'btn alt')}${social(d)}</div></div></section>
${d.highlights?.length?`<div class="wrap grid hl">${map(d.highlights,h=>`<div>✔ ${esc(h)}</div>`)}</div>`:''}
${sec('projects','Featured projects',proj.length&&`<input id="q" type="search" placeholder="Search by title, stack or keyword" aria-label="Search projects"><div class="row" id="filters">${map(['All',...domains],x=>`<button class="btn" aria-pressed="${x=='All'}">${esc(x)}</button>`)}</div><br><div class="grid" id="cards"></div>`)}
${sec('about','About me',map(d.about,p=>`<p>${esc(p)}</p>`))}
${sec('skills','Technical skills',`<div class="grid">${map(Object.entries(d.skills||{}),([k,v])=>card(k,chips(v)))}</div>`)}
${sec('capstone','Capstone: '+esc(cap.name),cap.name&&`<div class="card"><p>${esc(cap.users)}</p>${details(cap)}<div class="row">${links(cap)}</div></div>`)}
${sec('journey','Training and internships',d.journey?.length&&`<div class="time">${map(d.journey,j=>card(j.title,`<span class="badge">${esc(j.type)}</span><p>${esc(j.text)}</p>`))}</div>`)}
${sec('education','Education',d.education?.length&&`<div class="grid">${map(d.education,e=>card(e.title,`<p>${esc(e.text)}</p>`))}</div>`)}
${sec('certs','Certifications and participation',d.certifications?.length&&`<div class="grid">${map([['Certifications',d.certifications],['Participation',d.achievements]],([t,l])=>l?.length?card(t,`<ul>${map(l,x=>`<li>${esc(x)}</li>`)}</ul>`):'')}</div>`)}
${sec('blog','Blog',map(d.blog,b=>`<p>${a(b.url,esc(b.title),'')}</p>`))}
<section id="repos" hidden><h2>Latest on GitHub</h2><div class="grid"></div></section>
${sec('contact','Contact',`<form novalidate><label>Name<input name="name" autocomplete="name" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Message<textarea name="message" rows="5" required></textarea></label><button class="btn">Send message</button><p role="status"></p></form>`)}`;
$('#main').innerHTML=html;

const nav=[['home','Home'],['about','About'],['skills','Skills'],['projects','Projects'],['capstone','Capstone'],['contact','Contact']].filter(([i])=>document.getElementById(i));
$('#nav').innerHTML=`<nav aria-label="Main"><a class="logo" href="#home" aria-label="Home">${esc(d.initials)}</a><div id="links">${map(nav,([i,t])=>`<a href="#${i}">${t}</a>`)}</div>${resume(d,'btn res')}<button class="btn alt" id="theme" aria-label="Toggle dark mode">◐</button><button class="btn alt" id="menu" aria-expanded="false" aria-label="Menu">☰</button></nav>`;
$('#foot').innerHTML=`<div class="row">${social(d)}</div>© ${new Date().getFullYear()} ${esc(d.name)}. Last updated ${esc(d.lastUpdated)}.`;

const open=v=>{$('#links').classList.toggle('open',v);$('nav').classList.toggle('open',v);$('#menu').setAttribute('aria-expanded',v)};
$('#menu').onclick=()=>open(!$('#links').classList.contains('open'));
$('#links').onclick=()=>open(false);
$('#theme').onclick=()=>{const r=document.documentElement,t=r.dataset.theme=='dark'?'light':'dark';r.dataset.theme=t;try{localStorage.setItem('theme',t)}catch{}};

if(proj.length){
let dom='All';
const draw=()=>{const q=$('#q').value.toLowerCase();
const list=proj.filter(p=>(dom=='All'||p.domain==dom)&&JSON.stringify(p).toLowerCase().includes(q));
$('#cards').innerHTML=map(list,p=>`<article class="card">${p.screenshot?`<img loading="lazy" src="${url(p.screenshot)}" alt="Screenshot of ${esc(p.title)}">`:''}<h3>${esc(p.title)}</h3>${p.domain?`<span class="badge">${esc(p.domain)}</span>`:''}<p>${esc(p.problem)}</p><p>${esc(p.solution)}</p>${chips(p.stack)}<div class="row">${links(p)}${details(p,['solution','stack'])?`<button class="btn alt" data-i="${proj.indexOf(p)}">View case study</button>`:''}</div></article>`)||'<p>No projects match. Try another word or filter.</p>'};
$('#q').oninput=draw;
$('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;dom=b.textContent;$$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x==b));draw()};
$('#cards').onclick=e=>{const i=e.target.dataset.i;if(i==null)return;const m=$('#modal');m.innerHTML=`<h2 id="mt">${esc(proj[i].title)}</h2>${details(proj[i])}<form method="dialog"><button class="btn">Close</button></form>`;m.showModal()};
draw()}

const f=$('#contact form');
f.onsubmit=async e=>{e.preventDefault();const s=f.querySelector('[role=status]'),v=Object.fromEntries(new FormData(f));
if(!v.name.trim()||!v.message.trim()||!f.email.validity.valid||!v.email){s.textContent='Enter your name, a valid email and a message.';return}
if(d.formspree){try{const r=await fetch(d.formspree,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;s.textContent='Message sent. Thank you.';f.reset()}catch{s.textContent='Message not sent. Please email '+d.email}}
else{location.href=`mailto:${d.email}?subject=${encodeURIComponent('Portfolio message from '+v.name)}&body=${encodeURIComponent(v.message+'\n\n'+v.email)}`;s.textContent='Your email app should open. Press send there to finish.'}};

if(!matchMedia('(prefers-reduced-motion:reduce)').matches){let n=0;const t=setInterval(()=>{$('#type').textContent=d.role.slice(0,++n);if(n>=d.role.length)clearInterval(t)},90);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:0});$$('main section:not(.hero)').forEach(s=>{s.classList.add('js-reveal');io.observe(s)})}
const spy=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&$$('#links a').forEach(l=>l.classList.toggle('on',l.hash=='#'+e.target.id))),{rootMargin:'-40% 0px -55%'});
$$('main section').forEach(s=>spy.observe(s));
addEventListener('scroll',()=>$('#top').hidden=scrollY<500);$('#top').onclick=()=>scrollTo(0,0);

const user=d.github?.split('github.com/')[1]?.replace(/\/.*/,'');
if(user)fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=20`).then(r=>r.ok?r.json():[]).then(l=>{l=l.filter(r=>!r.fork).slice(0,6);if(!l.length)return;$('#repos .grid').innerHTML=map(l,r=>card(r.name,`<p>${esc(r.description)}</p><p>★ ${r.stargazers_count} ${esc(r.language)}</p>${a(r.html_url,'View code')}`));$('#repos').hidden=false}).catch(()=>{})
}
