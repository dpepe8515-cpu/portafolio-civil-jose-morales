(function(){
  var html='<div class="ind-in"><h2>Indicadores<br>profesionales</h2><div class="ind-card grande"><b>+6</b><span>años de experiencia laboral</span></div><div class="ind-card "><b>7</b><span>proyectos documentados</span></div><div class="ind-card "><b>9</b><span>etapas en la trayectoria, desde 2016</span></div><div class="ind-card "><b>11</b><span>salas de cine en Multicines Mall del Río</span></div><h3>Dominio por especialidad</h3><p>Autoevaluación en una escala de 1 a 4.</p><ul><li><span>Residencia de obra</span><span class="ind-bar" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></span><b>4<small>/4</small></b></li><li><span>Planillaje</span><span class="ind-bar" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span><b>3<small>/4</small></b></li><li><span>Inspección de obra</span><span class="ind-bar" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span><b>3<small>/4</small></b></li><li><span>Postventa</span><span class="ind-bar" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span><b>3<small>/4</small></b></li><li><span>Coordinación</span><span class="ind-bar" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span><b>3<small>/4</small></b></li></ul><h3>Capacidades técnicas</h3><div class="ind-card cap"><strong>Domina</strong><span>AutoCAD · SAP2000 · GEO5 · Panacea · Excel</span></div><div class="ind-card cap"><strong>Maneja</strong><span>CivilCAD · Project · SAP</span></div><div class="ind-card cap"><strong>Conoce</strong><span>ETABS</span></div><p>También: fiscalización y presupuestos de obra.</p></div>',n=0;
  var t=setInterval(function(){
    var sec=document.getElementById('habilidades');
    if(sec){clearInterval(t);if(document.getElementById('indicadores'))return;var d=document.createElement('section');d.id='indicadores';d.setAttribute('data-cover','');d.innerHTML=html;sec.parentNode.insertBefore(d,sec);setTimeout(function(){dispatchEvent(new Event('resize'))},300)}
    else if(++n>100)clearInterval(t);
  },200);
})();
;
(function(){function f(){document.documentElement.classList.toggle('arriba',scrollY<innerHeight*.6)}addEventListener('scroll',f,{passive:true});f()})();
;
(function(){
  function pintar(){
    document.querySelectorAll('h1,h2').forEach(function(h){
      if(h.classList.contains('t-azul')||h.classList.contains('t-marino'))return;
      var c=getComputedStyle(h).color.match(/[\d.]+/g);if(!c)return;
      h.classList.add(.3*c[0]+.6*c[1]+.1*c[2]>128?'t-azul':'t-marino');
    });
  }
  pintar();var n=0,t=setInterval(function(){pintar();if(++n>12)clearInterval(t)},400);
})();
;
(function(){var html='<article class="work"><div class="shot"><img alt="Imagen de Jardines de Parque Magno" decoding="async" style="object-position:75% 50%" src="/assets/img/work-jardines.8a705bae.webp" width="900" height="437" loading="lazy" decoding="async"></div><h3>Jardines de Parque Magno</h3><p><strong>Residente de postventas.</strong> Samborondón.</p></article><article class="work"><div class="shot"><img alt="Imagen de Áreas sociales, urbanización Paseo del Sol" decoding="async" style="object-position:50% 50%" src="/assets/img/work-paseo.5f534f3e.webp" width="496" height="403" loading="lazy" decoding="async"></div><h3>Áreas sociales, urbanización Paseo del Sol</h3><p><strong>Residente de obra.</strong> Chongón.</p></article><article class="work"><div class="shot"><img alt="Imagen de SFTower" decoding="async" style="object-position:50% 30%" src="/assets/img/work-sftower.f041e1a0.webp" width="552" height="670" loading="lazy" decoding="async"></div><h3>SFTower</h3><p><strong>Especialista de postventas y proyectos.</strong> </p></article><article class="work"><div class="shot"><img alt="Imagen de Torre Millenium" decoding="async" style="object-position:50% 50%" src="/assets/img/work-millenium.306d13bb.webp" width="600" height="400" loading="lazy" decoding="async"></div><h3>Torre Millenium</h3><p><strong>Ingeniero de proyectos.</strong> </p></article>',n=0,t=setInterval(function(){var g=document.querySelector("#proyectos .gallery");if(g){clearInterval(t);var d=document.createElement("div");d.className="mas-proyectos",d.innerHTML=html,g.parentNode.insertBefore(d,g.nextSibling),setTimeout(function(){dispatchEvent(new Event("resize"))},300)}else++n>100&&clearInterval(t)},200)})();
;
(function(){
  var original=Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView=function(o){
    if(o&&typeof o==='object'&&o.behavior==='smooth')o=Object.assign({},o,{behavior:'instant'});
    return original.call(this,o);
  };
  var vista=new IntersectionObserver(function(l){l.forEach(function(e){e.target.classList.toggle('fuera',!e.isIntersecting)})},{rootMargin:'100px'});
  var seen=new WeakSet(),n=0,t=setInterval(function(){
    var l=document.querySelectorAll('.hob,.actions,.ind-card');
    l.forEach(function(e){if(!seen.has(e)){seen.add(e);vista.observe(e)}});
    if(++n>12)clearInterval(t);
  },400);
})();
;
(function(){var html='<h2>Hobbies</h2><div class="hob-grid"><article class="hob"><img class="hob-art" alt="" src="/assets/img/hobby-folklore.10901a09.webp" width="560" height="316" loading="lazy" decoding="async"><h3>Canal de <span>folklore e historia</span></h3><a class="hob-qr" href="https://youtube.com/@pepegrilloelcazamitos?si=lb-aNmVt3DEI2CdV" target="_blank" rel="noopener noreferrer"><img alt="Código QR del canal de folklore e historia" src="/assets/img/hobby-folklore-qr.6fb87173.webp" width="312" height="312" loading="lazy" decoding="async"></a><p>Escanea el código o toca el botón</p><a class="hob-btn" href="https://youtube.com/@pepegrilloelcazamitos?si=lb-aNmVt3DEI2CdV" target="_blank" rel="noopener noreferrer">▶ Ver canal en YouTube ↗</a></article><article class="hob"><img class="hob-art" alt="" src="/assets/img/hobby-ing.b2808f96.webp" width="564" height="310" loading="lazy" decoding="async"><h3>Canal de <span>ingeniería</span></h3><a class="hob-qr" href="https://youtube.com/@josefranciscomoralespizco?si=O-bFITPrzdVcooYT" target="_blank" rel="noopener noreferrer"><img alt="Código QR del canal de ingeniería" src="/assets/img/hobby-ing-qr.f72c4133.webp" width="344" height="344" loading="lazy" decoding="async"></a><p>Escanea el código o toca el botón</p><a class="hob-btn" href="https://youtube.com/@josefranciscomoralespizco?si=O-bFITPrzdVcooYT" target="_blank" rel="noopener noreferrer">▶ Ver canal en YouTube ↗</a></article></div>',n=0,t=setInterval(function(){var c=document.querySelector("section.contact");if(c){clearInterval(t);var d=document.createElement("section");d.id="hobbies",d.setAttribute("data-cover",""),d.innerHTML=html,c.parentNode.insertBefore(d,c),setTimeout(function(){dispatchEvent(new Event("resize"))},300)}else++n>100&&clearInterval(t)},200);function menu(){document.querySelectorAll("nav").forEach(function(nav){var c=nav.querySelector('a[href="#contacto"]');if(!(!c||nav.querySelector('a[href="#hobbies"]'))){var a=document.createElement("a");a.href="#hobbies",a.textContent="Hobbies",a.addEventListener("click",function(e){if(e.preventDefault(),nav.id==="menu"){var b=document.querySelector("header button");b&&b.click()}setTimeout(function(){var h=document.getElementById("hobbies");h&&h.scrollIntoView({behavior:"smooth"})},450)}),nav.insertBefore(a,c)}})}new MutationObserver(menu).observe(document.body,{childList:!0,subtree:!0}),menu()})();
;
(function(){var tick=0,h=null,last=null;addEventListener('scroll',function(){if(tick)return;tick=requestAnimationFrame(function(){tick=0;if(!h)h=document.getElementById('habilidades');if(!h)return;var r=h.getBoundingClientRect(),v=r.top<innerHeight*.5&&r.bottom>innerHeight*.5;if(v!==last){last=v;document.documentElement.classList.toggle('en-hab',v)}})},{passive:true})})()
;
(function(){
  var TOTAL=6,i=0,reloj=null,visible=false,x0=null;
  var quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.__areas=0;
  function mostrar(n){
    var t=document.querySelector('#areas .track');if(!t)return;
    var p=t.querySelectorAll('.panel');if(!p.length)return;
    i=(n+p.length)%p.length;
    window.__areas=i/(p.length-1);
    var x=Math.min(p[i].offsetLeft-p[0].offsetLeft,Math.max(0,t.scrollWidth-innerWidth));
    t.style.setProperty('transform','translateX('+(-x)+'px)','important');
    p.forEach(function(e,k){e.classList.toggle('activo',k===i)});
    document.querySelectorAll('.puntos button').forEach(function(b,k){b.setAttribute('aria-current',k===i)});
  }
  function andar(){clearInterval(reloj);if(visible&&!quieto&&!document.hidden)reloj=setInterval(function(){mostrar(i+1)},2600)}
  var intento=setInterval(function(){
    var s=document.getElementById('areas');if(!s||!s.querySelector('.panel'))return;
    clearInterval(intento);
    if(quieto)return;
    var d=document.createElement('div');d.className='puntos';
    for(var k=0;k<TOTAL;k++){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Área '+(k+1)+' de '+TOTAL);(function(k){b.onclick=function(e){e.stopPropagation();mostrar(k);andar()}})(k);d.appendChild(b)}
    s.querySelector('.sticky-view').appendChild(d);
    mostrar(0);
    s.addEventListener('click',function(){mostrar(i+1);andar()});
    s.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    s.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50){mostrar(i+(dx<0?1:-1));andar()}},{passive:true});
    new IntersectionObserver(function(l){
      var v=l[l.length-1].intersectionRatio>=.45;
      if(v===visible)return;visible=v;
      if(v)mostrar(0);
      andar();
    },{threshold:[0,.45,.8]}).observe(s);
    document.addEventListener('visibilitychange',andar);
    addEventListener('resize',function(){mostrar(i)});
  },300);
})();
;
/* li.step observer upgraded below */
;
window.I18N={"t": {"Saltar al contenido": "Skip to content", "Ingeniero Civil": "Civil Engineer", "Del plano a la obra": "From plan to site", "Perfil": "Profile", "Trayectoria": "Career", "Áreas": "Areas", "Habilidades": "Skills", "Formación": "Education", "Proyectos": "Projects", "Contacto": "Contact", "Transformando proyectos en resultados.": "Turning projects into results.", "Construyendo soluciones con visión técnica y estratégica.": "Building solutions with technical and strategic vision.", "Experiencia en residencia de obra, fiscalización, presupuestos, planillaje y postventa de proyectos.": "Experience in site management, construction supervision, budgeting, progress billing and project after-sales.", "Descargar hoja de vida": "Download résumé", "Contactar": "Get in touch", "Del plano a la obra.": "From plan to built work.", "Planta y cotas": "Floor plan and dimensions", "Modelo alámbrico": "Wireframe model", "Estructura": "Structure", "Edificio": "Building", "Modelo ilustrativo.": "Illustrative model.", "Del cronograma a la última novedad resuelta.": "From schedule to the last issue resolved.", "Ingeniero Civil con experiencia en residencia y administración de obras, fiscalización, control de trabajos, presupuestos y planillaje. Experiencia en postventa de proyectos, coordinación y seguimiento de requerimientos, con orientación al servicio y solución de novedades técnicas.": "Civil Engineer experienced in site management and works administration, construction supervision, work control, budgeting and progress billing. Experience in project after-sales, coordination and follow-up of requests, with a service mindset and a focus on solving technical issues.", "Una trayectoria construida nivel por nivel.": "A career built level by level.", "De obrero de planta en 2016 a especialista de postventa de proyectos.": "From plant worker in 2016 to project after-sales specialist.", "Obrero de planta": "Plant worker", "Planta baja": "Ground floor", "Ministerio de Transporte y Obras Públicas": "Ministry of Transport and Public Works", "Prácticas preprofesionales – Asistente Técnico Vial": "Internship – Road Technical Assistant", "Residente de Obras y Acabados": "Site Engineer, Works and Finishes", "Planillero – Residente de Obras": "Billing Officer – Site Engineer", "Residente de Obras – Planillador": "Site Engineer – Progress Billing", "Inspector de Obra": "Construction Inspector", "Residente de Obras": "Site Engineer", "Coordinador de Servicios Generales": "General Services Coordinator", "2026–Actualidad": "2026–Present", "Especialista de Postventa de Proyectos": "Project After-Sales Specialist", "Áreas de experiencia": "Areas of expertise", "Postventa de proyectos": "Project after-sales", "Seguimiento de requerimientos y solución de novedades técnicas.": "Follow-up of requests and resolution of technical issues.", "Residencia de obra": "Site management", "Residencia y administración de obras.": "Site management and works administration.", "Fiscalización": "Construction supervision", "Control y verificación de trabajos.": "Control and verification of works.", "Presupuestos": "Budgeting", "Presupuestos de obra.": "Construction budgets.", "Planillaje": "Progress billing", "Planillaje de trabajos ejecutados.": "Billing of completed works.", "Coordinación": "Coordination", "Coordinación con orientación al servicio.": "Service-oriented coordination.", "Indicadores": "Key figures", "profesionales": "professional", "años de experiencia laboral": "years of work experience", "proyectos documentados": "documented projects", "etapas en la trayectoria, desde 2016": "career stages since 2016", "salas de cine en Multicines Mall del Río": "cinema screens at Multicines Mall del Río", "Dominio por especialidad": "Proficiency by specialty", "Autoevaluación en una escala de 1 a 4.": "Self-assessment on a scale of 1 to 4.", "Inspección de obra": "Site inspection", "Postventa": "After-sales", "Capacidades técnicas": "Technical capabilities", "Domina": "Proficient", "Maneja": "Working knowledge", "Conoce": "Familiar", "También: fiscalización y presupuestos de obra.": "Also: construction supervision and budgets.", "Habilidades técnicas": "Technical skills", "Formación académica": "Academic background", "En curso": "In progress", "Maestría en Gestión de Proyectos": "Master’s in Project Management", "Universidad Casa Grande": "Casa Grande University", "Universidad Estatal de Guayaquil": "State University of Guayaquil", "Bachiller Físico-Matemático": "High school diploma, Physics and Mathematics", "Prevención de Riesgos Laborales": "Occupational Risk Prevention", "Construcción y Obras Públicas. Certificado de competencias laborales del Ministerio del Trabajo del Ecuador.": "Construction and Public Works. Certificate of labor competencies from Ecuador’s Ministry of Labor.", "Hoy": "Today", "Vigente": "Valid", "Vencida": "Expired", "Seminario SAP 2000: elementos estructurales de hormigón y metálicos": "SAP 2000 seminar: concrete and steel structural elements", "UG-EP, Universidad de Guayaquil. 40 horas, 2017.": "UG-EP, University of Guayaquil. 40 hours, 2017.", "Título de Ingeniero Civil registrado en SENESCYT": "Civil Engineering degree registered with SENESCYT", "Registro de 2020.": "Registered in 2020.", "Documentos de respaldo disponibles a solicitud.": "Supporting documents available on request.", "Proyectos y experiencias documentadas": "Documented projects and experience", "Construcción de 11 salas de cine": "Construction of 11 cinema screens", "Guayaquil. Intervención con PMJ Arquitectos.": "Guayaquil. Participation with PMJ Arquitectos.", "Proyecto Suzuki-Sedemi": "Suzuki-Sedemi project", "Infraestructura vial": "Road infrastructure", "Diseño vial, campamento km 12.5 vía Daule, Guayas, 2018.": "Road design, camp at km 12.5 of the Daule road, Guayas, 2018.", "Residente de postventas.": "After-sales resident engineer.", "Áreas sociales, urbanización Paseo del Sol": "Common areas, Paseo del Sol development", "Residente de obra.": "Site engineer.", "Especialista de postventas y proyectos.": "After-sales and projects specialist.", "Torre Millenium": "Millenium Tower", "Ingeniero de proyectos.": "Project engineer.", "Canal de": "Channel:", "folklore e historia": "folklore and history", "ingeniería": "engineering", "Escanea el código o toca el botón": "Scan the code or tap the button", "▶ Ver canal en YouTube ↗": "▶ Watch channel on YouTube ↗", "Hablemos de nuevos proyectos y oportunidades profesionales.": "Let’s discuss new projects and professional opportunities.", "Escribir por WhatsApp": "Message on WhatsApp", "Descargar CV en PDF": "Download CV (PDF, Spanish)", "Ir al inicio": "Back to top", "Principal": "Main", "Abrir menú": "Open menu", "Cerrar menú": "Close menu", "Retrato del Ing. Jose Francisco Morales Pizco": "Portrait of engineer Jose Francisco Morales Pizco", "Fotografía de Multicines Mall del Río": "Photo of Multicines Mall del Río", "Fotografía de Proyecto Suzuki-Sedemi": "Photo of the Suzuki-Sedemi project", "Fotografía de Infraestructura vial": "Photo of road infrastructure", "Imagen de Jardines de Parque Magno": "Image of Jardines de Parque Magno", "Imagen de Áreas sociales, urbanización Paseo del Sol": "Image of common areas, Paseo del Sol development", "Imagen de SFTower": "Image of SFTower", "Imagen de Torre Millenium": "Image of Millenium Tower", "Código QR del canal de folklore e historia": "QR code for the folklore and history channel", "Código QR del canal de ingeniería": "QR code for the engineering channel", "Perfil de LinkedIn de José Morales con código QR": "José Morales’s LinkedIn profile with QR code"}, "m": {"es": ["José Francisco Morales Pizco | Ingeniero Civil en Guayaquil", "Ingeniero Civil en Guayaquil, Ecuador, con más de 6 años de experiencia laboral en residencia de obra, fiscalización, presupuestos y postventa de proyectos.", "ingeniero civil Ecuador, ingeniero civil Guayaquil, construcción, residencia de obra, fiscalización, administración de proyectos, presupuestos, planillaje"], "en": ["José Francisco Morales Pizco | Civil Engineer in Guayaquil, Ecuador", "Civil Engineer in Guayaquil, Ecuador, with over 6 years of work experience in site management, construction supervision, budgeting and project after-sales.", "civil engineer Ecuador, civil engineer Guayaquil, construction, site management, construction supervision, project administration, budgeting"]}};
(function(){
I18N.t["Ver proyectos"]="View projects";var T=I18N.t,lang=pick(),A=['aria-label','alt','title'];
function pick(){var q=new URLSearchParams(location.search).get('lang'),x;try{x=localStorage.getItem('lang')}catch(e){}var l=q||x||(/^en/i.test(navigator.language)?'en':'es');return l==='en'?'en':'es'}
function tr(v){var k=v.trim().replace(/\s+/g,' ');if(lang!=='en'||!k)return v;
 var e=T[k]||k.replace(/^Nivel (\d)$/,'Level $1').replace(/^Área (\d) de (\d)$/,'Area $1 of $2').replace(/^Guayaquil, (2024)\.$/,'Guayaquil, $1.');
 return e===k?v:v.replace(v.trim(),e)}
function keep(o,key,cur,set){var m=o['_'+key];if(!m||m.out!==cur)m=o['_'+key]={es:cur};m.out=tr(m.es);if(m.out!==cur)set(m.out)}
function split(sr){var box=sr.nextElementSibling;if(!box)return;var w=box.querySelectorAll('.word');if(!w.length)return;
 if(!sr._es)sr._es=sr.textContent;var t=tr(sr._es),parts=t.split(' ');if(sr.textContent!==t)sr.textContent=t;
 w.forEach(function(x,i){var v=i===w.length-1?parts.slice(i).join(' '):parts[i]||'';if(x.textContent!==v)x.textContent=v})}
var busy;
function apply(){busy=0;
 var walker=document.createTreeWalker(document.body,4),n;
 while((n=walker.nextNode())){var p=n.parentElement;if(p.closest('script,style,.lang,.word,h1 [aria-hidden],.exp-card'))continue;
  if(p.matches('.sr')&&p.nextElementSibling&&p.nextElementSibling.querySelector('.word'))continue;
  keep(n,'t',n.data,function(v){n.data=v})}
 document.querySelectorAll('[aria-label],[alt],[title]').forEach(function(e){if(e.closest('.lang'))return;A.forEach(function(a){var c=e.getAttribute(a);if(c)keep(e,a,c,function(v){e.setAttribute(a,v)})})});
 document.querySelectorAll('.sr').forEach(split);
 document.querySelectorAll('.lang a').forEach(function(a){a.dataset.l===lang?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}
function set(l){lang=l;document.documentElement.lang=l;var m=I18N.m[l];document.title=m[0];
 var d=document.querySelector('meta[name=description]');if(d)d.content=m[1];
 var c=document.querySelector('link[rel=canonical]');if(c)c.href='https://portafolio-civil-jose-morales.vercel.app/'+(l==='en'&&/[?&]lang=en/.test(location.search)?'?lang=en':'');apply()}
document.querySelector('.lang').addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();
 try{localStorage.setItem('lang',a.dataset.l)}catch(x){}history.pushState(null,'','?lang='+a.dataset.l+location.hash);set(a.dataset.l)});
addEventListener('popstate',function(){var l=pick();if(l!==lang)set(l)});
new MutationObserver(function(){if(!busy){busy=1;requestAnimationFrame(apply)}}).observe(document.body,{subtree:true,childList:true,characterData:true});
set(lang)})();
;
(function(){var a=document.querySelector('.wa');function u(){a.href='https://wa.me/593993833835?text='+encodeURIComponent(document.documentElement.lang==='en'?'Hello José, I saw your portfolio and would like to get in touch.':'Hola Ing. José Morales, vi su portafolio y deseo contactarlo.')}u();new MutationObserver(u).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})})()
;
(function(){
  function montar(){
    var h=document.getElementById('inicio'),t=h&&h.querySelector('.hero-copy h1');
    if(!t||document.getElementById('vpres'))return;
    var c=document.createElement('div');c.id='vpres';
    c.innerHTML='<video src="presentacion.mp4" preload="metadata" playsinline></video><button type="button"></button>';
    var v=c.firstChild,b=c.lastChild;
    function idioma(){var en=(document.documentElement.lang||'').indexOf('en')===0;b.textContent=en?'▶ Watch presentation':'▶ Ver presentación';v.setAttribute('aria-label',en?'Presentation video':'Video de presentación')}
    idioma();new MutationObserver(idioma).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    function play(){v.controls=true;var p=v.play();if(p)p.catch(function(){b.hidden=false})}
    b.addEventListener('click',play);
    v.addEventListener('click',function(){if(!v.controls)play()});
    v.addEventListener('play',function(){b.hidden=true});
    v.addEventListener('ended',function(){v.controls=false;v.load();b.hidden=false});
    t.parentNode.insertBefore(c,t.nextSibling);
    setTimeout(function(){dispatchEvent(new Event('resize'))},100);
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){if(!e[0].isIntersecting&&!v.paused&&!document.fullscreenElement)v.pause()},{threshold:.2}).observe(c);
  }
  if(document.readyState==='complete')setTimeout(montar,300);else addEventListener('load',function(){setTimeout(montar,300)});
})();
;
(function(){
  var CARTA_URL='/Carta-de-Motivacion-Jose-Francisco-Morales.pdf';
  var CARTA_FILE='Carta-de-Motivacion-Jose-Francisco-Morales.pdf';
  var SVG_DOC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="m9.5 15.5 2.5 2.5 2.5-2.5"/></svg>';
  var dlTimer=null,hideTimer=null,toastEl=null;

  function esEn(){return (document.documentElement.lang||'').indexOf('en')===0}

  function descargarCarta(){
    var link=document.createElement('a');
    link.href=CARTA_URL;
    link.download=CARTA_FILE;
    link.style.display='none';
    document.body.appendChild(link);
    link.click();
    setTimeout(function(){if(link.parentNode)link.parentNode.removeChild(link)},250);
  }

  function asegurarToast(){
    if(toastEl)return toastEl;
    var el=document.createElement('div');
    el.id='dl-toast';
    el.setAttribute('role','status');
    el.setAttribute('aria-live','polite');
    el.innerHTML='<span class="dl-msg"></span><a class="dl-fallback" href="'+CARTA_URL+'" download="'+CARTA_FILE+'"></a><button type="button" aria-label="Cerrar">&times;</button>';
    el.querySelector('button').addEventListener('click',function(){
      clearTimeout(hideTimer);
      el.classList.remove('show');
    });
    document.body.appendChild(el);
    toastEl=el;
    actualizarIdioma();
    return el;
  }

  function mostrarToast(){
    var el=asegurarToast();
    actualizarIdioma();
    el.classList.add('show');
    clearTimeout(hideTimer);
    hideTimer=setTimeout(function(){el.classList.remove('show')},10000);
  }

  function actualizarIdioma(){
    var en=esEn();
    document.querySelectorAll('.carta-extra').forEach(function(box){
      var note=box.querySelector('.carta-note');
      var txt=box.querySelector('.carta-link-text');
      var n=en?'Downloading the CV also downloads the letter.':'Al descargar el CV también se descarga la carta.';
      var t=en?'Motivation letter (PDF)':'Carta de motivación (PDF)';
      if(note&&note.textContent!==n)note.textContent=n;
      if(txt&&txt.textContent!==t)txt.textContent=t;
    });
    if(toastEl){
      var msg=toastEl.querySelector('.dl-msg');
      var fb=toastEl.querySelector('.dl-fallback');
      var btn=toastEl.querySelector('button');
      var m=en?'Downloading CV and Motivation Letter…':'Descargando Hoja de Vida y Carta de Motivación…';
      var f=en?'Download letter':'Descargar carta';
      var b=en?'Close':'Cerrar';
      if(msg&&msg.textContent!==m)msg.textContent=m;
      if(fb&&fb.textContent!==f)fb.textContent=f;
      if(btn&&btn.getAttribute('aria-label')!==b)btn.setAttribute('aria-label',b);
    }
  }

  function insertarExtras(){
    var ok=true;
    ['#inicio .actions','#contacto .actions'].forEach(function(sel){
      var actions=document.querySelector(sel);
      if(!actions){ok=false;return}
      var next=actions.nextElementSibling;
      if(next&&next.classList&&next.classList.contains('carta-extra'))return;
      var box=document.createElement('div');
      box.className='carta-extra';
      box.innerHTML='<span class="carta-note"></span><a class="carta-link" href="'+CARTA_URL+'" download="'+CARTA_FILE+'">'+SVG_DOC+'<span class="carta-link-text"></span></a>';
      actions.parentNode.insertBefore(box,actions.nextSibling);
    });
    actualizarIdioma();
    return ok;
  }

  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest&&e.target.closest('a[href*="CV-Jose-Francisco-Morales.pdf"]');
    if(!a)return;
    clearTimeout(dlTimer);
    dlTimer=setTimeout(descargarCarta,500);
    mostrarToast();
  });

  var intentos=0;
  function iniciar(){
    if(!insertarExtras()&&intentos++<20)setTimeout(iniciar,250);
  }
  if(document.readyState==='complete')setTimeout(iniciar,350);
  else addEventListener('load',function(){setTimeout(iniciar,350)});

  new MutationObserver(actualizarIdioma).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
