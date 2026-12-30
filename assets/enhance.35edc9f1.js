(function(){
var layoutFns=[];
var refreshTimer=null;
var resizeRaf=0;
function onLayoutChange(fn){layoutFns.push(fn)}
function recomputeAll(){
for(var i=0;i<layoutFns.length;i++)layoutFns[i]();
}
function scheduleRefresh(delay){
clearTimeout(refreshTimer);
refreshTimer=setTimeout(function(){
requestAnimationFrame(function(){
recomputeAll();
if(window.ScrollTrigger&&typeof window.ScrollTrigger.refresh==='function'){
window.ScrollTrigger.refresh();
requestAnimationFrame(recomputeAll);
}
});
},delay||200);
}
addEventListener('resize',function(){
if(resizeRaf)return;
resizeRaf=requestAnimationFrame(function(){resizeRaf=0;recomputeAll()});
},{passive:true});
var IND_HTML='<div class="ind-in"><h2>Indicadores<br>profesionales</h2><div class="ind-card grande"><b>+6</b><span>años de experiencia laboral</span></div><div class="ind-card "><b>7</b><span>proyectos documentados</span></div><div class="ind-card "><b>9</b><span>etapas en la trayectoria, desde 2016</span></div><div class="ind-card "><b>11</b><span>salas de cine en Multicines Mall del Río</span></div><h3>Dominio por especialidad</h3><p>Autoevaluación en una escala de 1 a 4.</p><ul><li><span>Residencia de obra</span><span class="ind-bar" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></span><b>4<small>/4</small></b></li><li><span>Planillaje</span><span class="ind-bar" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span><b>3<small>/4</small></b></li><li><span>Inspección de obra</span><span class="ind-bar" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span><b>3<small>/4</small></b></li><li><span>Postventa</span><span class="ind-bar" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span><b>3<small>/4</small></b></li><li><span>Coordinación</span><span class="ind-bar" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span><b>3<small>/4</small></b></li></ul><h3>Capacidades técnicas</h3><div class="ind-card cap"><strong>Domina</strong><span>AutoCAD · SAP2000 · GEO5 · Panacea · Excel</span></div><div class="ind-card cap"><strong>Maneja</strong><span>CivilCAD · Project · SAP</span></div><div class="ind-card cap"><strong>Conoce</strong><span>ETABS</span></div><p>También: fiscalización y presupuestos de obra.</p></div>';
var PROY_HTML='<article class="work"><div class="shot"><img alt="Imagen de Jardines de Parque Magno" style="object-position:75% 50%" src="/assets/img/work-jardines.543a4e74.webp" width="900" height="437" loading="lazy" decoding="async"></div><h3>Jardines de Parque Magno</h3><p><strong>Residente de postventas.</strong> Samborondón.</p></article><article class="work"><div class="shot"><img alt="Imagen de Áreas sociales, urbanización Paseo del Sol" style="object-position:50% 50%" src="/assets/img/work-paseo.5f534f3e.webp" width="496" height="403" loading="lazy" decoding="async"></div><h3>Áreas sociales, urbanización Paseo del Sol</h3><p><strong>Residente de obra.</strong> Chongón.</p></article><article class="work"><div class="shot"><img alt="Imagen de SFTower" style="object-position:50% 30%" src="/assets/img/work-sftower.44cb5a95.webp" width="552" height="670" loading="lazy" decoding="async"></div><h3>SFTower</h3><p><strong>Especialista de postventas y proyectos.</strong> </p></article><article class="work"><div class="shot"><img alt="Imagen de Torre Millenium" style="object-position:50% 50%" src="/assets/img/work-millenium.306d13bb.webp" width="600" height="400" loading="lazy" decoding="async"></div><h3>Torre Millenium</h3><p><strong>Ingeniero de proyectos.</strong> </p></article>';
var HOB_HTML='<h2>Hobbies</h2><div class="hob-grid"><article class="hob"><img class="hob-art" alt="" src="/assets/img/hobby-folklore.10901a09.webp" width="560" height="316" loading="lazy" decoding="async"><h3>Canal de <span>folklore e historia</span></h3><a class="hob-qr" href="https://youtube.com/@pepegrilloelcazamitos?si=lb-aNmVt3DEI2CdV" target="_blank" rel="noopener noreferrer"><img alt="Código QR del canal de folklore e historia" src="/assets/img/hobby-folklore-qr.6fb87173.webp" width="312" height="312" loading="lazy" decoding="async"></a><p>Escanea el código o toca el botón</p><a class="hob-btn" href="https://youtube.com/@pepegrilloelcazamitos?si=lb-aNmVt3DEI2CdV" target="_blank" rel="noopener noreferrer">▶ Ver canal en YouTube ↗</a></article><article class="hob"><img class="hob-art" alt="" src="/assets/img/hobby-ing.b2808f96.webp" width="564" height="310" loading="lazy" decoding="async"><h3>Canal de <span>ingeniería</span></h3><a class="hob-qr" href="https://youtube.com/@josefranciscomoralespizco?si=O-bFITPrzdVcooYT" target="_blank" rel="noopener noreferrer"><img alt="Código QR del canal de ingeniería" src="/assets/img/hobby-ing-qr.f72c4133.webp" width="344" height="344" loading="lazy" decoding="async"></a><p>Escanea el código o toca el botón</p><a class="hob-btn" href="https://youtube.com/@josefranciscomoralespizco?si=O-bFITPrzdVcooYT" target="_blank" rel="noopener noreferrer">▶ Ver canal en YouTube ↗</a></article></div>';
var origScrollIntoView=Element.prototype.scrollIntoView;
Element.prototype.scrollIntoView=function(o){
if(o&&typeof o==='object'&&o.behavior==='smooth')o=Object.assign({},o,{behavior:'instant'});
return origScrollIntoView.call(this,o);
};
var vista=new IntersectionObserver(function(l){
for(var i=0;i<l.length;i++)l[i].target.classList.toggle('fuera',!l[i].isIntersecting);
},{rootMargin:'100px'});
var seenVista=new WeakSet();
function observePauseTargets(){
var l=document.querySelectorAll('.hob,.actions,.ind-card');
for(var i=0;i<l.length;i++){
if(!seenVista.has(l[i])){seenVista.add(l[i]);vista.observe(l[i])}
}
}
function pintar(){
var hs=document.querySelectorAll('h1,h2');
var todo=[];
for(var i=0;i<hs.length;i++){
var h=hs[i];
if(!h.classList.contains('t-azul')&&!h.classList.contains('t-marino'))todo.push(h);
}
if(!todo.length)return;
var classes=[];
for(var j=0;j<todo.length;j++){
var c=getComputedStyle(todo[j]).color.match(/[\d.]+/g);
classes.push(c?(.3*c[0]+.6*c[1]+.1*c[2]>128?'t-azul':'t-marino'):'');
}
for(var k=0;k<todo.length;k++){
if(classes[k])todo[k].classList.add(classes[k]);
}
}
var lastArriba=null;
var halfInnerH=window.innerHeight*0.6;
var habTop=0,habBot=-1,lastEnHab=null;
var scrollRaf=0;
function updateArribaAndHab(){
var sy=window.scrollY;
var arriba=sy<halfInnerH;
if(arriba!==lastArriba){lastArriba=arriba;document.documentElement.classList.toggle('arriba',arriba)}
if(habBot>habTop){
var mid=sy+window.innerHeight*0.5;
var en=mid>habTop&&mid<habBot;
if(en!==lastEnHab){lastEnHab=en;document.documentElement.classList.toggle('en-hab',en)}
}
}
function measureHab(){
halfInnerH=window.innerHeight*0.6;
var h=document.getElementById('habilidades');
if(h){
var r=h.getBoundingClientRect();
habTop=r.top+window.scrollY;
habBot=habTop+r.height;
}
updateArribaAndHab();
}
onLayoutChange(measureHab);
addEventListener('scroll',function(){
if(scrollRaf)return;
scrollRaf=requestAnimationFrame(function(){scrollRaf=0;updateArribaAndHab()});
},{passive:true});
updateArribaAndHab();
var areasMounted=false;
function mountAreas(){
if(areasMounted)return true;
var s=document.getElementById('areas');
if(!s)return false;
var t=s.querySelector('.track');
if(!t)return false;
var panels=t.querySelectorAll('.panel');
if(!panels.length)return false;
areasMounted=true;
var quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(quieto)return true;
var TOTAL=panels.length,i=0,reloj=null,visible=false,x0=null,offsets=[];
window.__areas=0;
function cacheOffsets(){
var maxX=Math.max(0,t.scrollWidth-window.innerWidth);
var base=panels[0].offsetLeft;
offsets=[];
for(var k=0;k<panels.length;k++){
offsets.push(Math.min(panels[k].offsetLeft-base,maxX));
}
}
function mostrar(n){
i=(n+panels.length)%panels.length;
window.__areas=panels.length>1?i/(panels.length-1):0;
var x=offsets[i]||0;
t.style.setProperty('transform','translateX('+(-x)+'px)','important');
for(var k=0;k<panels.length;k++)panels[k].classList.toggle('activo',k===i);
var btns=dots.children;
for(var b=0;b<btns.length;b++)btns[b].setAttribute('aria-current',b===i?'true':'false');
}
function andar(){
clearInterval(reloj);
if(visible&&!document.hidden)reloj=setInterval(function(){mostrar(i+1)},2600);
}
var dots=document.createElement('div');
dots.className='puntos';
for(var k=0;k<TOTAL;k++){
var btn=document.createElement('button');
btn.type='button';
btn.setAttribute('aria-label','Área '+(k+1)+' de '+TOTAL);
(function(idx){btn.onclick=function(e){e.stopPropagation();mostrar(idx);andar()}})(k);
dots.appendChild(btn);
}
var sv=s.querySelector('.sticky-view');
if(sv)sv.appendChild(dots);
cacheOffsets();
mostrar(0);
s.addEventListener('click',function(){mostrar(i+1);andar()});
s.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
s.addEventListener('touchend',function(e){
var dx=e.changedTouches[0].clientX-x0;
if(Math.abs(dx)>50){mostrar(i+(dx<0?1:-1));andar()}
},{passive:true});
new IntersectionObserver(function(l){
var v=l[l.length-1].intersectionRatio>=.45;
if(v===visible)return;
visible=v;
if(v)mostrar(0);
andar();
},{threshold:[0,.45,.8]}).observe(s);
document.addEventListener('visibilitychange',andar);
onLayoutChange(function(){cacheOffsets();mostrar(i)});
return true;
}
window.I18N={"t": {"Saltar al contenido": "Skip to content", "Ingeniero Civil": "Civil Engineer", "Del plano a la obra": "From plan to site", "Perfil": "Profile", "Trayectoria": "Career", "Áreas": "Areas", "Habilidades": "Skills", "Formación": "Education", "Proyectos": "Projects", "Contacto": "Contact", "Transformando proyectos en resultados.": "Turning projects into results.", "Construyendo soluciones con visión técnica y estratégica.": "Building solutions with technical and strategic vision.", "Experiencia en residencia de obra, fiscalización, presupuestos, planillaje y postventa de proyectos.": "Experience in site management, construction supervision, budgeting, progress billing and project after-sales.", "Descargar hoja de vida": "Download résumé", "Contactar": "Get in touch", "Del plano a la obra.": "From plan to built work.", "Planta y cotas": "Floor plan and dimensions", "Modelo alámbrico": "Wireframe model", "Estructura": "Structure", "Edificio": "Building", "Modelo ilustrativo.": "Illustrative model.", "Del cronograma a la última novedad resuelta.": "From schedule to the last issue resolved.", "Ingeniero Civil con experiencia en residencia y administración de obras, fiscalización, control de trabajos, presupuestos y planillaje. Experiencia en postventa de proyectos, coordinación y seguimiento de requerimientos, con orientación al servicio y solución de novedades técnicas.": "Civil Engineer experienced in site management and works administration, construction supervision, work control, budgeting and progress billing. Experience in project after-sales, coordination and follow-up of requests, with a service mindset and a focus on solving technical issues.", "Una trayectoria construida nivel por nivel.": "A career built level by level.", "De obrero de planta en 2016 a especialista de postventa de proyectos.": "From plant worker in 2016 to project after-sales specialist.", "Obrero de planta": "Plant worker", "Planta baja": "Ground floor", "Ministerio de Transporte y Obras Públicas": "Ministry of Transport and Public Works", "Prácticas preprofesionales – Asistente Técnico Vial": "Internship – Road Technical Assistant", "Residente de Obras y Acabados": "Site Engineer, Works and Finishes", "Planillero – Residente de Obras": "Billing Officer – Site Engineer", "Residente de Obras – Planillador": "Site Engineer – Progress Billing", "Inspector de Obra": "Construction Inspector", "Residente de Obras": "Site Engineer", "Coordinador de Servicios Generales": "General Services Coordinator", "2026–Actualidad": "2026–Present", "Especialista de Postventa de Proyectos": "Project After-Sales Specialist", "Áreas de experiencia": "Areas of expertise", "Postventa de proyectos": "Project after-sales", "Seguimiento de requerimientos y solución de novedades técnicas.": "Follow-up of requests and resolution of technical issues.", "Residencia de obra": "Site management", "Residencia y administración de obras.": "Site management and works administration.", "Fiscalización": "Construction supervision", "Control y verificación de trabajos.": "Control and verification of works.", "Presupuestos": "Budgeting", "Presupuestos de obra.": "Construction budgets.", "Planillaje": "Progress billing", "Planillaje de trabajos ejecutados.": "Billing of completed works.", "Coordinación": "Coordination", "Coordinación con orientación al servicio.": "Service-oriented coordination.", "Indicadores": "Key figures", "profesionales": "professional", "años de experiencia laboral": "years of work experience", "proyectos documentados": "documented projects", "etapas en la trayectoria, desde 2016": "career stages since 2016", "salas de cine en Multicines Mall del Río": "cinema screens at Multicines Mall del Río", "Dominio por especialidad": "Proficiency by specialty", "Autoevaluación en una escala de 1 a 4.": "Self-assessment on a scale of 1 to 4.", "Inspección de obra": "Site inspection", "Postventa": "After-sales", "Capacidades técnicas": "Technical capabilities", "Domina": "Proficient", "Maneja": "Working knowledge", "Conoce": "Familiar", "También: fiscalización y presupuestos de obra.": "Also: construction supervision and budgets.", "Habilidades técnicas": "Technical skills", "Formación académica": "Academic background", "En curso": "In progress", "Maestría en Gestión de Proyectos": "Master’s in Project Management", "Universidad Casa Grande": "Casa Grande University", "Universidad Estatal de Guayaquil": "State University of Guayaquil", "Bachiller Físico-Matemático": "High school diploma, Physics and Mathematics", "Prevención de Riesgos Laborales": "Occupational Risk Prevention", "Construcción y Obras Públicas. Certificado de competencias laborales del Ministerio del Trabajo del Ecuador.": "Construction and Public Works. Certificate of labor competencies from Ecuador’s Ministry of Labor.", "Hoy": "Today", "Vigente": "Valid", "Vencida": "Expired", "Seminario SAP 2000: elementos estructurales de hormigón y metálicos": "SAP 2000 seminar: concrete and steel structural elements", "UG-EP, Universidad de Guayaquil. 40 horas, 2017.": "UG-EP, University of Guayaquil. 40 hours, 2017.", "Título de Ingeniero Civil registrado en SENESCYT": "Civil Engineering degree registered with SENESCYT", "Registro de 2020.": "Registered in 2020.", "Documentos de respaldo disponibles a solicitud.": "Supporting documents available on request.", "Proyectos y experiencias documentadas": "Documented projects and experience", "Construcción de 11 salas de cine": "Construction of 11 cinema screens", "Guayaquil. Intervención con PMJ Arquitectos.": "Guayaquil. Participation with PMJ Arquitectos.", "Proyecto Suzuki-Sedemi": "Suzuki-Sedemi project", "Infraestructura vial": "Road infrastructure", "Diseño vial, campamento km 12.5 vía Daule, Guayas, 2018.": "Road design, camp at km 12.5 of the Daule road, Guayas, 2018.", "Residente de postventas.": "After-sales resident engineer.", "Áreas sociales, urbanización Paseo del Sol": "Common areas, Paseo del Sol development", "Residente de obra.": "Site engineer.", "Especialista de postventas y proyectos.": "After-sales and projects specialist.", "Torre Millenium": "Millenium Tower", "Ingeniero de proyectos.": "Project engineer.", "Canal de": "Channel:", "folklore e historia": "folklore and history", "ingeniería": "engineering", "Escanea el código o toca el botón": "Scan the code or tap the button", "▶ Ver canal en YouTube ↗": "▶ Watch channel on YouTube ↗", "Hablemos de nuevos proyectos y oportunidades profesionales.": "Let’s discuss new projects and professional opportunities.", "Escribir por WhatsApp": "Message on WhatsApp", "Descargar CV en PDF": "Download CV (PDF, Spanish)", "Ir al inicio": "Back to top", "Principal": "Main", "Abrir menú": "Open menu", "Cerrar menú": "Close menu", "Retrato del Ing. Jose Francisco Morales Pizco": "Portrait of engineer Jose Francisco Morales Pizco", "Fotografía de Multicines Mall del Río": "Photo of Multicines Mall del Río", "Fotografía de Proyecto Suzuki-Sedemi": "Photo of the Suzuki-Sedemi project", "Fotografía de Infraestructura vial": "Photo of road infrastructure", "Imagen de Jardines de Parque Magno": "Image of Jardines de Parque Magno", "Imagen de Áreas sociales, urbanización Paseo del Sol": "Image of common areas, Paseo del Sol development", "Imagen de SFTower": "Image of SFTower", "Imagen de Torre Millenium": "Image of Millenium Tower", "Código QR del canal de folklore e historia": "QR code for the folklore and history channel", "Código QR del canal de ingeniería": "QR code for the engineering channel", "Perfil de LinkedIn de José Morales con código QR": "José Morales’s LinkedIn profile with QR code", "Ver proyectos": "View projects"}, "m": {"es": ["José Francisco Morales Pizco | Ingeniero Civil en Guayaquil", "Ingeniero Civil en Guayaquil, Ecuador, con más de 6 años de experiencia laboral en residencia de obra, fiscalización, presupuestos y postventa de proyectos.", "ingeniero civil Ecuador, ingeniero civil Guayaquil, construcción, residencia de obra, fiscalización, administración de proyectos, presupuestos, planillaje"], "en": ["José Francisco Morales Pizco | Civil Engineer in Guayaquil, Ecuador", "Civil Engineer in Guayaquil, Ecuador, with over 6 years of work experience in site management, construction supervision, budgeting and project after-sales.", "civil engineer Ecuador, civil engineer Guayaquil, construction, site management, construction supervision, project administration, budgeting"]}};
var i18nObs=null,i18nBusy=false,everEn=false;
var T=window.I18N.t,A=['aria-label','alt','title'];
function pickLang(){
var q=new URLSearchParams(location.search).get('lang'),x;
try{x=localStorage.getItem('lang')}catch(e){}
var l=q||x||(/^en/i.test(navigator.language)?'en':'es');
return l==='en'?'en':'es';
}
var lang=pickLang();
function tr(v){
var k=v.trim().replace(/\s+/g,' ');
if(lang!=='en'||!k)return v;
var e=T[k]||k.replace(/^Nivel (\d)$/,'Level $1').replace(/^Área (\d) de (\d)$/,'Area $1 of $2').replace(/^Guayaquil, (2024)\.$/,'Guayaquil, $1.');
return e===k?v:v.replace(v.trim(),e);
}
function keep(o,key,cur,set){
var m=o['_'+key];
if(!m||m.out!==cur)m=o['_'+key]={es:cur};
m.out=tr(m.es);
if(m.out!==cur)set(m.out);
}
function splitSr(sr){
var box=sr.nextElementSibling;if(!box)return;
var w=box.querySelectorAll('.word');if(!w.length)return;
if(!sr._es)sr._es=sr.textContent;
var t=tr(sr._es),parts=t.split(' ');
if(sr.textContent!==t)sr.textContent=t;
for(var i=0;i<w.length;i++){
var v=i===w.length-1?parts.slice(i).join(' '):parts[i]||'';
if(w[i].textContent!==v)w[i].textContent=v;
}
}
function applyI18n(){
i18nBusy=false;
if(lang==='es'&&!everEn){
var linksEs=document.querySelectorAll('.lang a');
for(var le=0;le<linksEs.length;le++){
if(linksEs[le].dataset.l===lang)linksEs[le].setAttribute('aria-current','true');
else linksEs[le].removeAttribute('aria-current');
}
return;
}
if(lang==='en')everEn=true;
if(i18nObs)i18nObs.disconnect();
try{
var walker=document.createTreeWalker(document.body,4),n;
while((n=walker.nextNode())){
var p=n.parentElement;
if(!p||p.closest('script,style,.lang,.word,h1 [aria-hidden],.exp-card'))continue;
if(p.matches('.sr')&&p.nextElementSibling&&p.nextElementSibling.querySelector('.word'))continue;
keep(n,'t',n.data,function(v){n.data=v});
}
var els=document.querySelectorAll('[aria-label],[alt],[title]');
for(var i=0;i<els.length;i++){
var el=els[i];
if(el.closest('.lang'))continue;
for(var j=0;j<A.length;j++){
var a=A[j],c=el.getAttribute(a);
if(c)keep(el,a,c,function(v){el.setAttribute(a,v)});
}
}
var srs=document.querySelectorAll('.sr');
for(var s=0;s<srs.length;s++)splitSr(srs[s]);
var links=document.querySelectorAll('.lang a');
for(var l=0;l<links.length;l++){
if(links[l].dataset.l===lang)links[l].setAttribute('aria-current','true');
else links[l].removeAttribute('aria-current');
}
}finally{
if(i18nObs&&lang==='en')i18nObs.observe(document.body,{subtree:true,childList:true,characterData:true});
}
}
function setLang(l){
lang=l;
document.documentElement.lang=l;
var m=window.I18N.m[l];
document.title=m[0];
var d=document.querySelector('meta[name=description]');if(d)d.content=m[1];
var c=document.querySelector('link[rel=canonical]');
if(c)c.href='https://portafolio-civil-jose-morales.vercel.app/'+(l==='en'&&/[?&]lang=en/.test(location.search)?'?lang=en':'');
applyI18n();
}
i18nObs=new MutationObserver(function(){
if(!i18nBusy&&lang==='en'){i18nBusy=true;requestAnimationFrame(applyI18n)}
});
var langNav=document.querySelector('.lang');
if(langNav){
langNav.addEventListener('click',function(e){
var a=e.target.closest('a');if(!a)return;
e.preventDefault();
try{localStorage.setItem('lang',a.dataset.l)}catch(x){}
history.pushState(null,'','?lang='+a.dataset.l+location.hash);
setLang(a.dataset.l);
});
}
addEventListener('popstate',function(){var l=pickLang();if(l!==lang)setLang(l)});
setLang(lang);
var wa=document.querySelector('.wa');
function updateWa(){
if(!wa)return;
wa.href='https://wa.me/593993833835?text='+encodeURIComponent(document.documentElement.lang==='en'?'Hello José, I saw your portfolio and would like to get in touch.':'Hola Ing. José Morales, vi su portafolio y deseo contactarlo.');
}
updateWa();
var videoMounted=false;
var videoBtn=null,videoEl=null;
function syncVideoLang(){
if(!videoBtn||!videoEl)return;
var en=(document.documentElement.lang||'').indexOf('en')===0;
videoBtn.textContent=en?'▶ Watch presentation':'▶ Ver presentación';
videoEl.setAttribute('aria-label',en?'Presentation video':'Video de presentación');
}
function mountVideo(){
if(videoMounted)return true;
var h=document.getElementById('inicio'),t=h&&h.querySelector('.hero-copy h1');
if(!t||document.getElementById('vpres')){videoMounted=!!document.getElementById('vpres');return videoMounted}
videoMounted=true;
var c=document.createElement('div');
c.id='vpres';
c.innerHTML='<video src="presentacion.mp4" poster="/assets/img/video-poster.f150afd0.webp" preload="none" playsinline></video><button type="button"></button>';
videoEl=c.firstChild;videoBtn=c.lastChild;
syncVideoLang();
function play(){videoEl.controls=true;var p=videoEl.play();if(p)p.catch(function(){videoBtn.hidden=false})}
videoBtn.addEventListener('click',play);
videoEl.addEventListener('click',function(){if(!videoEl.controls)play()});
videoEl.addEventListener('play',function(){videoBtn.hidden=true});
videoEl.addEventListener('ended',function(){videoEl.controls=false;videoEl.load();videoBtn.hidden=false});
t.parentNode.insertBefore(c,t.nextSibling);
if('IntersectionObserver' in window){
new IntersectionObserver(function(e){
if(!e[0].isIntersecting&&!videoEl.paused&&!document.fullscreenElement)videoEl.pause();
},{threshold:.2}).observe(c);
}
scheduleRefresh(150);
return true;
}
var CARTA_URL='/Carta-de-Motivacion-Jose-Francisco-Morales.pdf';
var CARTA_FILE='Carta-de-Motivacion-Jose-Francisco-Morales.pdf';
var SVG_DOC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="m9.5 15.5 2.5 2.5 2.5-2.5"/></svg>';
var dlTimer=null,hideTimer=null,toastEl=null;
function esEn(){return (document.documentElement.lang||'').indexOf('en')===0}
function descargarCarta(){
var link=document.createElement('a');
link.href=CARTA_URL;link.download=CARTA_FILE;link.style.display='none';
document.body.appendChild(link);link.click();
setTimeout(function(){if(link.parentNode)link.parentNode.removeChild(link)},250);
}
function asegurarToast(){
if(toastEl)return toastEl;
var el=document.createElement('div');
el.id='dl-toast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');
el.innerHTML='<span class="dl-msg"></span><a class="dl-fallback" href="'+CARTA_URL+'" download="'+CARTA_FILE+'"></a><button type="button" aria-label="Cerrar">&times;</button>';
el.querySelector('button').addEventListener('click',function(){clearTimeout(hideTimer);el.classList.remove('show')});
document.body.appendChild(el);toastEl=el;syncCartaLang();return el;
}
function syncCartaLang(){
var en=esEn();
var boxes=document.querySelectorAll('.carta-extra');
for(var i=0;i<boxes.length;i++){
var note=boxes[i].querySelector('.carta-note');
var txt=boxes[i].querySelector('.carta-link-text');
var n=en?'Downloading the CV also downloads the letter.':'Al descargar el CV también se descarga la carta.';
var t=en?'Motivation letter (PDF)':'Carta de motivación (PDF)';
if(note&&note.textContent!==n)note.textContent=n;
if(txt&&txt.textContent!==t)txt.textContent=t;
}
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
function mountCartaExtras(){
var sels=['#inicio .actions','#contacto .actions'],ok=true;
for(var i=0;i<sels.length;i++){
var actions=document.querySelector(sels[i]);
if(!actions){ok=false;continue}
var next=actions.nextElementSibling;
if(next&&next.classList&&next.classList.contains('carta-extra'))continue;
var box=document.createElement('div');
box.className='carta-extra';
box.innerHTML='<span class="carta-note"></span><a class="carta-link" href="'+CARTA_URL+'" download="'+CARTA_FILE+'">'+SVG_DOC+'<span class="carta-link-text"></span></a>';
actions.parentNode.insertBefore(box,actions.nextSibling);
}
syncCartaLang();
return ok;
}
document.addEventListener('click',function(e){
var a=e.target&&e.target.closest&&e.target.closest('a[href*="CV-Jose-Francisco-Morales.pdf"]');
if(!a)return;
clearTimeout(dlTimer);dlTimer=setTimeout(descargarCarta,500);
var el=asegurarToast();syncCartaLang();el.classList.add('show');
clearTimeout(hideTimer);hideTimer=setTimeout(function(){el.classList.remove('show')},10000);
});
var EXPERIENCIAS_DATA=[
{id:'granfinpac',periodo:'2016–2017',nivelEs:'Planta baja',nivelEn:'Ground floor',empresaEs:'GRANFINPAC GRUPO PAPELERO',empresaEn:'GRANFINPAC GRUPO PAPELERO',cargoEs:'Obrero de planta',cargoEn:'Plant worker',respEs:[],respEn:[]},
{id:'mtop',periodo:'2017–2018',nivelEs:'Nivel 1',nivelEn:'Level 1',empresaEs:'MINISTERIO DE TRANSPORTE Y OBRAS PÚBLICAS',empresaEn:'MINISTRY OF TRANSPORT AND PUBLIC WORKS',cargoEs:'Prácticas preprofesionales en diseño vial',cargoEn:'Pre-professional internship in road design',respEs:['Participación en actividades del área de diseño vial.','Asistencia técnica durante las prácticas.','240 horas certificadas.'],respEn:['Participation in road design department activities.','Technical assistance during the internship.','240 certified hours.']},
{id:'conbaquerizo',periodo:'2019–2021',nivelEs:'Nivel 2',nivelEn:'Level 2',empresaEs:'CONBAQUERIZO',empresaEn:'CONBAQUERIZO',cargoEs:'Residente de Obras y Acabados',cargoEn:'Site & Finishes Resident Engineer',respEs:['Supervisión de obra civil y acabados.','Control de calidad.','Coordinación de cuadrillas.'],respEn:['Supervision of civil works and finishes.','Quality control.','Work crew coordination.']},
{id:'pmj',periodo:'2021–2022',nivelEs:'Nivel 3',nivelEn:'Level 3',empresaEs:'PMJ ARQUITECTOS',empresaEn:'PMJ ARQUITECTOS',cargoEs:'Planillas – Residente de Obras',cargoEn:'Progress Billing – Site Resident Engineer',respEs:['Planillaje técnico.','Administración de proyectos arquitectónicos.','Liquidaciones.','Verificación de trabajos ejecutados.'],respEn:['Technical progress billing.','Administration of architectural projects.','Final settlements and close-outs.','Verification of completed works.'],featured:{badgeEs:'Proyecto destacado',badgeEn:'Featured project',titleEs:'MULTICINES MALL DEL RÍO',titleEn:'MULTICINES MALL DEL RÍO',descEs:'Construcción de 11 salas de cine en Guayaquil.',descEn:'Construction of 11 cinema screens in Guayaquil.',budgetLabelEs:'Monto ejecutado',budgetLabelEn:'Executed budget',budgetEs:'USD 3.513.834,94',budgetEn:'USD 3,513,834.94'}},
{id:'castillo',periodo:'2022–2023',nivelEs:'Nivel 4',nivelEn:'Level 4',empresaEs:'CASTILLO CONSTRUCCIONES',empresaEn:'CASTILLO CONSTRUCCIONES',cargoEs:'Residente de Obras – Planillador',cargoEn:'Site Resident Engineer – Progress Billing',respEs:['Control de avance de obra.','Coordinación de personal.','Elaboración de planillas.','Cálculo de cantidades de obra.'],respEn:['Site progress control.','Crew coordination.','Preparation of progress payment sheets.','Quantity take-offs and calculations.']},
{id:'avs',periodo:'2023–2024',nivelEs:'Nivel 5',nivelEn:'Level 5',empresaEs:'AVS INGENIERÍA',empresaEn:'AVS INGENIERÍA',cargoEs:'Inspector de Obra',cargoEn:'Construction Inspector',respEs:['Inspección de trabajos según planos.','Registro de avances.','Reporte de observaciones.'],respEn:['Inspection of works according to drawings.','Progress tracking and logging.','Observation reporting.'],project:{kickerEs:'Proyecto',kickerEn:'Project',nameEs:'Proyecto Suzuki-SEDEMI.',nameEn:'Suzuki-SEDEMI Project.'}},
{id:'campana',periodo:'2024–2025',nivelEs:'Nivel 6',nivelEn:'Level 6',empresaEs:'GRUPO CAMPANA',empresaEn:'GRUPO CAMPANA',cargoEs:'Residente de Obras',cargoEn:'Site Resident Engineer',respEs:['Control diario de obra, personal y materiales.','Seguimiento de cronogramas.','Verificación de calidad y seguridad de los trabajos.'],respEn:['Daily control of site operations, workforce, and materials.','Schedule tracking and monitoring.','Verification of work quality and safety.']},
{id:'grupasa',periodo:'2025–2026',nivelEs:'Nivel 7',nivelEn:'Level 7',empresaEs:'GRUPASA GRUPO PAPELERO',empresaEn:'GRUPASA GRUPO PAPELERO',cargoEs:'Coordinador de Servicios Generales',cargoEn:'General Services Coordinator',respEs:['Coordinación de mantenimiento y servicios generales.','Supervisión de proveedores.','Atención de requerimientos de áreas internas.'],respEn:['Coordination of maintenance and general services.','Supervision of suppliers and contractors.','Handling requests from internal departments.']},
{id:'pronobis',periodo:'2026–2027',nivelEs:'Nivel 8',nivelEn:'Level 8',empresaEs:'PRONOBIS',empresaEn:'PRONOBIS',cargoEs:'Especialista de Postventa de Proyectos',cargoEn:'Project After-Sales Specialist',respEs:['Inspección y seguimiento de requerimientos de postventa.','Coordinación de reparaciones con contratistas y clientes.','Seguimiento de novedades técnicas y soluciones.'],respEn:['Inspection and follow-up of after-sales requests.','Coordination of repairs with contractors and clients.','Tracking of technical issues and solutions.']}
];
var SVG_CHEV='<svg class="exp-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
var SVG_UP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';
var SVG_STAR='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z"/></svg>';
var SVG_BLDG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 11h1M14 11h1M9 15h1M14 15h1"/></svg>';
var openState={},tlMounted=false,lineEl=null,spineCache=[];
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function renderCard(item,en,isOpen){
var empresa=en?item.empresaEn:item.empresaEs,cargo=en?item.cargoEn:item.cargoEs,nivel=en?item.nivelEn:item.nivelEs,resp=en?item.respEn:item.respEs;
var btnId='exp-btn-'+item.id,panelId='exp-panel-'+item.id;
var ctaText=isOpen?(en?'Hide details':'Ocultar detalles'):(en?'View details':'Ver detalles');
var lessText=en?'Show less':'Ver menos',respTitle=en?'Responsibilities':'Responsabilidades';
var bodyHtml='';
if(resp&&resp.length){
bodyHtml+='<p class="exp-body-label">'+esc(respTitle)+'</p><ul class="exp-list">';
for(var j=0;j<resp.length;j++)bodyHtml+='<li>'+esc(resp[j])+'</li>';
bodyHtml+='</ul>';
}
if(item.project){
bodyHtml+='<div class="exp-proj"><span class="exp-proj-icon">'+SVG_BLDG+'</span><div class="exp-proj-meta"><span class="exp-proj-kicker">'+esc(en?item.project.kickerEn:item.project.kickerEs)+'</span><span class="exp-proj-name">'+esc(en?item.project.nameEn:item.project.nameEs)+'</span></div></div>';
}
if(item.featured){
var f=item.featured;
bodyHtml+='<div class="exp-featured"><span class="exp-feat-badge">'+SVG_STAR+' '+esc(en?f.badgeEn:f.badgeEs)+'</span><h4 class="exp-feat-title">'+esc(en?f.titleEn:f.titleEs)+'</h4><p class="exp-feat-desc">'+esc(en?f.descEn:f.descEs)+'</p><div class="exp-budget"><span class="exp-budget-label">'+esc(en?f.budgetLabelEn:f.budgetLabelEs)+'</span><span class="exp-budget-num">'+esc(en?f.budgetEn:f.budgetEs)+'</span></div></div>';
}
bodyHtml+='<div class="exp-footer'+(resp&&resp.length?'':' no-list')+'"><button type="button" class="exp-less" data-exp-close="'+item.id+'" aria-controls="'+panelId+'">'+SVG_UP+'<span>'+esc(lessText)+'</span></button></div>';
return '<button type="button" class="exp-toggle" id="'+btnId+'" data-exp-toggle="'+item.id+'" aria-expanded="'+(isOpen?'true':'false')+'" aria-controls="'+panelId+'"><span class="exp-top"><time>'+esc(item.periodo)+'</time><span class="exp-level">'+esc(nivel)+'</span></span><h3>'+esc(empresa)+'</h3><p class="exp-role">'+esc(cargo)+'</p><span class="exp-cta"><span>'+esc(ctaText)+'</span>'+SVG_CHEV+'</span></button><div class="exp-panel" id="'+panelId+'" role="region" aria-labelledby="'+btnId+'"><div class="exp-panel-inner"><div class="exp-body">'+bodyHtml+'</div></div></div>';
}
function syncTimelineLang(){
if(!lineEl)return;
var en=esEn();
var steps=lineEl.querySelectorAll('li.step[data-exp-id]');
for(var s=0;s<steps.length;s++){
var id=steps[s].getAttribute('data-exp-id'),item=null;
for(var i=0;i<EXPERIENCIAS_DATA.length;i++){if(EXPERIENCIAS_DATA[i].id===id){item=EXPERIENCIAS_DATA[i];break}}
if(!item)continue;
var card=steps[s].querySelector('.entry.exp-card');
if(card)card.innerHTML=renderCard(item,en,!!openState[id]);
}
}
function setExpanded(id,open,returnFocus){
openState[id]=open;
var li=lineEl&&lineEl.querySelector('li.step[data-exp-id="'+id+'"]');
if(!li)return;
li.classList.toggle('exp-open',open);
var btn=li.querySelector('.exp-toggle');
if(btn){
btn.setAttribute('aria-expanded',open?'true':'false');
var en=esEn(),lbl=btn.querySelector('.exp-cta > span');
if(lbl)lbl.textContent=open?(en?'Hide details':'Ocultar detalles'):(en?'View details':'Ver detalles');
if(returnFocus)btn.focus({preventScroll:true});
}
scheduleRefresh(460);
}
function updateSpineNodes(){
if(!spineCache.length)return;
var cutoff=window.scrollY+window.innerHeight*0.64;
for(var i=0;i<spineCache.length;i++){
var c=spineCache[i],lit=c.top<cutoff;
if(lit!==c.lit){c.lit=lit;c.li.classList.toggle('exp-lit',lit)}
}
}
function measureSpine(){
if(!lineEl)return;
var steps=lineEl.querySelectorAll('li.step');
var sy=window.scrollY;
var tops=[];
for(var i=0;i<steps.length;i++){
var node=steps[i].querySelector('.node');
tops.push(node?node.getBoundingClientRect().top+sy:0);
}
spineCache=[];
for(var j=0;j<steps.length;j++){
spineCache.push({li:steps[j],top:tops[j],lit:steps[j].classList.contains('exp-lit')});
}
updateSpineNodes();
}
function mountTimeline(){
if(tlMounted)return true;
var line=document.querySelector('#trayectoria .line');
if(!line)return false;
var steps=line.querySelectorAll('li.step');
if(steps.length!==EXPERIENCIAS_DATA.length)return false;
tlMounted=true;lineEl=line;
var en=esEn();
for(var i=0;i<steps.length;i++){
var item=EXPERIENCIAS_DATA[i];
steps[i].setAttribute('data-exp-id',item.id);
steps[i].classList.remove('aparece','oculto');
var entry=steps[i].querySelector('.entry');
if(entry){entry.classList.add('exp-card');entry.innerHTML=renderCard(item,en,false)}
}
line.addEventListener('click',function(e){
var toggle=e.target&&e.target.closest&&e.target.closest('[data-exp-toggle]');
if(toggle){var id=toggle.getAttribute('data-exp-toggle');setExpanded(id,!openState[id],false);return}
var closer=e.target&&e.target.closest&&e.target.closest('[data-exp-close]');
if(closer)setExpanded(closer.getAttribute('data-exp-close'),false,true);
});
document.addEventListener('keydown',function(e){
if(e.key!=='Escape')return;
var active=document.activeElement;
var li=active&&active.closest&&active.closest('#trayectoria li.step.exp-open[data-exp-id]');
if(li)setExpanded(li.getAttribute('data-exp-id'),false,true);
});
if('IntersectionObserver' in window){
var io=new IntersectionObserver(function(entries){
for(var k=0;k<entries.length;k++){
if(entries[k].isIntersecting){entries[k].target.classList.add('exp-in');io.unobserve(entries[k].target)}
}
},{rootMargin:'0px 0px -8% 0px',threshold:0.08});
for(var s=0;s<steps.length;s++)io.observe(steps[s]);
}else{
for(var s2=0;s2<steps.length;s2++)steps[s2].classList.add('exp-in');
}
onLayoutChange(measureSpine);
var spRaf=0;
addEventListener('scroll',function(){
if(spRaf)return;
spRaf=requestAnimationFrame(function(){spRaf=0;updateSpineNodes()});
},{passive:true});
measureSpine();
return true;
}
var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var prog=document.createElement('div');prog.id='scroll-prog';prog.setAttribute('aria-hidden','true');
var progBar=document.createElement('i');prog.appendChild(progBar);document.body.appendChild(prog);
var topBtn=document.createElement('button');topBtn.id='to-top';topBtn.type='button';
topBtn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>';
function syncTopLang(){var lbl=esEn()?'Back to top':'Volver arriba';topBtn.setAttribute('aria-label',lbl);topBtn.setAttribute('title',lbl)}
syncTopLang();
topBtn.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduced?'auto':'smooth'})});
document.body.appendChild(topBtn);
var maxScroll=1,navCache=[],lastRatio='',lastShow=null,lastActive='';
function measureScrollUI(){
maxScroll=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
var links=document.querySelectorAll('header nav.nav-wide a[href^="#"]');
var cache=[];
for(var i=0;i<links.length;i++){
var id=links[i].getAttribute('href').slice(1);
var sec=document.getElementById(id);
if(sec)cache.push({id:id,el:links[i],top:sec.getBoundingClientRect().top+window.scrollY});
}
navCache=cache;
updateScrollUI();
}
function updateScrollUI(){
var sy=window.scrollY;
var ratio=Math.max(0,Math.min(1,sy/maxScroll)).toFixed(4);
if(ratio!==lastRatio){lastRatio=ratio;progBar.style.transform='scaleX('+ratio+')'}
var show=sy>600;
if(show!==lastShow){lastShow=show;topBtn.classList.toggle('show',show)}
var current='',marker=sy+Math.max(140,window.innerHeight*0.28);
for(var i=0;i<navCache.length;i++){
if(navCache[i].top<=marker)current=navCache[i].id;
}
if(current!==lastActive){
lastActive=current;
for(var j=0;j<navCache.length;j++){
if(navCache[j].id===current)navCache[j].el.setAttribute('aria-current','location');
else navCache[j].el.removeAttribute('aria-current');
}
}
}
onLayoutChange(measureScrollUI);
var uiRaf=0;
addEventListener('scroll',function(){
if(uiRaf)return;
uiRaf=requestAnimationFrame(function(){uiRaf=0;updateScrollUI()});
},{passive:true});
new MutationObserver(function(){
updateWa();syncVideoLang();syncCartaLang();syncTimelineLang();syncTopLang();
}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
var indMounted=false,proyMounted=false,hobMounted=false,cartaMounted=false;
function injectHobbiesNav(){
var navs=document.querySelectorAll('nav');
for(var i=0;i<navs.length;i++){
var nav=navs[i];
var c=nav.querySelector('a[href="#contacto"]');
if(!c||nav.querySelector('a[href="#hobbies"]'))continue;
var a=document.createElement('a');
a.href='#hobbies';a.textContent='Hobbies';
(function(navEl){
a.addEventListener('click',function(e){
e.preventDefault();
if(navEl.id==='menu'){var b=document.querySelector('header button');b&&b.click()}
setTimeout(function(){var h=document.getElementById('hobbies');h&&h.scrollIntoView({behavior:'smooth'})},450);
});
})(nav);
nav.insertBefore(a,c);
}
}
function tryMountAll(){
var changed=false;
if(!indMounted){
var sec=document.getElementById('habilidades');
if(sec){
indMounted=true;
if(!document.getElementById('indicadores')){
var d=document.createElement('section');d.id='indicadores';d.setAttribute('data-cover','');d.innerHTML=IND_HTML;
sec.parentNode.insertBefore(d,sec);changed=true;
}
}
}
if(!proyMounted){
var g=document.querySelector('#proyectos .gallery');
if(g){
proyMounted=true;
var p=document.createElement('div');p.className='mas-proyectos';p.innerHTML=PROY_HTML;
g.parentNode.insertBefore(p,g.nextSibling);changed=true;
}
}
if(!hobMounted){
var ct=document.querySelector('section.contact');
if(ct){
hobMounted=true;
if(!document.getElementById('hobbies')){
var hb=document.createElement('section');hb.id='hobbies';hb.setAttribute('data-cover','');hb.innerHTML=HOB_HTML;
ct.parentNode.insertBefore(hb,ct);changed=true;
}
}
}
injectHobbiesNav();
if(!areasMounted)areasMounted=mountAreas();
if(!tlMounted)tlMounted=mountTimeline();
if(!videoMounted)videoMounted=mountVideo();
if(!cartaMounted)cartaMounted=mountCartaExtras();
observePauseTargets();
pintar();
if(changed){
scheduleRefresh(120);
if(lang==='en')requestAnimationFrame(applyI18n);
}
}
var mountRaf=0,disconnectScheduled=false;
document.addEventListener('click',function(e){
if(e.target&&e.target.closest&&e.target.closest('header button')){
requestAnimationFrame(function(){setTimeout(injectHobbiesNav,40)});
}
});
var mountObs=new MutationObserver(function(){
if(mountRaf)return;
mountRaf=requestAnimationFrame(function(){
mountRaf=0;
tryMountAll();
if(!disconnectScheduled&&indMounted&&proyMounted&&hobMounted&&areasMounted&&tlMounted&&videoMounted&&cartaMounted){
disconnectScheduled=true;
setTimeout(function(){mountObs.disconnect()},5000);
}
});
});
var appRoot=document.getElementById('app')||document.body;
mountObs.observe(appRoot,{childList:true,subtree:true});
tryMountAll();
addEventListener('load',function(){
tryMountAll();
scheduleRefresh(250);
});
})();