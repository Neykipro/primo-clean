/* ===========================================================
   Primo Clean - Script principal (GSAP, formulaire, FAQ, modales)
   =========================================================== */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = null;
const NAVH = 76;

/* NAV scroll */
const header = document.getElementById('header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 40), {passive:true});

/* Burger */
const burger = document.getElementById('burger'), mob = document.getElementById('mobileMenu');
const toggle = f => { const o = (f===undefined)? !burger.classList.contains('open') : f; burger.classList.toggle('open',o); mob.classList.toggle('open',o); burger.setAttribute('aria-expanded',o); document.body.style.overflow = o?'hidden':''; };
burger.addEventListener('click',()=>toggle());
mob.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggle(false)));

/* Before / After drag */
(() => {
  const stage=document.getElementById('baStage'), before=document.getElementById('baBefore'),
        div=document.getElementById('baDivider'), handle=document.getElementById('baHandle');
  let drag=false;
  const set=x=>{const r=stage.getBoundingClientRect();let p=(x-r.left)/r.width*100;p=Math.max(2,Math.min(98,p));before.style.width=p+'%';div.style.left=p+'%';handle.style.left=p+'%';};
  const down=()=>drag=true, up=()=>drag=false;
  const move=e=>{if(!drag)return;set((e.touches?e.touches[0]:e).clientX);};
  handle.addEventListener('mousedown',down); addEventListener('mouseup',up); addEventListener('mousemove',move);
  handle.addEventListener('touchstart',down,{passive:true}); addEventListener('touchend',up); addEventListener('touchmove',move,{passive:true});
  stage.addEventListener('click',e=>{if(e.target!==handle && !handle.contains(e.target))set(e.clientX);});
})();