;
(function(){
  var EXPERIENCIAS_DATA=[
    {
      id:'granfinpac',
      periodo:'2016–2017',
      nivelEs:'Planta baja',
      nivelEn:'Ground floor',
      empresaEs:'GRANFINPAC GRUPO PAPELERO',
      empresaEn:'GRANFINPAC GRUPO PAPELERO',
      cargoEs:'Obrero de planta',
      cargoEn:'Plant worker',
      respEs:[],
      respEn:[]
    },
    {
      id:'mtop',
      periodo:'2017–2018',
      nivelEs:'Nivel 1',
      nivelEn:'Level 1',
      empresaEs:'MINISTERIO DE TRANSPORTE Y OBRAS PÚBLICAS',
      empresaEn:'MINISTRY OF TRANSPORT AND PUBLIC WORKS',
      cargoEs:'Prácticas preprofesionales en diseño vial',
      cargoEn:'Pre-professional internship in road design',
      respEs:[
        'Participación en actividades del área de diseño vial.',
        'Asistencia técnica durante las prácticas.',
        '240 horas certificadas.'
      ],
      respEn:[
        'Participation in road design department activities.',
        'Technical assistance during the internship.',
        '240 certified hours.'
      ]
    },
    {
      id:'conbaquerizo',
      periodo:'2019–2021',
      nivelEs:'Nivel 2',
      nivelEn:'Level 2',
      empresaEs:'CONBAQUERIZO',
      empresaEn:'CONBAQUERIZO',
      cargoEs:'Residente de Obras y Acabados',
      cargoEn:'Site & Finishes Resident Engineer',
      respEs:[
        'Supervisión de obra civil y acabados.',
        'Control de calidad.',
        'Coordinación de cuadrillas.'
      ],
      respEn:[
        'Supervision of civil works and finishes.',
        'Quality control.',
        'Work crew coordination.'
      ]
    },
    {
      id:'pmj',
      periodo:'2021–2022',
      nivelEs:'Nivel 3',
      nivelEn:'Level 3',
      empresaEs:'PMJ ARQUITECTOS',
      empresaEn:'PMJ ARQUITECTOS',
      cargoEs:'Planillas – Residente de Obras',
      cargoEn:'Progress Billing – Site Resident Engineer',
      respEs:[
        'Planillaje técnico.',
        'Administración de proyectos arquitectónicos.',
        'Liquidaciones.',
        'Verificación de trabajos ejecutados.'
      ],
      respEn:[
        'Technical progress billing.',
        'Administration of architectural projects.',
        'Final settlements and close-outs.',
        'Verification of completed works.'
      ],
      featured:{
        badgeEs:'Proyecto destacado',
        badgeEn:'Featured project',
        titleEs:'MULTICINES MALL DEL RÍO',
        titleEn:'MULTICINES MALL DEL RÍO',
        descEs:'Construcción de 11 salas de cine en Guayaquil.',
        descEn:'Construction of 11 cinema screens in Guayaquil.',
        budgetLabelEs:'Monto ejecutado',
        budgetLabelEn:'Executed budget',
        budgetEs:'USD 3.513.834,94',
        budgetEn:'USD 3,513,834.94'
      }
    },
    {
      id:'castillo',
      periodo:'2022–2023',
      nivelEs:'Nivel 4',
      nivelEn:'Level 4',
      empresaEs:'CASTILLO CONSTRUCCIONES',
      empresaEn:'CASTILLO CONSTRUCCIONES',
      cargoEs:'Residente de Obras – Planillador',
      cargoEn:'Site Resident Engineer – Progress Billing',
      respEs:[
        'Control de avance de obra.',
        'Coordinación de personal.',
        'Elaboración de planillas.',
        'Cálculo de cantidades de obra.'
      ],
      respEn:[
        'Site progress control.',
        'Crew coordination.',
        'Preparation of progress payment sheets.',
        'Quantity take-offs and calculations.'
      ]
    },
    {
      id:'avs',
      periodo:'2023–2024',
      nivelEs:'Nivel 5',
      nivelEn:'Level 5',
      empresaEs:'AVS INGENIERÍA',
      empresaEn:'AVS INGENIERÍA',
      cargoEs:'Inspector de Obra',
      cargoEn:'Construction Inspector',
      respEs:[
        'Inspección de trabajos según planos.',
        'Registro de avances.',
        'Reporte de observaciones.'
      ],
      respEn:[
        'Inspection of works according to drawings.',
        'Progress tracking and logging.',
        'Observation reporting.'
      ],
      project:{
        kickerEs:'Proyecto',
        kickerEn:'Project',
        nameEs:'Proyecto Suzuki-SEDEMI.',
        nameEn:'Suzuki-SEDEMI Project.'
      }
    },
    {
      id:'campana',
      periodo:'2024–2025',
      nivelEs:'Nivel 6',
      nivelEn:'Level 6',
      empresaEs:'GRUPO CAMPANA',
      empresaEn:'GRUPO CAMPANA',
      cargoEs:'Residente de Obras',
      cargoEn:'Site Resident Engineer',
      respEs:[
        'Control diario de obra, personal y materiales.',
        'Seguimiento de cronogramas.',
        'Verificación de calidad y seguridad de los trabajos.'
      ],
      respEn:[
        'Daily control of site operations, workforce, and materials.',
        'Schedule tracking and monitoring.',
        'Verification of work quality and safety.'
      ]
    },
    {
      id:'grupasa',
      periodo:'2025–2026',
      nivelEs:'Nivel 7',
      nivelEn:'Level 7',
      empresaEs:'GRUPASA GRUPO PAPELERO',
      empresaEn:'GRUPASA GRUPO PAPELERO',
      cargoEs:'Coordinador de Servicios Generales',
      cargoEn:'General Services Coordinator',
      respEs:[
        'Coordinación de mantenimiento y servicios generales.',
        'Supervisión de proveedores.',
        'Atención de requerimientos de áreas internas.'
      ],
      respEn:[
        'Coordination of maintenance and general services.',
        'Supervision of suppliers and contractors.',
        'Handling requests from internal departments.'
      ]
    },
    {
      id:'pronobis',
      periodo:'2026–2027',
      nivelEs:'Nivel 8',
      nivelEn:'Level 8',
      empresaEs:'PRONOBIS',
      empresaEn:'PRONOBIS',
      cargoEs:'Especialista de Postventa de Proyectos',
      cargoEn:'Project After-Sales Specialist',
      respEs:[
        'Inspección y seguimiento de requerimientos de postventa.',
        'Coordinación de reparaciones con contratistas y clientes.',
        'Seguimiento de novedades técnicas y soluciones.'
      ],
      respEn:[
        'Inspection and follow-up of after-sales requests.',
        'Coordination of repairs with contractors and clients.',
        'Tracking of technical issues and solutions.'
      ]
    }
  ];

  var SVG_CHEV='<svg class="exp-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  var SVG_UP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';
  var SVG_STAR='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z"/></svg>';
  var SVG_BLDG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 11h1M14 11h1M9 15h1M14 15h1"/></svg>';

  var openState={};
  var mounted=false;
  var lineEl=null;

  function isEn(){return (document.documentElement.lang||'').indexOf('en')===0}

  function esc(s){
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function renderCard(item,en,isOpen){
    var empresa=en?item.empresaEn:item.empresaEs;
    var cargo=en?item.cargoEn:item.cargoEs;
    var nivel=en?item.nivelEn:item.nivelEs;
    var resp=en?item.respEn:item.respEs;
    var btnId='exp-btn-'+item.id;
    var panelId='exp-panel-'+item.id;
    var ctaText=isOpen?(en?'Hide details':'Ocultar detalles'):(en?'View details':'Ver detalles');
    var lessText=en?'Show less':'Ver menos';
    var respTitle=en?'Responsibilities':'Responsabilidades';

    var bodyHtml='';
    if(resp&&resp.length){
      bodyHtml+='<p class="exp-body-label">'+esc(respTitle)+'</p><ul class="exp-list">';
      for(var j=0;j<resp.length;j++){
        bodyHtml+='<li>'+esc(resp[j])+'</li>';
      }
      bodyHtml+='</ul>';
    }
    if(item.project){
      bodyHtml+='<div class="exp-proj">'+
        '<span class="exp-proj-icon">'+SVG_BLDG+'</span>'+
        '<div class="exp-proj-meta">'+
          '<span class="exp-proj-kicker">'+esc(en?item.project.kickerEn:item.project.kickerEs)+'</span>'+
          '<span class="exp-proj-name">'+esc(en?item.project.nameEn:item.project.nameEs)+'</span>'+
        '</div></div>';
    }
    if(item.featured){
      var f=item.featured;
      bodyHtml+='<div class="exp-featured">'+
        '<span class="exp-feat-badge">'+SVG_STAR+' '+esc(en?f.badgeEn:f.badgeEs)+'</span>'+
        '<h4 class="exp-feat-title">'+esc(en?f.titleEn:f.titleEs)+'</h4>'+
        '<p class="exp-feat-desc">'+esc(en?f.descEn:f.descEs)+'</p>'+
        '<div class="exp-budget">'+
          '<span class="exp-budget-label">'+esc(en?f.budgetLabelEn:f.budgetLabelEs)+'</span>'+
          '<span class="exp-budget-num">'+esc(en?f.budgetEn:f.budgetEs)+'</span>'+
        '</div></div>';
    }
    bodyHtml+='<div class="exp-footer'+(resp&&resp.length?'':' no-list')+'">'+
      '<button type="button" class="exp-less" data-exp-close="'+item.id+'" aria-controls="'+panelId+'">'+SVG_UP+'<span>'+esc(lessText)+'</span></button>'+
    '</div>';

    return '<button type="button" class="exp-toggle" id="'+btnId+'" data-exp-toggle="'+item.id+'" aria-expanded="'+(isOpen?'true':'false')+'" aria-controls="'+panelId+'">'+
        '<span class="exp-top">'+
          '<time>'+esc(item.periodo)+'</time>'+
          '<span class="exp-level">'+esc(nivel)+'</span>'+
        '</span>'+
        '<h3>'+esc(empresa)+'</h3>'+
        '<p class="exp-role">'+esc(cargo)+'</p>'+
        '<span class="exp-cta"><span>'+esc(ctaText)+'</span>'+SVG_CHEV+'</span>'+
      '</button>'+
      '<div class="exp-panel" id="'+panelId+'" role="region" aria-labelledby="'+btnId+'">'+
        '<div class="exp-panel-inner">'+
          '<div class="exp-body">'+bodyHtml+'</div>'+
        '</div>'+
      '</div>';
  }

  function applyLang(){
    if(!lineEl)return;
    var en=isEn();
    var steps=lineEl.querySelectorAll('li.step[data-exp-id]');
    steps.forEach(function(li){
      var id=li.getAttribute('data-exp-id');
      var item=null;
      for(var i=0;i<EXPERIENCIAS_DATA.length;i++){
        if(EXPERIENCIAS_DATA[i].id===id){item=EXPERIENCIAS_DATA[i];break}
      }
      if(!item)return;
      var card=li.querySelector('.entry.exp-card');
      if(!card)return;
      var isOpen=!!openState[id];
      card.innerHTML=renderCard(item,en,isOpen);
    });
  }

  function setExpanded(id,open,returnFocus){
    openState[id]=open;
    var li=lineEl&&lineEl.querySelector('li.step[data-exp-id="'+id+'"]');
    if(!li)return;
    li.classList.toggle('exp-open',open);
    var btn=li.querySelector('.exp-toggle');
    if(btn){
      btn.setAttribute('aria-expanded',open?'true':'false');
      var en=isEn();
      var lbl=btn.querySelector('.exp-cta > span');
      if(lbl)lbl.textContent=open?(en?'Hide details':'Ocultar detalles'):(en?'View details':'Ver detalles');
      if(returnFocus)btn.focus({preventScroll:true});
    }
    // Notify ScrollTrigger / Three.js floor measurements after transition
    setTimeout(function(){
      if(window.ScrollTrigger&&typeof window.ScrollTrigger.refresh==='function')window.ScrollTrigger.refresh();
    },460);
  }

  var spineActive=true;
  var stepPairs=[];
  function cacheStepNodes(){
    if(!lineEl)return;
    stepPairs=[].map.call(lineEl.querySelectorAll('li.step'),function(li){
      return {li:li,node:li.querySelector('.node'),lit:null};
    });
  }
  function updateSpineNodes(){
    if(!lineEl||!spineActive)return;
    if(!stepPairs.length)cacheStepNodes();
    var threshold=window.innerHeight*0.64;
    var states=[];
    for(var i=0;i<stepPairs.length;i++){
      var n=stepPairs[i].node;
      states.push(n?n.getBoundingClientRect().top<threshold:false);
    }
    for(var j=0;j<stepPairs.length;j++){
      if(stepPairs[j].lit!==states[j]){
        stepPairs[j].lit=states[j];
        stepPairs[j].li.classList.toggle('exp-lit',states[j]);
      }
    }
  }

  function upgradeTimeline(){
    var line=document.querySelector('#trayectoria .line');
    if(!line)return false;
    var steps=line.querySelectorAll('li.step');
    if(steps.length!==EXPERIENCIAS_DATA.length)return false;
    if(mounted)return true;
    mounted=true;
    lineEl=line;

    var en=isEn();
    steps.forEach(function(li,i){
      var item=EXPERIENCIAS_DATA[i];
      li.setAttribute('data-exp-id',item.id);
      li.classList.remove('aparece','oculto');
      var entry=li.querySelector('.entry');
      if(!entry)return;
      entry.classList.add('exp-card');
      entry.innerHTML=renderCard(item,en,false);
    });

    line.addEventListener('click',function(e){
      var toggle=e.target&&e.target.closest&&e.target.closest('[data-exp-toggle]');
      if(toggle){
        var id=toggle.getAttribute('data-exp-toggle');
        setExpanded(id,!openState[id],false);
        return;
      }
      var closer=e.target&&e.target.closest&&e.target.closest('[data-exp-close]');
      if(closer){
        var cid=closer.getAttribute('data-exp-close');
        setExpanded(cid,false,true);
      }
    });
    document.addEventListener('keydown',function(e){
      if(e.key!=='Escape')return;
      var active=document.activeElement;
      var li=active&&active.closest&&active.closest('#trayectoria li.step.exp-open[data-exp-id]');
      if(li)setExpanded(li.getAttribute('data-exp-id'),false,true);
    });

    // Progressive reveal on scroll (stays visible once revealed so expanded cards never vanish)
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(entries){
        entries.forEach(function(ent){
          if(ent.isIntersecting){
            ent.target.classList.add('exp-in');
            io.unobserve(ent.target);
          }
        });
      },{rootMargin:'0px 0px -8% 0px',threshold:0.08});
      steps.forEach(function(li){io.observe(li)});
      var traySec=document.getElementById('trayectoria');
      if(traySec){
        new IntersectionObserver(function(entries){
          spineActive=entries[0].isIntersecting;
          if(spineActive)updateSpineNodes();
        },{rootMargin:'240px 0px'}).observe(traySec);
      }
    }else{
      steps.forEach(function(li){li.classList.add('exp-in')});
    }

    // Light up diamond nodes as the glowing blue spine progresses
    cacheStepNodes();
    var tick=0;
    addEventListener('scroll',function(){
      if(tick||!spineActive)return;
      tick=requestAnimationFrame(function(){tick=0;updateSpineNodes()});
    },{passive:true});
    addEventListener('resize',updateSpineNodes,{passive:true});
    updateSpineNodes();

    new MutationObserver(applyLang).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    return true;
  }

  var tries=0;
  function init(){
    if(upgradeTimeline())return;
    if(++tries<40)setTimeout(init,200);
  }
  if(document.readyState==='complete')setTimeout(init,150);
  else addEventListener('load',function(){setTimeout(init,150)});
})();
;
(function(){
  var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function isEn(){return (document.documentElement.lang||'').indexOf('en')===0}

  // 1. Discreet reading progress bar
  var prog=document.createElement('div');
  prog.id='scroll-prog';
  prog.setAttribute('aria-hidden','true');
  var progBar=document.createElement('i');
  prog.appendChild(progBar);
  document.body.appendChild(prog);

  // 2. Discreet back-to-top button (left side, opposite WhatsApp)
  var topBtn=document.createElement('button');
  topBtn.id='to-top';
  topBtn.type='button';
  topBtn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';
  function syncLang(){
    var lbl=isEn()?'Back to top':'Volver arriba';
    topBtn.setAttribute('aria-label',lbl);
    topBtn.setAttribute('title',lbl);
  }
  syncLang();
  topBtn.addEventListener('click',function(){
    window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});
  });
  document.body.appendChild(topBtn);
  new MutationObserver(syncLang).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

  // 3. Throttled scroll handler with cached layout metrics (zero scrollHeight/offsetTop thrashing on scroll)
  var navIds=[];
  var docMax=1;
  var markerOffset=220;
  var lastShow=null;
  var lastCurrent='';
  var lastRatio='';
  function measureLayout(){
    docMax=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
    markerOffset=Math.max(140,window.innerHeight*0.28);
    if(!navIds.length){
      var links=document.querySelectorAll('header nav.nav-wide a[href^="#"]');
      navIds=[].map.call(links,function(a){return {id:a.getAttribute('href').slice(1),el:a,top:0}});
    }
    for(var i=0;i<navIds.length;i++){
      var sec=document.getElementById(navIds[i].id);
      navIds[i].top=sec?sec.offsetTop:Infinity;
    }
  }
  var tick=0;
  function onScroll(){
    if(tick)return;
    tick=requestAnimationFrame(function(){
      tick=0;
      var y=window.scrollY;
      var ratio=docMax>0?Math.max(0,Math.min(1,y/docMax)):0;
      var rStr=ratio.toFixed(4);
      if(rStr!==lastRatio){
        lastRatio=rStr;
        progBar.style.transform='scaleX('+rStr+')';
      }
      var show=y>600;
      if(show!==lastShow){
        lastShow=show;
        topBtn.classList.toggle('show',show);
      }

      if(!navIds.length)measureLayout();
      var current='';
      var marker=y+markerOffset;
      for(var i=0;i<navIds.length;i++){
        if(navIds[i].top<=marker)current=navIds[i].id;
      }
      if(current!==lastCurrent){
        lastCurrent=current;
        for(var j=0;j<navIds.length;j++){
          if(navIds[j].id===current)navIds[j].el.setAttribute('aria-current','location');
          else navIds[j].el.removeAttribute('aria-current');
        }
      }
    });
  }
  addEventListener('scroll',onScroll,{passive:true});
  addEventListener('resize',function(){measureLayout();onScroll()},{passive:true});
  addEventListener('load',function(){setTimeout(function(){measureLayout();onScroll()},350)});
  if(document.readyState==='complete')setTimeout(function(){measureLayout();onScroll()},350);
  // Refresh cached offsets after accordion/dynamic sections expand
  document.addEventListener('click',function(e){
    if(e.target&&e.target.closest&&e.target.closest('[data-exp-toggle],[data-exp-close]')){
      setTimeout(measureLayout,500);
    }
  },{passive:true});
  setTimeout(measureLayout,1200);
})();
;
(function(){
  var STAGGER_MS=280;
  var DONE_DELAY_MS=1300;
  var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover=window.matchMedia&&matchMedia('(hover: hover) and (pointer: fine)').matches;
  var queue=[];
  var queueTimer=null;
  var tracked=[];
  var observer=null;
  var sectionObserver=null;
  var mo=null;
  var secNear=true;
  var scrollBound=false;
  var tick=0;
  var scrollIdleTimer=0;
  var isScrolling=false;

  function markDone(work){
    work.classList.add('proj-done');
  }

  function revealNow(work,instant){
    if(work.dataset.projRevealed==='1')return;
    work.dataset.projRevealed='1';
    if(observer)observer.unobserve(work);
    work.classList.add('proj-in');
    if(instant){
      work.classList.add('proj-done');
    }else{
      setTimeout(function(){markDone(work)},DONE_DELAY_MS);
    }
  }

  function drainQueue(){
    if(!queue.length){
      queueTimer=null;
      return;
    }
    var next=queue.shift();
    if(next&&next.dataset.projRevealed!=='1'){
      revealNow(next,false);
    }
    queueTimer=queue.length?setTimeout(drainQueue,STAGGER_MS):null;
  }

  function enqueue(items){
    if(!items.length)return;
    items.sort(function(a,b){
      return (Number(a.dataset.projIdx)||0)-(Number(b.dataset.projIdx)||0);
    });
    for(var i=0;i<items.length;i++){
      var el=items[i];
      if(el.dataset.projRevealed==='1'||el.dataset.projQueued==='1')continue;
      el.dataset.projQueued='1';
      queue.push(el);
    }
    if(!queueTimer&&queue.length){
      drainQueue();
    }
  }

  function wrapShot(work){
    var shot=work.querySelector('.shot');
    if(!shot)return null;
    if(shot.parentElement&&shot.parentElement.classList.contains('shot-stage')){
      return shot.parentElement;
    }
    var stage=document.createElement('div');
    stage.className='shot-stage';
    shot.parentNode.insertBefore(stage,shot);
    stage.appendChild(shot);
    return stage;
  }

  function bindTilt(work,stage){
    if(!canHover||reduced||work.dataset.projTilt==='1')return;
    work.dataset.projTilt='1';
    var raf=0,cx=0,cy=0;
    work.addEventListener('pointermove',function(e){
      if(e.pointerType!=='mouse'||isScrolling)return;
      cx=e.clientX;
      cy=e.clientY;
      if(raf)return;
      raf=requestAnimationFrame(function(){
        raf=0;
        if(isScrolling)return;
        var r=stage.getBoundingClientRect();
        if(!r.width||!r.height)return;
        var nx=Math.max(0,Math.min(1,(cx-r.left)/r.width));
        var ny=Math.max(0,Math.min(1,(cy-r.top)/r.height));
        var rx=((0.5-ny)*9).toFixed(2);
        var ry=((nx-0.5)*11).toFixed(2);
        stage.classList.add('is-tilting');
        stage.style.setProperty('--rx',rx+'deg');
        stage.style.setProperty('--ry',ry+'deg');
        stage.style.setProperty('--mx',(nx*100).toFixed(1)+'%');
        stage.style.setProperty('--my',(ny*100).toFixed(1)+'%');
      });
    },{passive:true});
    work.addEventListener('pointerleave',function(){
      if(raf){cancelAnimationFrame(raf);raf=0}
      stage.classList.remove('is-tilting');
      stage.style.setProperty('--rx','0deg');
      stage.style.setProperty('--ry','0deg');
    },{passive:true});
  }

  function setScrollingFlag(active){
    for(var i=0;i<tracked.length;i++){
      if(tracked[i].near){
        tracked[i].stage.classList.toggle('is-scrolling',active);
      }else if(!active){
        tracked[i].stage.classList.remove('is-scrolling');
      }
    }
  }

  // Batched read phase then write phase (zero layout thrashing)
  function updateDepthAndSafety(){
    if(!tracked.length)return;
    var vh=window.innerHeight||800;
    var rects=new Array(tracked.length);
    for(var i=0;i<tracked.length;i++){
      rects[i]=tracked[i].stage.getBoundingClientRect();
    }
    var toEnqueue=[];
    for(var j=0;j<tracked.length;j++){
      var item=tracked[j];
      var work=item.work;
      var stage=item.stage;
      var r=rects[j];
      var near=r.bottom>-180&&r.top<vh+180;
      if(item.near!==near){
        item.near=near;
        work.classList.toggle('proj-near',near);
        if(!near)stage.classList.remove('is-scrolling');
      }
      if(!reduced&&work.dataset.projRevealed!=='1'&&r.bottom<0){
        revealNow(work,true);
      }else if(!reduced&&work.dataset.projRevealed!=='1'&&work.dataset.projQueued!=='1'&&r.top<vh*0.92&&r.bottom>0){
        toEnqueue.push(work);
      }
      if(!reduced&&near){
        var center=r.top+r.height*0.5;
        var p=Math.max(-1,Math.min(1,(center-vh*0.5)/(vh*0.65)));
        var py=(-p*8).toFixed(1);
        var srx=(p*2.6).toFixed(2);
        if(item.lastPy!==py){
          item.lastPy=py;
          stage.style.setProperty('--img-py',py+'px');
        }
        if(work.classList.contains('proj-done')&&item.lastRx!==srx){
          item.lastRx=srx;
          stage.style.setProperty('--scroll-rx',srx+'deg');
        }
      }
    }
    if(toEnqueue.length)enqueue(toEnqueue);
  }

  function onScroll(){
    if(!secNear)return;
    if(!isScrolling){
      isScrolling=true;
      setScrollingFlag(true);
    }
    clearTimeout(scrollIdleTimer);
    scrollIdleTimer=setTimeout(function(){
      isScrolling=false;
      setScrollingFlag(false);
    },120);
    if(tick)return;
    tick=requestAnimationFrame(function(){
      tick=0;
      updateDepthAndSafety();
    });
  }

  function ensureObserver(){
    if(observer||reduced||!('IntersectionObserver' in window))return;
    observer=new IntersectionObserver(function(entries){
      var batch=[];
      for(var i=0;i<entries.length;i++){
        var ent=entries[i];
        if(ent.isIntersecting){
          batch.push(ent.target);
        }
      }
      if(batch.length)enqueue(batch);
    },{rootMargin:'0px 0px -6% 0px',threshold:0.12});
  }

  function ensureSectionObserver(sec){
    if(sectionObserver||!('IntersectionObserver' in window))return;
    sectionObserver=new IntersectionObserver(function(entries){
      var nowNear=entries[0].isIntersecting;
      if(nowNear&&!secNear){
        secNear=true;
        updateDepthAndSafety();
      }else{
        secNear=nowNear;
        if(!secNear){
          for(var i=0;i<tracked.length;i++){
            if(tracked[i].near){
              tracked[i].near=false;
              tracked[i].work.classList.remove('proj-near');
              tracked[i].stage.classList.remove('is-scrolling');
            }
          }
        }
      }
    },{rootMargin:'320px 0px'});
    sectionObserver.observe(sec);
  }

  function scan(){
    var sec=document.getElementById('proyectos');
    if(!sec)return false;
    ensureSectionObserver(sec);
    var works=sec.querySelectorAll('.work');
    if(!works.length)return false;
    ensureObserver();
    var immediate=[];
    var vh=window.innerHeight||800;

    for(var i=0;i<works.length;i++){
      var work=works[i];
      work.dataset.projIdx=String(i);
      if(work.dataset.projInit==='1')continue;
      work.dataset.projInit='1';
      var stage=wrapShot(work);
      if(!stage)continue;
      work.classList.add('proj-anim');
      bindTilt(work,stage);
      tracked.push({work:work,stage:stage,near:false,lastPy:'',lastRx:''});

      if(reduced||!observer){
        revealNow(work,true);
      }else{
        var r=stage.getBoundingClientRect();
        if(r.bottom<0){
          revealNow(work,true);
        }else if(r.top<vh*0.92&&r.bottom>0){
          immediate.push(work);
        }else{
          observer.observe(work);
        }
      }
    }

    if(immediate.length)enqueue(immediate);
    if(!scrollBound){
      scrollBound=true;
      addEventListener('scroll',onScroll,{passive:true});
      addEventListener('resize',function(){if(secNear)updateDepthAndSafety()},{passive:true});
    }
    if(secNear)updateDepthAndSafety();
    var ready=!!(sec.querySelector('.gallery .work')&&sec.querySelector('.mas-proyectos .work'));
    if(ready&&mo){
      mo.disconnect();
      mo=null;
    }
    return ready;
  }

  var tries=0;
  function init(){
    var done=scan();
    if(!done&&++tries<80){
      setTimeout(init,150);
    }
    var sec=document.getElementById('proyectos');
    if(!done&&sec&&!mo&&'MutationObserver' in window){
      mo=new MutationObserver(function(){scan()});
      mo.observe(sec,{childList:true,subtree:true});
    }
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',function(){setTimeout(init,120)});
  }else{
    setTimeout(init,120);
  }
  addEventListener('load',function(){setTimeout(scan,250)});
})();