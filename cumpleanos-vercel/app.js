const $=id=>document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let data={name:'',phrase:'Mis recuerdos favoritos tienen algo en común: tú. Que este nuevo año de tu vida nos regale muchos más.',photos:['fotos/1.jpg','fotos/3.jpg','fotos/2.jpg']};
let letterOpening=false;
const labels=['Un día inolvidable','Nuestra mejor sonrisa','Pequeñas aventuras'];
for(let i=0;i<55;i++){const s=document.createElement('i');s.className='star';s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;width:${i%5===0?3:1}px;height:${i%5===0?3:1}px;animation-delay:${Math.random()*5}s`; $('stars').append(s)}
function show(id){['intro','letterScene'].forEach(x=>$(x).hidden=x!==id);window.scrollTo({top:0,behavior:'instant'})}
function particles(x,y,count=14){if(reduced)return;for(let i=0;i<count;i++){const p=document.createElement('i');p.className='particle';p.style.cssText=`left:${x}px;top:${y}px;--dx:${(Math.random()-.5)*240}px;--dy:${(Math.random()-.5)*230+50}px;background:${i%2?'#57d7a0':'#e6c888'}`;document.body.append(p);setTimeout(()=>p.remove(),1200)}}
function renderMemories(){const grid=$('photoGrid');grid.replaceChildren();for(let i=0;i<Math.min(3,data.photos.length||3);i++){const card=document.createElement(data.photos[i]?'button':'div');card.className='photo-card';card.style.cssText=`--tilt:${[-5,3,-3,4,-3,5][i]}deg;--delay:${i*.12}s`;if(data.photos[i]){const img=document.createElement('img');img.src=data.photos[i];img.alt=labels[i];card.append(img);card.onclick=()=>{$('largePhoto').src=data.photos[i];$('largeCaption').textContent=labels[i];$('photoViewer').showModal()}}else{const art=document.createElement('div');art.className='sample-art';const symbol=document.createElement('span');symbol.textContent=['☼','♡','✧','☾','❀','◇'][i];const note=document.createElement('small');note.textContent='RECUERDOS';art.append(symbol,note);card.append(art);card.setAttribute('aria-label',labels[i])}const caption=document.createElement('p');caption.textContent=labels[i];card.append(caption);grid.append(card)}$('dedication').textContent=`“${data.phrase}”`}
$('start').onclick=()=>{
 if(letterOpening)return;
 letterOpening=true;
 $('start').classList.add('letter-open');
 $('start').setAttribute('aria-expanded','true');
 $('start').disabled=true;
 const r=$('start').getBoundingClientRect();
 setTimeout(()=>particles(r.left+r.width/2,r.top+r.height/2,24),reduced?0:600);
 setTimeout(()=>{renderMemories();show('letterScene');$('letterScene').classList.add('letter-reveal')},reduced?0:1800);
};
function resetLetter(){letterOpening=false;$('start').classList.remove('letter-open');$('start').setAttribute('aria-expanded','false');$('start').disabled=false;$('letterScene').classList.remove('letter-reveal')}
$('replay').onclick=()=>{resetLetter();show('intro')};
$('closePhoto').onclick=()=>$('photoViewer').close();
function musicPanel(open){$('musicPanel').hidden=!open;$('sound').setAttribute('aria-expanded',String(open));$('sound').classList.toggle('active',open)}
$('sound').onclick=()=>musicPanel($('musicPanel').hidden);$('closeMusic').onclick=()=>musicPanel(false);
renderMemories();

// A bounded opening sequence: lightweight SVGs and transform-only motion on phones.
let overtureTimers=[],overtureDone=false,overturePopped=0;
function jewelShape(i){return `<svg viewBox="0 0 60 70" aria-hidden="true"><defs><linearGradient id="og${i}" x2="1" y2="1"><stop stop-color="#b8ffe0"/><stop offset=".4" stop-color="#36bd88"/><stop offset="1" stop-color="#064a36"/></linearGradient></defs><path d="M17 3h26l14 18-7 30-20 16L10 51 3 21Z" fill="url(#og${i})" stroke="#b8f5ce" stroke-width=".7"/><path d="M17 3 21 21h18l4-18M3 21h54M21 21l9 46 9-46M10 51l20-9 20 9M21 21l9 21 9-21" fill="none" stroke="#d8ffe6" stroke-opacity=".6" stroke-width=".8"/><path d="m17 3 4 18H3Z" fill="#e1fff2" opacity=".45"/></svg>`}
function openingPop(g){if(overtureDone||g.classList.contains('burst'))return;g.classList.add('burst');g.disabled=true;overturePopped++;const r=g.getBoundingClientRect();particles(r.left+r.width/2,r.top+r.height/2,8);const ring=document.createElement('span');ring.className='jewel-ripple';ring.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px`;$('overture').append(ring);setTimeout(()=>ring.remove(),850);if(overturePopped===$('overtureGems').children.length)finishOverture()}
function finishOverture(){if(overtureDone)return;overtureDone=true;overtureTimers.forEach(clearTimeout);$('overture').classList.add('revealing');setTimeout(()=>{$('overture').hidden=true;document.body.classList.remove('intro-running');$('intro').classList.remove('welcome-reveal');void $('intro').offsetWidth;$('intro').classList.add('welcome-reveal')},reduced?0:1100)}
function playOverture(){resetLetter();overtureTimers.forEach(clearTimeout);overtureTimers=[];overtureDone=false;overturePopped=0;show('intro');document.body.classList.add('intro-running');$('overture').hidden=false;$('overture').classList.remove('revealing');$('overtureGems').replaceChildren();const count=innerWidth<600?36:54,cols=innerWidth<600?6:9,rows=6;for(let i=0;i<count;i++){const g=document.createElement('button');g.className='opening-gem';g.setAttribute('aria-label',`Encender esmeralda ${i+1}`);const col=i%cols,row=Math.floor(i/cols);const size=32+Math.random()*(innerWidth<600?35:60);g.style.cssText=`left:${(col+.2+Math.random()*.55)/cols*94}%;top:${(row+.15+Math.random()*.5)/rows*87+3}%;--size:${size}px;--sway:${Math.random()*40-20}px;--spin:${Math.random()*45-22}deg;--delay:${i*.018}s;--float-delay:${-Math.random()*5}s;--float-time:${3+Math.random()*3}s`;g.innerHTML=jewelShape(i);g.onclick=()=>openingPop(g);$('overtureGems').append(g)}const gems=[...$('overtureGems').children];for(let i=gems.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[gems[i],gems[j]]=[gems[j],gems[i]]}gems.forEach((g,i)=>overtureTimers.push(setTimeout(()=>openingPop(g),reduced?120+i*3:2500+i*(2200/count))));overtureTimers.push(setTimeout(finishOverture,reduced?500:6500))}
$('skipOverture').onclick=finishOverture;$('replayIntro').onclick=playOverture;
playOverture();
