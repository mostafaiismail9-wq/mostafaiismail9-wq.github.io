const D=window.DATA,$=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
$('logo').textContent=D.shortName||D.name.split(' ').slice(0,2).join(' ');
$('role').textContent=D.title;$('headline').textContent=D.name;$('intro').innerHTML=`<strong style="color:var(--text);font-weight:500">${esc(D.headline)}</strong> ${esc(D.intro)}`;
$('cv').href=D.cv;$('photo').src=D.photo;
const ICON={li:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.16-.02-2.64-1.61-2.64-1.61 0-1.86 1.26-1.86 2.56v4.92h-4z"/></svg>',
gh:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
mail:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h20v14H2zm2 2v.4l8 5.2 8-5.2V7zm16 2.8-8 5.2-8-5.2V17h16z"/></svg>'};
$('social').innerHTML=[`<a href="${esc(D.linkedin)}" target="_blank" rel="noopener">${ICON.li}LinkedIn</a>`,
D.github?`<a href="${esc(D.github)}" target="_blank" rel="noopener">${ICON.gh}GitHub</a>`:'',
`<a href="mailto:${esc(D.email)}">${ICON.mail}Email</a>`].join('');
$('openTo').innerHTML=(D.openTo||[]).map(i=>`<li>${esc(i)}</li>`).join('');
$('aboutText').innerHTML=D.about.map(p=>`<p>${esc(p)}</p>`).join('');
$('skillGrid').innerHTML=D.skills.map(g=>`<div class="card"><h3>${esc(g.group)}</h3><ul class="chips">${g.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`).join('');
const chips=t=>`<ul class="chips">${t.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`;
const art=p=>`<div class="art">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy">`:esc(p.title.split(' ').map(w=>w[0]).slice(0,2).join(''))}</div>`;
const links=p=>{const l=[];if(p.github)l.push(`<a class="btn" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>`);if(p.demo)l.push(`<a class="btn" href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo</a>`);
return l.length?`<div class="links">${l.join('')}</div>`:''};
const pts=a=>a&&a.length?`<ul class="pts">${a.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`:'';
const f=D.projects.find(p=>p.featured);
if(f)$('featured').innerHTML=`<article class="card feat">${art(f)}<div class="body"><span class="tag">${esc(f.tag||'Featured')}</span><h3>${esc(f.title)}</h3><p>${esc(f.desc)}</p><div style="margin:14px 0">${pts(f.features)}</div>${chips(f.tech)}${links(f)}</div></article>`;
$('projGrid').innerHTML=D.projects.filter(p=>!p.featured).map(p=>`<article class="card proj">${art(p)}<div class="body">${p.tag?`<span class="tag">${esc(p.tag)}</span>`:''}<h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>${pts(p.features)}${chips(p.tech)}${links(p)}</div></article>`).join('');
$('expList').innerHTML=(D.experience||[]).map(x=>`<article class="card job"><div class="row"><h3>${esc(x.role)}</h3><span class="date">${esc(x.date)}</span></div><p>${esc(x.org)} · ${esc(x.place)}</p>${pts(x.points)}</article>`).join('');
const e=D.education;
$('eduCard').innerHTML=`<div class="row"><h3>${esc(e.school)}</h3><span class="date">${esc(e.years)}</span></div><p>${esc(e.major)} · ${esc(e.faculty)}</p><p>${esc(e.graduation)}</p><p>${esc(e.project)}</p>${chips(e.coursework||[])}`;
$('trainGrid').innerHTML=D.training.map(t=>`<article class="card cert ${t.img?'':'nopic'}">${t.img?`<button type="button" data-img="${esc(t.img)}" data-alt="${esc(t.title)} certificate" aria-label="View ${esc(t.title)} certificate"><img src="${esc(t.img)}" alt="" loading="lazy"></button>`:''}<div class="body"><h3>${esc(t.title)}</h3><p>${esc(t.org)}</p>${t.date?`<p>${esc(t.date)}</p>`:''}<p>${esc(t.detail)}</p></div></article>`).join('');
$('trainGrid').addEventListener('click',ev=>{const b=ev.target.closest('button[data-img]');if(b){$('dimg').src=b.dataset.img;$('dimg').alt=b.dataset.alt;$('dlg').showModal()}});
$('dlg').addEventListener('click',()=>$('dlg').close());
$('clist').innerHTML=[['Email',`<a href="mailto:${esc(D.email)}">${esc(D.email)}</a>`],['LinkedIn',`<a href="${esc(D.linkedin)}" target="_blank" rel="noopener">linkedin.com/in/mostafa-ismail9</a>`],
['GitHub',D.github?`<a href="${esc(D.github)}" target="_blank" rel="noopener">${esc(D.github.replace('https://',''))}</a>`:'Coming soon'],['Location',esc(D.location)]].map(([k,v])=>`<li><span>${k}</span>${v}</li>`).join('');
$('foot').textContent=`© ${new Date().getFullYear()} ${D.name}`;
// theme
const root=document.documentElement,saved=(()=>{try{return localStorage.getItem('theme')}catch(_){}})();
const setT=t=>{root.dataset.theme=t;$('theme').textContent=t==='dark'?'Light':'Dark';try{localStorage.setItem('theme',t)}catch(_){}};
setT(saved||'dark');$('theme').onclick=()=>setT(root.dataset.theme==='dark'?'light':'dark');
// mobile menu
$('menu').onclick=()=>{const o=$('links').classList.toggle('open');$('menu').setAttribute('aria-expanded',o)};
$('links').onclick=()=>{$('links').classList.remove('open');$('menu').setAttribute('aria-expanded',false)};
// highlight the nav link of the section in view
if('IntersectionObserver' in window){const navA=[...$('links').querySelectorAll('a')];
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)navA.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
navA.forEach(a=>{const s=document.querySelector(a.getAttribute('href'));if(s)io.observe(s)})}
// waveform (sound motif for Smart Alert Watch)
(()=>{const s=$('wave'),N=90,still=matchMedia('(prefers-reduced-motion:reduce)').matches;let t=0;
const bars=[];for(let i=0;i<N;i++){const r=document.createElementNS('http://www.w3.org/2000/svg','rect');r.setAttribute('x',i*(1200/N)+3);r.setAttribute('width',1200/N-6);r.setAttribute('rx',3);r.setAttribute('fill','var(--accent2)');s.appendChild(r);bars.push(r)}
const draw=()=>{bars.forEach((r,i)=>{const h=14+70*Math.abs(Math.sin(i*.21+t)*Math.sin(i*.07-t*.6))*(.4+.6*Math.sin(i/N*Math.PI));r.setAttribute('y',200-h);r.setAttribute('height',h)})};
draw();if(!still){(function loop(){t+=.015;draw();requestAnimationFrame(loop)})()}})();
// contact form
$('form').addEventListener('submit',async ev=>{ev.preventDefault();const fm=ev.target,st=$('status'),d=Object.fromEntries(new FormData(fm));
if(d._gotcha)return;
if(!d.name||!d.subject||!d.message||!/^\S+@\S+\.\S+$/.test(d.email||'')){st.textContent='Please fill in every field with a valid email address.';return}
if(!D.formEndpoint){location.href=`mailto:${D.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message+'\n\n'+d.name+' ('+d.email+')')}`;st.textContent='Your email app should open with the message ready to send.';return}
st.textContent='Sending…';
try{const r=await fetch(D.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});
if(r.ok){fm.reset();st.textContent='Message sent. Thank you, I will reply by email.'}else throw 0}catch(_){st.textContent='The message could not be sent. Please email '+D.email+' directly.'}});