/* GSAP */
if(!reduce && window.gsap){
  gsap.registerPlugin(ScrollTrigger);

  const tl = gsap.timeline({defaults:{ease:'power3.out'}});
  tl.to('#heroBg img',{scale:1,duration:2.6,ease:'power2.out'},0)
    .fromTo('#heroGlow',{opacity:0,scale:.7},{opacity:.7,scale:1,duration:1.8,ease:'power2.out'},.1)
    .fromTo('#heroEyebrow',{opacity:0,y:18,letterSpacing:'.5em'},{opacity:1,y:0,letterSpacing:'.32em',duration:.9},.35)
    .to('.hero .line span',{y:0,duration:1.1,stagger:.14,ease:'power4.out'},.5)
    .fromTo('#heroSub',{opacity:0,y:22},{opacity:1,y:0,duration:.9},'-=.55')
    .fromTo('#heroCta',{opacity:0,y:22},{opacity:1,y:0,duration:.8},'-=.5')
    .fromTo('#heroPills .hpill',{opacity:0,y:16,scale:.94},{opacity:1,y:0,scale:1,duration:.6,stagger:.1,ease:'back.out(1.6)'},'-=.35')
    .fromTo('.scroll-cue',{opacity:0},{opacity:1,duration:.8},'-=.3');
  gsap.set(['#heroPills'],{opacity:1});

  gsap.to('#heroBg img',{yPercent:16,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('#heroGlow',{yPercent:30,opacity:0,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-inner',{yPercent:-8,opacity:.5,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

  document.querySelectorAll('.count').forEach(el=>{
    const to=+el.dataset.to, dec=+(el.dataset.dec||0);
    const fmt=v=>dec?v.toFixed(dec).replace('.',','):Math.round(v).toString();
    ScrollTrigger.create({trigger:el,start:'top 92%',once:true,onEnter:()=>{
      gsap.to({v:0},{v:to,duration:1.8,ease:'power2.out',onUpdate(){el.textContent=fmt(this.targets()[0].v);}});
    }});
  });

  // Cascade d'apparition des colonnes de stats
  gsap.set('.stat',{opacity:0,y:34});
  gsap.to('.stat',{opacity:1,y:0,duration:.7,stagger:.13,ease:'power3.out',scrollTrigger:{trigger:'.strip-grid',start:'top 86%'}});

  gsap.utils.toArray('.reveal').forEach(el=>{
    gsap.to(el,{opacity:1,y:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}});
  });

  gsap.set('.svc',{opacity:0,y:40});
  gsap.to('.svc',{opacity:1,y:0,duration:.7,stagger:.1,ease:'power3.out',scrollTrigger:{trigger:'.svc-grid',start:'top 84%'}});

  ScrollTrigger.create({trigger:'#baStage',start:'top 68%',once:true,onEnter:()=>{
    const before=document.getElementById('baBefore'),div=document.getElementById('baDivider'),handle=document.getElementById('baHandle');
    gsap.fromTo(before,{width:'82%'},{width:'45%',duration:1.6,ease:'power2.inOut',onUpdate(){const w=parseFloat(before.style.width);div.style.left=w+'%';handle.style.left=w+'%';}});
  }});
} else {
  document.querySelectorAll('.reveal,.hero-fade').forEach(el=>{el.style.opacity=1;el.style.transform='none';});
  document.querySelectorAll('.hero .line span').forEach(s=>s.style.transform='none');
  document.querySelector('#heroBg img').style.transform='scale(1)';
  document.querySelectorAll('.count').forEach(el=>el.textContent=el.dataset.to.replace('.',','));
}

/* Bouton retour en haut */
(() => {
  const toTop=document.getElementById('toTop');
  if(!toTop)return;
  const onScroll=()=>toTop.classList.toggle('show',window.scrollY>620);
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();
  toTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
})();

/* FAQ accordion */
(() => {
  const items=[...document.querySelectorAll('.faq-item')];
  items.forEach(item=>{
    const q=item.querySelector('.faq-q'), a=item.querySelector('.faq-a');
    q.addEventListener('click',()=>{
      const open=item.classList.contains('open');
      items.forEach(o=>{o.classList.remove('open');o.querySelector('.faq-q').setAttribute('aria-expanded','false');o.querySelector('.faq-a').style.maxHeight=null;});
      if(!open){item.classList.add('open');q.setAttribute('aria-expanded','true');a.style.maxHeight=a.scrollHeight+'px';}
    });
  });
})();

/* ===== Config envoi formulaire ===== */
const WEB3FORMS_KEY = "f9ff9b69-dda3-4b8d-818a-b6ce011eeaff"; // clé Web3Forms — destination email des devis
const WA_NUMBER = "33761276423";
let uploadedFiles = [];

/* Photo upload */
(() => {
  const zone=document.getElementById('upload'), input=document.getElementById('fileInput'),
        prev=document.getElementById('previews'), err=document.getElementById('photos-err');
  const MAX=5, MB=5;
  const render=()=>{prev.innerHTML='';uploadedFiles.forEach((f,i)=>{const r=new FileReader();r.onload=e=>{const d=document.createElement('div');d.className='pv';d.innerHTML='<img src="'+e.target.result+'"/><button type="button" data-i="'+i+'" aria-label="Retirer">✕</button>';prev.appendChild(d);};r.readAsDataURL(f);});};
  const add=list=>{let e='';for(const f of list){if(!['image/jpeg','image/png'].includes(f.type)){e='Formats acceptés : JPG et PNG.';continue;}if(f.size>MB*1048576){e='Chaque photo doit faire moins de '+MB+' Mo.';continue;}uploadedFiles.push(f);}if(uploadedFiles.length>MAX){uploadedFiles=uploadedFiles.slice(0,MAX);e='Maximum '+MAX+' photos.';}err.textContent=e;render();};
  zone.addEventListener('click',()=>input.click());
  zone.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click();}});
  input.addEventListener('change',()=>{add([...input.files]);input.value='';});
  ['dragover','dragenter'].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();zone.classList.add('drag');}));
  ['dragleave','drop'].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();zone.classList.remove('drag');}));
  zone.addEventListener('drop',e=>add([...e.dataTransfer.files]));
  prev.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;uploadedFiles.splice(+b.dataset.i,1);err.textContent='';render();});
})();

/* Données du formulaire + lien WhatsApp pré-rempli */
function getFormData(){
  const services=[...document.querySelectorAll('input[name="service"]:checked')].map(c=>c.value);
  const type=(document.querySelector('input[name="type"]:checked')||{}).value||'Particulier';
  return {nom:document.getElementById('nom').value.trim(),tel:document.getElementById('tel').value.trim(),email:document.getElementById('email').value.trim(),desc:document.getElementById('desc').value.trim(),type:type,services:services};
}
function buildWhatsApp(d){
  const t='Bonjour Primo Clean, je souhaite un devis.\n'
    +'Nom : '+(d.nom||'-')+'\n'
    +'Profil : '+d.type+'\n'
    +'Prestation(s) : '+(d.services.join(', ')||'-')+'\n'
    +'Téléphone : '+(d.tel||'-')+'\n'
    +'Email : '+(d.email||'-')+'\n'
    +'Besoin : '+(d.desc||'-')+'\n'
    +'(je joins mes photos ici)';
  return 'https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(t);
}
document.getElementById('waBtn')?.addEventListener('click',()=>window.open(buildWhatsApp(getFormData()),'_blank'));

