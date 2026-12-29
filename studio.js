'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const allClips=[{"key":"reel","name":"Showreel","audio":true,"duration":"00:16","audioFile":"reel-audio.mp4","audioLabel":"Bande-son instrumentale · volume réglable"},{"key":"ajam","name":"AJAM — Le goût de la fraîcheur","audio":true,"duration":"00:49","title":"AJAM — Le goût de la fraîcheur","desc":"Spot publicitaire : de la production maraîchère à la vente. Une mise en valeur du produit et de son univers de marque."},{"key":"boisson","name":"Spot boisson","audio":true,"duration":"00:44","title":"Spot boisson","desc":"Une mise en scène de bouteilles, de matières et de lumières, avec animation produit."},{"key":"zo","name":"ZÔ","audio":true,"duration":"00:10","title":"ZÔ, Cotonou pétille","desc":"Création personnelle : un film produit en 3D pour une boisson fictive, avec assistance IA.","audioFile":"zo-audio.mp4","audioLabel":"Son original · volume réglable"},{"key":"agritalk","name":"Agri-Talk","audio":true,"duration":"00:45"},{"key":"faty","name":"Pretty Zen Lady","audio":true,"duration":"00:28"},{"key":"beda","name":"ONG BEDA","audio":true,"duration":"00:44"},{"key":"trapstar","name":"Trapstar — Real Shop","audio":true,"duration":"00:15"},{"key":"sodia","name":"Sodia — Transport instantané","audio":true,"duration":"00:31"},{"key":"ccrb","name":"CCRB — Documentaire 2024","audio":true,"duration":"00:55","kind":"Documentaire · reportage","desc":"CCRB 2024 : agriculture, témoignages et images de terrain.","shape":"horizontal","full":"https://drive.google.com/file/d/18ns4v11eTYECoNUQP5ASHaBcLplfb1Ry/view"},{"key":"bee","name":"Déclin des populations d’abeilles","audio":true,"duration":"00:35"},{"key":"kcoa","name":"SPG-Bénin — Projet KCOA","audio":true,"duration":"00:40"},{"key":"bh-reel","name":"Showreel Behance","duration":"00:21","kind":"Sélection vidéo","desc":"Bande-démo historique du portfolio Behance.","shape":"horizontal","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/SpDFdFPhf-u/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"solar","name":"Solar Energy","duration":"00:19","audio":true,"kind":"Publicité · énergie","desc":"Spot de marque en format vertical.","shape":"vertical"},{"key":"electrozone","name":"Electrozone — Grande promotion de fin d’année","audio":true,"duration":"00:49","title":"Electrozone — Grande promotion de fin d’année","desc":"Spot de fin d’année : motion design, habillage promotionnel et présentation du showroom."},{"key":"electrozone-court","name":"Electrozone — Spot showroom","audio":true,"duration":"00:10","title":"Electrozone — Spot showroom","desc":"Version courte : présentation du showroom, des marques distribuées et de la signature commerciale."},{"key":"octepa","name":"Octepa — Hook 01","duration":"01:09","audio":true,"kind":"UGC · e-commerce","desc":"Publicité du masque de sommeil : mise en situation, accroche, produit et sous-titres.","shape":"vertical"},{"key":"octepa2","name":"Octepa — Hook 02","duration":"00:22","audio":true,"kind":"UGC · variante","desc":"Extrait de la deuxième accroche de campagne.","shape":"vertical","full":"https://drive.google.com/file/d/1Cas2bkbb_B8TIPQSNJGr1yh42LBu4bRY/view"},{"key":"octepa3","name":"Octepa — Hook 03","duration":"00:22","audio":true,"kind":"UGC · variante","desc":"Extrait de la troisième accroche de campagne.","shape":"vertical","full":"https://drive.google.com/file/d/1-gNfoKXk0k2zgFUVjsRU9EqTWQJxwTdP/view"},{"key":"couette","name":"La Couette","duration":"00:30","audio":true,"kind":"Publicité produit","desc":"Montage publicitaire produit et mise en valeur de la literie.","shape":"square"},{"key":"architecture","name":"Architecture","duration":"01:14","kind":"Talking head · short","desc":"Montage d’une prise de parole dédiée à l’architecture.","shape":"vertical","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/NxZ9WPY6-ee/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"skincare","name":"Skincare","duration":"00:26","kind":"Social · contenu éducatif","desc":"Format social éducatif autour des soins de la peau.","shape":"vertical","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/TuwBZ7_Qbd_/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"workshops","name":"Workshops","duration":"00:40","audio":true,"kind":"Publicité éducative","desc":"Campagne publicitaire pédagogique présentée dans le portfolio Behance.","shape":"horizontal"},{"key":"halabi","name":"Maître Halabi","duration":"00:30","audio":true,"kind":"Publicité · expertise","desc":"Montage publicitaire d’un professionnel du droit.","shape":"horizontal"},{"key":"nbd","name":"NBD — Campagne 02","duration":"00:45","audio":true,"kind":"Publicité · Meta Ads","desc":"Extrait de la deuxième publicité NBD.","shape":"horizontal","full":"https://drive.google.com/file/d/1y0GPpQTFpOmTB1HekfZ9kj7H40dmjl4L/view"},{"key":"nbd3","name":"NBD — Campagne 03","duration":"00:35","audio":true,"kind":"Publicité · Meta Ads","desc":"Extrait de la troisième publicité NBD.","shape":"horizontal","full":"https://drive.google.com/file/d/1ZRmVTnlhvCHjpP-KNsUHXZDVrjDJIzkJ/view"},{"key":"laeticia","name":"Laeticia — Vidéo 9","duration":"00:45","audio":true,"kind":"Face caméra · short","desc":"Vidéo pédagogique sur les options de naissance, montage et sous-titrage.","shape":"vertical","full":"https://drive.google.com/file/d/11jDwr-wIO0u-ihw92ow65jOVdtVIee17/view"},{"key":"pendjari","name":"Pendjari — Documentaire","duration":"01:50","audio":true,"kind":"Documentaire · nature","desc":"Documentaire original présenté dans le portfolio Behance.","shape":"horizontal","full":"https://drive.google.com/file/d/1swNb2yijLD5DnjPvRTtpGTgaC1YM4Y-t/view"},{"key":"learning","name":"Learning & IA","duration":"01:10","kind":"Motion éducatif","desc":"Vidéo pédagogique en motion design.","shape":"horizontal","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/3rVNQtgKRsz/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"locapay","name":"Locapay","duration":"01:10","kind":"App · Motion design","desc":"Présentation visuelle d’une application de location immobilière.","shape":"horizontal","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/NQNuE-StbgQ/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.instagram.com/eleakim_brunel/reel/DWCHsEJjDdG/"},{"key":"xtop","name":"XTOP","duration":"00:59","kind":"App · Motion design","desc":"Film de présentation de produit et mouvement d’interface.","shape":"horizontal","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/68rxExpTgB5/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"momotrans","name":"MomoTrans — Présentation","duration":"00:49","audio":true,"kind":"App · Motion design","desc":"Présentation animée des fonctionnalités et de l’interface de gestion mobile.","shape":"horizontal"},{"key":"zibaa","name":"Zibaa Cash — Vérification de solde","duration":"01:05","audio":true,"kind":"Fintech · Motion design éducatif","desc":"Tutoriel animé : consulter le solde de son compte Zibaa Cash. Personnage illustré et démonstration pas à pas de l’interface mobile.","shape":"horizontal"},{"key":"wimmov","name":"Wimmov","duration":"FILM","kind":"Montage long format","desc":"Vidéo longue originale du portfolio Behance.","shape":"horizontal","audio":false,"embed":"https://drive.google.com/file/d/1rhAtp79F2V9ibyVrugo_2R9MBr1YMAnH/preview","full":"https://drive.google.com/file/d/1rhAtp79F2V9ibyVrugo_2R9MBr1YMAnH/view"},{"key":"ony1","name":"Onypets — Film 01","duration":"00:28","kind":"Création IA · UGC","desc":"Création publicitaire avec assistance IA.","shape":"vertical","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/ERHBTsBhyRt/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"ony2","name":"Onypets — Film 02","duration":"00:27","kind":"Création IA · UGC","desc":"Seconde version du film publicitaire.","shape":"vertical","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/9FizZVxuZzN/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"bhavox1","name":"BHAVOX — Mode 01","duration":"00:48","kind":"Création IA · Mode","desc":"Vidéo de mode et lingerie avec assistance IA.","shape":"vertical","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/4WLozF7FRgX/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"bhavox2","name":"BHAVOX — Mode 02","duration":"00:47","kind":"Création IA · Mode","desc":"Deuxième film de la série mode et produit.","shape":"vertical","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/BCePEFhU_aa/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"bhavox3","name":"BHAVOX — Mode 03","duration":"00:55","kind":"Création IA · Mode","desc":"Troisième film de la série mode et produit.","shape":"vertical","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/LIKLw9JpEqN/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"motion1","name":"More Motion — Animation graphique","duration":"00:15","kind":"Motion design · archives","desc":"Extrait de motion design du portfolio historique.","shape":"horizontal","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/P3oNqN-647L/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"theatre","name":"Bande-annonce théâtre","duration":"01:10","kind":"Événement · spectacle","desc":"Montage du spectacle de La Compagnie du Mardi.","shape":"horizontal","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/4P56kcIIN7x/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"motion3","name":"Communication — Motion design","duration":"01:05","kind":"Motion design · archives","desc":"Film historique de communication graphique.","shape":"horizontal","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/74tuANitAfv/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"motion4","name":"Film long — Archives","duration":"02:19","kind":"Montage · archives","desc":"Exemple de montage long format publié sur Behance.","shape":"horizontal","audio":false,"embed":"https://www-ccv.adobe.io/v1/player/ccv/MmRYNs6QtbN/embed?api_key=behance1&bgcolor=%23191919","full":"https://www.behance.net/gallery/213670729/Video-Editing-Portfolio-Social-Ads-UGC-Shorts"},{"key":"cv","name":"CV vidéo — Brunel Koukponou","duration":"00:38","audio":true,"kind":"Présentation · CV Motion","desc":"Vidéo de présentation professionnelle, avec voix et montage originaux.","shape":"horizontal"},{"key":"cgi-lapaire-volume","name":"Lapaire — Lunettes — Sans matériaux","duration":"00:05","kind":"CGI 3D · Concept personnel","desc":"Étude de montures, reflets et détails mécaniques. Géométrie brute, sans textures. Étude créative, non commandée par la marque.","shape":"horizontal","audio":true,"audioFile":"cgi-lapaire-volume-audio.mp4","audioLabel":"Sound design · volume réglable"},{"key":"cgi-lapaire-matieres","name":"Lapaire — Lunettes — Transition des matières","duration":"00:05","kind":"CGI 3D · Concept personnel","desc":"Étude de montures, reflets et détails mécaniques. Du modèle brut au rendu texturé, avec le même mouvement de caméra. Étude créative, non commandée par la marque.","shape":"horizontal","audio":true,"audioFile":"cgi-lapaire-matieres-audio.mp4","audioLabel":"Sound design · volume réglable"},{"key":"cgi-lapaire-final","name":"Lapaire — Lunettes — Rendu final","duration":"00:05","kind":"CGI 3D · Concept personnel","desc":"Étude de montures, reflets et détails mécaniques. Éclairage et textures travaillés, mise en scène produit. Étude créative, non commandée par la marque.","shape":"horizontal","audio":true,"audioFile":"cgi-lapaire-final-audio.mp4","audioLabel":"Sound design · volume réglable"},{"key":"cgi-cave-volume","name":"La Cave Coquine — Produits — Sans matériaux","duration":"00:06","kind":"CGI 3D · Concept personnel","desc":"Étude CGI non explicite : matières silicone et métal. Géométrie brute, sans textures. Étude créative, non commandée par la marque.","shape":"horizontal","audio":true,"audioFile":"cgi-cave-volume-audio.mp4","audioLabel":"Sound design · volume réglable"},{"key":"cgi-cave-matieres","name":"La Cave Coquine — Produits — Transition des matières","duration":"00:06","kind":"CGI 3D · Concept personnel","desc":"Étude CGI non explicite : matières silicone et métal. Du modèle brut au rendu texturé, avec le même mouvement de caméra. Étude créative, non commandée par la marque.","shape":"horizontal","audio":true,"audioFile":"cgi-cave-matieres-audio.mp4","audioLabel":"Sound design · volume réglable"},{"key":"cgi-cave-final","name":"La Cave Coquine — Produits — Rendu final","duration":"00:06","kind":"CGI 3D · Concept personnel","desc":"Étude CGI non explicite : matières silicone et métal. Éclairage et textures travaillés, mise en scène produit. Étude créative, non commandée par la marque.","shape":"horizontal","audio":true,"audioFile":"cgi-cave-final-audio.mp4","audioLabel":"Sound design · volume réglable"},{"key":"cgi-smoothiiz-volume","name":"Smoothiiz — Boisson — Sans matériaux","duration":"00:05","kind":"CGI 3D · Concept personnel","desc":"Étude produit : fruits, condensation et animation de liquide. Géométrie brute, sans textures. Étude créative, non commandée par la marque.","shape":"horizontal","audio":true,"audioFile":"cgi-smoothiiz-volume-audio.mp4","audioLabel":"Sound design · volume réglable"},{"key":"cgi-smoothiiz-matieres","name":"Smoothiiz — Boisson — Transition des matières","duration":"00:05","kind":"CGI 3D · Concept personnel","desc":"Étude produit : fruits, condensation et animation de liquide. Du modèle brut au rendu texturé, avec le même mouvement de caméra. Étude créative, non commandée par la marque.","shape":"horizontal","audio":true,"audioFile":"cgi-smoothiiz-matieres-audio.mp4","audioLabel":"Sound design · volume réglable"},{"key":"cgi-smoothiiz-final","name":"Smoothiiz — Boisson — Rendu final","duration":"00:05","kind":"CGI 3D · Concept personnel","desc":"Étude produit : fruits, condensation et animation de liquide. Éclairage et textures travaillés, mise en scène produit. Étude créative, non commandée par la marque.","shape":"horizontal","audio":true,"audioFile":"cgi-smoothiiz-final-audio.mp4","audioLabel":"Sound design · volume réglable"},{"key":"welove-clay","name":"WeLoveEya — Sans matériaux","duration":"00:07","audio":true,"kind":"3D · Modèle brut","desc":"Extrait du rendu brut original, sans matériaux.","shape":"horizontal","audioFile":"welove-clay-audio.mp4","audioLabel":"Bande-son WeLoveEya · volume réglable"},{"key":"welove-finish","name":"WeLoveEya — Rendu final avec matériaux","duration":"00:07","audio":true,"kind":"3D · Rendu final","desc":"Le même modèle et la même caméra dans leur rendu final original.","shape":"horizontal","audioFile":"welove-finish-audio.mp4","audioLabel":"Son original · volume réglable"},{"key":"welove-bella","name":"WeLoveEya — Bella","duration":"00:10","audio":true,"kind":"3D · Extrait de titre","desc":"Animation typographique 3D pour l’événement WeLoveEya.","shape":"horizontal","audioFile":"welove-bella-audio.mp4","audioLabel":"Bande-son WeLoveEya · volume réglable"},{"key":"welove-rafale","name":"WeLoveEya — Rafale","duration":"00:10","audio":true,"kind":"3D · Extrait de titre","desc":"Animation typographique 3D pour l’événement WeLoveEya.","shape":"horizontal","audioFile":"welove-rafale-audio.mp4","audioLabel":"Bande-son WeLoveEya · volume réglable"}]
const playable=['cv','pendjari','momotrans','welove-clay'].slice(0,3).map((k,i)=>({...allClips.find(p=>p.key===k),note:['CV vidéo','Documentaire','Motion design'][i]}))
const get=key=>allClips.find(p=>p.key===key)
const svg=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const path=(p,ext='mp4')=>'assets/'+(ext==='mp4'&&p.audioFile?p.audioFile:p.key+'.'+ext)
const iris=$('#iris'),small=$('#small'),dialog=$('#viewer'),film=$('#film'),card=$('#pass'),swing=$('.swing')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const economy=navigator.connection?.saveData || (navigator.deviceMemory||8)<=2
const scenes=$$('.scene4'),videos=$$('.chapter video')
const inView=new Set(), scores=new Map()
let stopped=reduced.matches,autoVideo=!economy,clip=null,chosen=null,returnTo=null,currentFilter='all'
let pending=false,raf=0
function run(v,on){if(on){if(v.paused)v.play().catch(()=>{})}else if(!v.paused)v.pause()}
function sync(){
 const ok=!dialog.open&&!document.hidden&&!stopped
 const front=ok && inView.has(card)
 run(iris,front&&autoVideo&&!clip&&reverse)
 run(small,front&&autoVideo&&!!clip)
 if(front&&!raf&&!reduced.matches)raf=requestAnimationFrame(update)
 let best=null,rate=0
 if(ok&&autoVideo&&!front)for(const v of videos){
  const n=scores.get(v)||0
  if(n<.08||v.closest('.chapter').hidden)continue
  const r=v.getBoundingClientRect()
  const center=Math.abs((r.top+r.bottom)/2-innerHeight*.5)/innerHeight
  const rank=n/(1+center*1.6)
  if(rank>rate){rate=rank;best=v}
 }
 for(const v of videos){
  if(v===best&&!v.hasAttribute('src'))v.src='assets/'+(v.dataset.src==='zo'?'zo-apercu':v.dataset.src)+'.mp4'
  run(v,best===v)
 }
}
function parallax(){
 pending=false
 if(stopped||economy||reduced.matches||dialog.open)return
 for(const block of inView){
  if(block===card||block.hidden)continue
  const r=block.getBoundingClientRect(), progress=clamp((r.top*2+r.height-innerHeight)/(r.height+innerHeight))
  block.style.setProperty('--shift',(progress*Math.min(66,innerWidth*.046)).toFixed(1)+'px')
  block.style.setProperty('--spin',(progress*5).toFixed(2)+'deg')
 }
}
function schedule(){if(!pending&&!stopped&&!economy){pending=true;requestAnimationFrame(parallax)}}
function startTracking(){
 const visible=new IntersectionObserver(entries=>{
  for(const e of entries){
   if(e.isIntersecting){
    inView.add(e.target)
    if(e.target!==card)e.target.classList.add('onstage')
   }else inView.delete(e.target)
  }
  sync();schedule()
 },{threshold:0})
 for(const el of [...scenes,card])visible.observe(el)
 // L'entrée d'un plan doit rester visible même si son intertitre a déjà défilé.
 const shot=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){
   e.target.classList.add('inshot')
   shot.unobserve(e.target)
  }
 },{rootMargin:'0px 0px -9% 0px'})
 for(const el of $$('.portrait,.adCut,.prints,.exhibit,.mock,.panorama'))shot.observe(el)
 const near=new IntersectionObserver(entries=>{
  for(const e of entries)scores.set(e.target,e.intersectionRatio)
  sync()
 },{threshold:[0,.09,.25,.4,.55,.7,.85,1]})
 for(const v of videos)near.observe(v)
 addEventListener('scroll',schedule,{passive:true})
 let settle
 addEventListener('scroll',()=>{clearTimeout(settle);settle=setTimeout(sync,110)},{passive:true})
 addEventListener('resize',schedule,{passive:true})
}
function transport(){
 document.documentElement.classList.toggle('quiet',stopped)
 const label=stopped?'Relancer les animations':'Mettre les animations en pause'
 for(const b of [$('#motion'),$('#stageToggle')]){
  b.title=label;b.setAttribute('aria-label',label);b.innerHTML=svg(stopped?'play':'pause')
 }
 sync()
}
$('#stageToggle').onclick=$('#motion').onclick=()=>{stopped=!stopped;autoVideo=true;drag=null;hx=hy=0;transport()}
reduced.addEventListener('change',e=>{stopped=e.matches;drag=null;hx=hy=0;measure();transport()})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&dialog.open)film.pause()
 sync()
})
function preview(p){
 if(clip===p||dialog.open)return
 clip=p
 if(p){
  small.poster=path(p,'webp');small.src=path(p)
  $('#filmName').textContent=p.name
 }
 card.classList.toggle('preview',!!p)
 showBadge()
}
$('#shortcuts').innerHTML=playable.map(p=>'<button class="shortcut" data-watch="'+p.key+'" aria-label="Lire '+p.name+'"><img src="'+path(p,'webp')+'" alt=""><span><strong>'+p.name+'</strong><small>'+p.note+'</small></span></button>').join('')
$$('.shortcut').forEach(b=>{
 b.onpointerenter=e=>{if(e.pointerType==='mouse')preview(get(b.dataset.watch))}
 b.onpointerleave=()=>preview(null)
 b.onfocus=()=>{if(b.matches(':focus-visible'))preview(get(b.dataset.watch))}
 b.onblur=()=>preview(null)
})
// Un pendule suspendu, une articulation au niveau du clip et une rotation indépendante du porte-badge.
const clamp=t=>Math.max(-1,Math.min(1,t))
const panel=$('#display'),pivot=$('.pivot'),flip=$('#flip')
const pocket=matchMedia('(max-width:720px)')
const along=(value,max)=>clamp(value/max)*max
const rad=Math.PI/180
let reverse=false, drag=null, ignore=false, last=0, geom, started=false
let angle=0, speed=0, yaw=0, twist=0, pitch=0, tilt=0, hx=0,hy=0
let age=0
function showBadge(){
 const back=!!clip||reverse
 card.classList.toggle('turned',back)
 card.querySelector('.front').setAttribute('aria-hidden',back)
 card.querySelector('.back').setAttribute('aria-hidden',!back)
 card.setAttribute('aria-label',clip?'Lire '+clip.name:reverse?'Lire le showreel':'Découvrir mon univers en retournant le badge')
 if(back)card.removeAttribute('aria-describedby')
 else card.setAttribute('aria-describedby','badgeBio')
 const text=reverse?'Revoir mon portrait':'Découvrir mon univers'
 flip.querySelector('span').textContent=text
 flip.setAttribute('aria-label',text)
 sync()
}
function turn(){
 reverse=!reverse
 if(!stopped&&!reduced.matches){
  twist+=reverse?64:-64
  speed+=reverse?-7:7
 }
 showBadge()
}
flip.onclick=turn
card.onclick=e=>{
 if(ignore&&e.detail){ignore=false;return}
 if(reverse||clip)watch(clip?.key||'reel',card)
 else turn()
}
function measure(){
 const w=swing.offsetWidth,h=swing.offsetHeight,phone=pocket.matches
 const anchor=phone?Math.round(h*.16):Math.round(Math.max(70,$('.scene').offsetTop+panel.offsetTop+swing.offsetTop-h*.05))
 const arm=anchor+h*.58
 const limit=phone?Math.min(15,Math.max(6,(innerWidth-w-28)*.5/(anchor+h)*57.3)):Math.min(20,Math.max(8,(panel.clientWidth-w)*.45/(anchor+h)*57.3))
 geom={w,h,anchor,arm,limit,phone,normal:0}
 swing.style.setProperty('--anchor',-anchor+'px')
 if(!started||stopped||reduced.matches){
  angle=geom.normal
  yaw=0
  speed=twist=pitch=tilt=0
 }
 angle=along(angle,limit)
 renderBadge()
}
function renderBadge(){
 const y=geom.phone?'-4%':'-5%'
 swing.style.transform='translate(5%,'+y+') rotateZ('+angle.toFixed(3)+'deg)'
 pivot.style.transform='rotateY('+yaw.toFixed(2)+'deg) rotateX('+pitch.toFixed(2)+'deg) rotateZ('+along(-speed*.033,3).toFixed(2)+'deg)'
 card.style.setProperty('--foil',(46+yaw*1.75+angle*1.8).toFixed(1)+'%')
}
function drop(e){
 if(!drag||drag.id!==e.pointerId)return
 if(drag.moved){
  const dt=Math.max(0,e.timeStamp-drag.t)
  speed=along((.47*speed+.53*drag.release)*Math.exp(-dt/76),61)
  ignore=true
 }
 drag=null;hx=hy=0
 if(card.hasPointerCapture(e.pointerId))card.releasePointerCapture(e.pointerId)
}
panel.addEventListener('pointermove',e=>{
 if(stopped||reduced.matches)return
 if(drag&&e.pointerId===drag.id){
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.moved&&Math.hypot(dx,dy)<6)return
  drag.moved=ignore=true
  const a=drag.start-Math.atan2(dx,Math.max(geom.anchor+32,drag.length+dy))/rad
  const target=along(a,geom.limit)
  const dt=Math.max(10,e.timeStamp-drag.t)
  drag.release=along((target-drag.target)*1000/dt,90)*.76+.24*drag.release
  drag.target=target;drag.t=e.timeStamp
  hx=clamp(dx/(.54*geom.w));hy=clamp(dy/(.43*geom.h))
 }else if(!drag&&e.pointerType==='mouse'){
  const r=panel.getBoundingClientRect()
  hx=clamp((e.clientX-r.left-r.width/2)/(.89*geom.w))
  hy=clamp((e.clientY-r.top-r.height/2)/(.75*geom.h))
 }
})
panel.onpointerleave=()=>{if(!drag)hx=hy=0}
card.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 ignore=false
 if(stopped||reduced.matches)return
 const rect=card.getBoundingClientRect()
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,start:angle,target:angle,release:0,moved:false,length:geom.anchor+e.clientY-rect.top}
 card.setPointerCapture(e.pointerId)
}
card.onpointerup=card.onpointercancel=card.onlostpointercapture=drop
addEventListener('blur',()=>{drag=null;hx=hy=0})
// Sous-pas indépendants de la fréquence d'affichage. Freinage plus fort en main qu'au lâcher.
function update(now){
 raf=0
 if(stopped||reduced.matches||!inView.has(card)||dialog.open||document.hidden)return
 const dt=last?Math.max(.001,Math.min(.048,(now-last)/1000)):1/60
 last=now;age+=dt
 if(!started){started=true;angle=0;speed=0;yaw=0;pitch=0}
 const n=Math.ceil(dt*120),step=dt/n
 const amplitude=geom.phone?.85:1.25
 const rest=geom.normal+amplitude*Math.sin(age*2.03)+.43*Math.sin(age*3.1)
 const target=drag?drag.target:along(rest-hx*geom.limit*.54,geom.limit)
 const lean=drag?hx*24:Math.sin(age*1.95)*2.5+hx*15
 const nod=drag?-hy*15:Math.cos(age*1.49)*1.6-hy*8
 for(let i=0;i<n;i++){
  const accel=drag?(target-angle)*960-speed*52:Math.sin((target-angle)*rad)/rad*40-speed*4.7
  speed+=accel*step
  angle+=speed*step
  if(Math.abs(angle)>geom.limit){angle=along(angle,geom.limit);speed*=-.3}
  twist+=((lean-yaw)*98-14*twist-.6*speed)*step
  yaw+=twist*step
  tilt+=((nod-pitch)*86-13*tilt)*step
  pitch+=tilt*step
 }
 renderBadge()
 raf=requestAnimationFrame(update)
}
measure()
new ResizeObserver(measure).observe(panel)
addEventListener('resize',measure,{passive:true})
// Un seul lecteur : fichiers locaux ou lecteur original de son propre Behance.
const sourcePlayer=$('#sourcePlayer'),sourceLink=$('#sourceLink');
function clearPlayer(){film.pause();film.removeAttribute('src');film.load();sourcePlayer.removeAttribute('src');sourcePlayer.hidden=true;film.hidden=false}
function watch(key,source){
 const project=get(key);if(!project)return;
 if(!dialog.open){returnTo=source;dialog.showModal()}
 clearPlayer();chosen=project;
 $('#heading').textContent=chosen.title||chosen.name;
 const next=allClips[(allClips.indexOf(chosen)+1)%allClips.length];
 $('#next').textContent='À suivre · '+next.name;$('#next').onclick=()=>watch(next.key);
 sourceLink.hidden=!chosen.full;
 if(chosen.full)sourceLink.href=chosen.full;
 if(chosen.embed){film.hidden=true;sourcePlayer.hidden=false;sourcePlayer.src=chosen.embed;$('.viewerFoot span').textContent='Lecteur original · Behance / Drive';}
 else{film.poster=key==='reel'?'assets/iris.webp':path(chosen,'webp');film.src=path(chosen);film.muted=!chosen.audio;$('.viewerFoot span').textContent=chosen.audio?(chosen.audioLabel||'Son original · volume réglable'):key==='reel'?'Showreel sans son':'Extrait visuel sans son';film.play().catch(()=>{});}
 sync();
}
$$('[data-watch]').forEach(b=>b.onclick=()=>watch(b.dataset.watch,b));
$('#exit').onclick=()=>dialog.close();
$('#discuss').onclick=e=>{e.preventDefault();returnTo=null;dialog.close();location.hash='contact';$('#contact').scrollIntoView();$('.email a').focus({preventScroll:true})}
dialog.onclose=()=>{clearPlayer();returnTo?.focus({preventScroll:true});preview(null);sync()}
const burger=$('#burger'),trigger=$('#indexToggle'),group=$('#choices')
function menu(on){burger.setAttribute('aria-expanded',on);$('#menu').classList.toggle('on',on)}
function filters(on){trigger.setAttribute('aria-expanded',on);group.classList.toggle('on',on)}
burger.onclick=()=>menu(burger.getAttribute('aria-expanded')!=='true')
trigger.onclick=()=>filters(trigger.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{
 if(!e.target.closest('#burger'))menu(false)
 if(!e.target.closest('#indexToggle'))filters(false)
})
document.addEventListener('focusin',e=>{
 if(!e.target.closest('.index'))filters(false)
 if(!e.target.closest('header'))menu(false)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(group.classList.contains('on')){filters(false);trigger.focus()}
  if($('#menu').classList.contains('on')){menu(false);burger.focus()}
 }
 if(dialog.open&&e.code==='Space'&&e.target===dialog){e.preventDefault();run(film,film.paused)}
})
// Filtrer et conserver un lien direct vers chaque chapitre, y compris hors ligne.
function filter(key,scroll=true,historyChange=true){
 const selected=$$('[data-filter]').find(b=>b.dataset.filter===key)
 if(!selected)return
 currentFilter=key
 for(const b of $$('[data-filter]'))b.setAttribute('aria-pressed',selected===b)
 for(const ch of $$('.chapter')){
  ch.hidden=key!=='all'&&key!==ch.id
  if(ch.hidden)ch.classList.remove('onstage')
 }
 $('#indexToggle span').textContent=key==='all'?'Tous les projets':selected.textContent
 $('#notice').textContent=key==='all'?'Tous les chapitres':selected.textContent+' uniquement'
 $('.allAgain').hidden=key==='all'
 filters(false)
 if(scroll){
  if(historyChange){
   const hash='#'+(key==='all'?'projets':key)
   try{if(location.hash!==hash)history.pushState(null,'',hash)}catch{}
  }
  $('#projets').scrollIntoView({behavior:'instant'})
  if(trigger.offsetWidth)trigger.focus({preventScroll:true})
  else selected.focus({preventScroll:true})
 }
 sync();schedule()
}
for(const b of $$('[data-filter]'))b.onclick=()=>filter(b.dataset.filter)
$('.allAgain button').onclick=()=>filter('all')
$$('a[href="#projets"]').forEach(a=>a.addEventListener('click',()=>filter('all',false)))
function hashChanged(){
 const key=location.hash.slice(1)
 if($$('[data-filter]').some(b=>b.dataset.filter===key)&&key!=='all')filter(key,true,false)
 else if(currentFilter!=='all'&&['','accueil','projets','apropos'].includes(key))filter('all',false)
}
addEventListener('hashchange',hashChanged)
function selectAd(key){
 const p=get(key),frame=$('.adCut button'),v=frame.querySelector('video')
 if(frame.dataset.watch===key)return
 $('#pub').classList.toggle('green',key==='ajam'); $('#pub').classList.toggle('blue',key==='boisson'); $('#pub').classList.remove('food')
 for(const b of $$('[data-ad]'))b.setAttribute('aria-pressed',b.dataset.ad===key)
 $('#adName').textContent=p.title;$('#adDesc').textContent=p.desc
 frame.dataset.watch=key
 frame.querySelector('.start small').textContent=p.duration
 frame.setAttribute('aria-label','Lire '+p.title)
 v.pause();v.removeAttribute('src');v.dataset.src=key;v.poster=path(p,'webp');v.load()
 if(!(stopped||reduced.matches))v.animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0)'}],{duration:580,easing:'cubic-bezier(.2,.75,.25,1)'})
 sync()
}
for(const b of $$('[data-ad]'))b.onclick=()=>selectAd(b.dataset.ad)
// Couche de dessin vectoriel. Les sections elliptiques suivent la même courbe.
const turns=[]
for(let i=0;i<74;i++){
 const t=i/73,a=t*5.2-1.64,cx=475+327*Math.cos(a),cy=285+139*Math.sin(a)
 turns.push('<ellipse cx="'+cx.toFixed(2)+'" cy="'+cy.toFixed(2)+'" rx="142" ry="'+(34+39*(1+Math.sin(a*2))).toFixed(1)+'" transform="rotate('+(a*57.296+16).toFixed(2)+' '+cx.toFixed(2)+' '+cy.toFixed(2)+')"/>')
}
$('#wire').innerHTML=turns.join('')
function tick(){$('time').textContent=new Intl.DateTimeFormat('fr-FR',{timeZone:'Africa/Porto-Novo',hour:'2-digit',minute:'2-digit'}).format(new Date())}
tick();setInterval(tick,10000)
$('#copy').onclick=async()=>{
 const el=$('.email small')
 try{await navigator.clipboard.writeText($('.email a').textContent);el.textContent='Adresse copiée'}
 catch{let r=document.createRange();r.selectNodeContents($('.email a'));getSelection().removeAllRanges();getSelection().addRange(r);el.textContent='Adresse sélectionnée'}
 setTimeout(()=>el.textContent='',2400)
}

function startAboutMotion(){
 const section=$('#apropos'); if(!section||!('IntersectionObserver' in window))return;
 const targets=[section.querySelector('#aboutTitle'),section.querySelector('.portrait'),...section.querySelectorAll('.words p,.words .inklink,.about-metric')].filter(Boolean);
 const reveal=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting){e.target.classList.add('about-cue');reveal.unobserve(e.target)}
 },{threshold:.12,rootMargin:'0px 0px -5% 0px'});
 // The dedicated cue starts when each element enters the screen, including on mobile.
 section.classList.add('about-motion-ready');
 for(const el of targets)reveal.observe(el);
 const portrait=section.querySelector('.portrait');
 const active=new IntersectionObserver(entries=>{for(const e of entries)e.target.classList.toggle('about-active',e.isIntersecting)},{threshold:.12});
 if(portrait)active.observe(portrait);
}

transport()
startTracking()
startAboutMotion()
hashChanged()