/* Form validation */
(() => {
  const form=document.getElementById('devisForm');
  const rules={nom:{min:2},tel:{re:/^[\d\s+\-().]{8,}$/},email:{re:/^[^\s@]+@[^\s@]+\.[^\s@]+$/},service:{group:1},desc:{min:10},rgpd:{cb:1}};
  const val=id=>{const ee=document.getElementById(id+'-err'),r=rules[id];let m='';
    if(r.group){const any=document.querySelectorAll('input[name="service"]:checked').length>0;if(!any)m='Sélectionnez au moins une prestation.';if(ee)ee.textContent=m;document.getElementById('serviceChips').classList.toggle('invalid',!!m);return !m;}
    const el=document.getElementById(id);
    if(r.cb){if(!el.checked)m='Requis pour continuer.';}
    else{const v=el.value.trim();if(!v)m='Ce champ est requis.';else if(r.min&&v.length<r.min)m='Minimum '+r.min+' caractères.';else if(r.re&&!r.re.test(v))m='Format invalide.';}
    if(ee)ee.textContent=m;el.classList.toggle('invalid',!!m);return !m;};
  ['nom','tel','email','desc','rgpd'].forEach(id=>{const el=document.getElementById(id);el.addEventListener('blur',()=>val(id));el.addEventListener('change',()=>val(id));});
  document.querySelectorAll('input[name="service"]').forEach(cb=>cb.addEventListener('change',()=>val('service')));
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(!Object.keys(rules).map(val).every(Boolean)){form.querySelector('.invalid')?.scrollIntoView({behavior:'smooth',block:'center'});return;}
    const d=getFormData();
    document.getElementById('submitText').hidden=true;document.getElementById('submitLoader').hidden=false;document.getElementById('submitBtn').disabled=true;
    // Envoi email + photos via Web3Forms (si la clé est configurée)
    if(WEB3FORMS_KEY && WEB3FORMS_KEY.indexOf('REMPLACER')===-1){
      try{
        const fd=new FormData();
        fd.append('access_key',WEB3FORMS_KEY);
        fd.append('subject','Nouvelle demande de devis — Primo Clean');
        fd.append('Profil',d.type);
        fd.append('Nom',d.nom);
        fd.append('Téléphone',d.tel);
        fd.append('Email',d.email);
        fd.append('Prestations',d.services.join(', '));
        fd.append('Besoin',d.desc);
        uploadedFiles.forEach((f,i)=>fd.append('photo_'+(i+1),f,f.name));
        await fetch('https://api.web3forms.com/submit',{method:'POST',body:fd});
      }catch(_){}
    }
    const wa=document.getElementById('waSuccess');
    if(wa) wa.href=buildWhatsApp(d);
    form.hidden=true;document.getElementById('formSuccess').hidden=false;
    document.getElementById('formSuccess').scrollIntoView({behavior:'smooth',block:'center'});
  });
})();

/* Prestation card -> devis */
(() => {
  const map={'Canapés':'Canapé','Matelas':'Matelas','Tapis':'Tapis','Fauteuils':'Fauteuil','Sièges auto':'Sièges auto','Moquette':'Moquette'};
  document.querySelectorAll('.svc').forEach(card=>{
    card.setAttribute('role','button');card.setAttribute('tabindex','0');
    const go=()=>{
      const name=card.querySelector('h3').textContent.trim();
      const opt=map[name];
      if(opt){const cb=document.querySelector('input[name="service"][value="'+opt+'"]');if(cb){cb.checked=true;}document.getElementById('serviceChips').classList.remove('invalid');document.getElementById('service-err').textContent='';}
      document.getElementById('devis').scrollIntoView({behavior:'smooth',block:'start'});
    };
    card.addEventListener('click',go);
    card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});
  });
})();

/* Modales légales */
(() => {
  const open=id=>{const m=document.getElementById(id);if(m){m.classList.add('open');document.body.style.overflow='hidden';}};
  const closeAll=()=>{document.querySelectorAll('.modal.open').forEach(m=>m.classList.remove('open'));document.body.style.overflow='';};
  document.querySelectorAll('[data-modal]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open(a.dataset.modal);}));
  document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeAll));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll();});
})();