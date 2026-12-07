'use strict';
const ranks=[['Iron',4.3,'29:05','32:43'],['Bronze',17,'30:11','32:59'],['Silver',21,'30:35','32:49'],['Gold',23,'30:33','32:24'],['Platinum',18,'30:08','31:50'],['Emerald',13,'29:37','31:16'],['Diamond',3.7,'28:48','30:27'],['Master',.79,'27:56','29:40'],['Grandmaster',.04,'27:15','29:22'],['Challenger',.017,'26:49','29:54']];
const prices=[[6,985],[7,1025],[8,1227],[9,1325],[10,1343],[11,1259],[12,1265],[13,802],[14,871]];
const $=id=>document.getElementById(id),badge=name=>'assets/ranks/'+name.toLowerCase()+'.webp';
let guessTier=6,lastGuess=null,lastGuessTier=6,zoomed=false,timeMode='week';
const total=ranks.reduce((n,r)=>n+r[1],0);
function show(id){
 const target=$(id);target.hidden=false;
 target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){const id=e.target.id;document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.go===(id==='reveal'?'guess':id)?'page':'false'))}
 }),{rootMargin:'-12% 0px -55% 0px'});
 document.querySelectorAll('.scene').forEach(el=>observer.observe(el));
}
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.go)));
document.querySelector('.wordmark').addEventListener('click',e=>{e.preventDefault();show('home')});
$('sources-open').addEventListener('click',()=>$('sources').showModal());
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.close).close()));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>{$('photo-scroll').classList.remove('original');$('photo-size').textContent='Zoom in';$('photo-dialog').showModal();$('photo-scroll').scrollTo(0,0)}));
$('photo-size').addEventListener('click',()=>{const original=$('photo-scroll').classList.toggle('original');$('photo-size').textContent=original?'Zoom out':'Zoom in';const area=$('photo-scroll');area.scrollTo(original?(area.scrollWidth-area.clientWidth)/2:0,original?area.scrollHeight*.26:0)});
const gameScenes={
 nexus:{image:'nexus.webp',alt:'Summoner’s Rift with the blue Nexus highlighted',title:'This is where you start.',text:'Your Nexus sits inside your base. Three lanes lead across the map toward the other team.'},
 enemy:{image:'enemy-nexus.webp',alt:'Summoner’s Rift with the red enemy Nexus highlighted',title:'This is where you need to go.',text:'The enemy Nexus is on the opposite side. Destroy it and your team wins, even if the other team has more kills.'},
 turrets:{image:'turrets.webp',alt:'Summoner’s Rift with defensive towers highlighted',title:'The towers stand in your way.',text:'Each lane has defensive towers. Push forward with your minions, take the towers down, and open a path into the enemy base.'},
 fight:{title:'What’s happening here?',text:'Watch the small units walking down the lane. They’re called minions. Land the last hit on an enemy minion to earn gold, then spend it on items back at your base.'}
};
function changeGame(key){const s=gameScenes[key];document.querySelectorAll('[data-game]').forEach(b=>{const on=b.dataset.game===key;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1});$('game-panel').setAttribute('aria-labelledby','tab-'+key);$('rift-image').hidden=key==='fight';$('game-video').hidden=key!=='fight';$('game-video').pause();if(s.image){$('rift-image').src='assets/'+s.image;$('rift-image').alt=s.alt;}$('game-detail-title').textContent=s.title;$('game-detail').textContent=s.text;}
const gameTabs=[...document.querySelectorAll('[data-game]')];gameTabs.forEach((b,i)=>{b.addEventListener('click',()=>changeGame(b.dataset.game));b.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%4;if(e.key==='ArrowLeft')n=(i+3)%4;if(e.key==='Home')n=0;if(e.key==='End')n=3;if(n!==undefined){e.preventDefault();gameTabs[n].focus();changeGame(gameTabs[n].dataset.game)}})});
// Daily observations use a shared time scale. Labels identify the peak and final observation.
const svgNS='http://www.w3.org/2000/svg';function sv(tag,attrs,text){const e=document.createElementNS(svgNS,tag);Object.entries(attrs||{}).forEach(([k,v])=>e.setAttribute(k,v));if(text)e.textContent=text;return e}
const svg=sv('svg',{viewBox:'0 0 640 210',role:'img','aria-label':'Daily entry-price listings in US dollars from November 6 to 14: 985, 1025, 1227, 1325, 1343, 1259, 1265, 802, 871.'});const x=d=>55+(d-6)/8*535,y=v=>155-(v-700)/800*120;
[800,1000,1200,1400].forEach(v=>{svg.append(sv('line',{x1:55,y1:y(v),x2:590,y2:y(v),stroke:'#35373b','stroke-width':1}),sv('text',{x:43,y:y(v)+4,'text-anchor':'end',fill:'#a8aaae','font-size':12},String(v)))});
svg.append(sv('path',{d:prices.map(([d,v],i)=>(i?'L':'M')+x(d)+' '+y(v)).join(' '),fill:'none',stroke:'#eeeeee','stroke-width':2.5}));prices.forEach(([d,v])=>{const c=sv('circle',{cx:x(d),cy:y(v),r:4,fill:'#eee',tabindex:0,role:'img','aria-label':'November '+d+': US$'+v});c.append(sv('title',{},'Nov '+d+': US$'+v.toLocaleString()));const label=()=>{$('price-hover').textContent='Nov '+d+' / US$'+v.toLocaleString()};c.addEventListener('mouseenter',label);c.addEventListener('focus',label);c.addEventListener('click',label);svg.append(c)});[6,8,10,12,14].forEach(d=>svg.append(sv('text',{x:x(d),y:180,'text-anchor':'middle',fill:'#a8aaae','font-size':12},'Nov '+d)));svg.append(sv('text',{x:x(10),y:y(1343)-15,'text-anchor':'middle',fill:'#fff','font-size':14},'$1,343'),sv('text',{x:x(14),y:y(871)-15,'text-anchor':'middle',fill:'#fff','font-size':14},'$871'),sv('text',{id:'price-hover',x:55,y:204,fill:'#a8aaae','font-size':12},'Tap a dot to see the price'));$('price-chart').append(svg);

for(const id of ['rank-select'])ranks.forEach((r,i)=>{const o=document.createElement('option');o.value=i;o.textContent=r[0];$(id).appendChild(o)});$('rank-select').value=6;
ranks.forEach((r,i)=>{const b=document.createElement('button'),im=document.createElement('img'),cap=document.createElement('span');b.type='button';b.setAttribute('aria-label','Explore '+r[0]);b.setAttribute('aria-pressed',String(i===6));im.src=badge(r[0]);im.alt='';im.width=100;im.height=100;cap.textContent=r[0];b.append(im,cap);b.addEventListener('click',()=>chooseGuess(i));$('rank-line').appendChild(b)});
function chooseGuess(i){if(guessTier!==i)$('reveal').hidden=true;guessTier=i;$('guess-emblem').src=badge(ranks[i][0]);$('guess-emblem').alt=ranks[i][0]+' rank emblem';$('guess-rank-name').textContent=ranks[i][0].toUpperCase();$('guess-question').textContent='Out of 1,000 ranked accounts, how many are '+ranks[i][0]+(i===9?'?':' or above?');[...$('rank-line').children].forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));}
function drawDots(n){
 const frag=document.createDocumentFragment(),cut=1000-ranks.slice(n).reduce((a,r)=>a+r[1],0)*1000/total;
 for(let i=0;i<1000;i++){
 const dot=document.createElement(i===999?'button':'span');
 dot.className='dot'+(i>=Math.round(cut)?' on':'');
 if(i===999){dot.id='last';dot.setAttribute('aria-label','Magnify the highest ranked dot');dot.setAttribute('aria-expanded',zoomed);dot.onclick=()=>{$('scale-toggle').click();$('last').focus()}}
 frag.append(dot)}
 $('dots').replaceChildren(frag)}
$('guess-number').addEventListener('input',e=>{$('guess-range').value=e.target.value});$('guess-range').addEventListener('input',e=>{$('guess-number').value=e.target.value});
function reveal(g){lastGuess=g;lastGuessTier=guessTier;$('rank-select').value=guessTier;zoomed=guessTier>=8;updateRanks();show('reveal')}
$('guess-form').addEventListener('submit',e=>{e.preventDefault();const g=Number($('guess-number').value);if(Number.isInteger(g)&&g>=0&&g<=1000)reveal(g)});$('skip-guess').addEventListener('click',()=>reveal(null));
function updateRanks(){const n=Number($('rank-select').value),share=ranks.slice(n).reduce((s,r)=>s+r[1],0)/total,value=share*1000;drawDots(n);
 $('reveal-title').textContent=value<1?'Less than 1 in 1,000':'About '+Math.round(value).toLocaleString('en-US')+' in 1,000';
 $('rank-message').textContent=ranks[n][0]+(n===9?'':' or higher')+' · about '+Math.round(share*100000).toLocaleString('en-US')+' of 100,000 accounts';
 $('guess-result').textContent=(n===lastGuessTier&&lastGuess!==null?'You guessed '+lastGuess+' out of 1,000. ':'')+ranks[n][0]+(n===9?'':' or higher')+' accounts for '+(share*100).toFixed(n>=8?3:1)+'% of the ladder.';
 $('result-emblem').src=badge(ranks[n][0]);$('result-emblem').alt=ranks[n][0];
 $('grid-heading').textContent='100 accounts per dot';
 $('grid-caption').textContent='1,000 dots, ordered from lowest to highest rank. The multicolored dot holds the top 100.';
 $('zoom-context').hidden=!zoomed;$('scale-toggle').setAttribute('aria-expanded',zoomed);$('scale-toggle').textContent=zoomed?'Close detail −':'Zoom in on the last dot +';
 $('rank-bars').replaceChildren();ranks.forEach((r,i)=>{const b=document.createElement('button');b.className='rank-row';b.setAttribute('aria-pressed',String(i>=n));b.setAttribute('aria-label',r[0]+': '+r[1]+' percent. Show '+r[0]+' or above.');const im=document.createElement('img');im.src=badge(r[0]);im.alt='';const name=document.createElement('span');name.textContent=r[0];const track=document.createElement('span');track.className='track';const fill=document.createElement('span');fill.className='fill';fill.style.display='block';fill.style.width=r[1]/25*100+'%';track.append(fill);const val=document.createElement('span');val.className='value';val.textContent=r[1]+'%';b.append(im,name,track,val);b.addEventListener('click',()=>{$('rank-select').value=i;zoomed=i>=8;updateRanks();$('rank-select').focus()});$('rank-bars').append(b)})}
$('scale-toggle').addEventListener('click',()=>{zoomed=!zoomed;updateRanks()});$('rank-select').addEventListener('change',()=>{zoomed=Number($('rank-select').value)>=8;updateRanks()});
function updateTime(){
 const n=+$('games').value,h=Math.floor(n/2);
 $('num').textContent=n;$('sum').textContent=(h||!n?h+' hr ':'')+(n%2?'30 min':'');
 $('math').textContent=n+' × 30 minutes = '+n*30+' minutes';
 $('blocks').innerHTML=Array.from({length:30},(_,i)=>i<n?'<i class="played"></i>':'<i></i>').join('')}
 $('games').oninput=updateTime;
document.querySelectorAll('[data-feedback]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-feedback]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('feedback-result').textContent='You picked '+b.textContent.toLowerCase()+'. Thanks for taking a look.'}));
function reset(){lastGuess=null;chooseGuess(6);$('guess-number').value=100;$('guess-range').value=100;$('rank-select').value=6;zoomed=false;$('games').value=7;document.querySelectorAll('[data-feedback]').forEach(b=>b.setAttribute('aria-pressed','false'));$('feedback-result').textContent='';changeGame('nexus');updateRanks();updateTime();$('reveal').hidden=true;$('game-video').pause();show('home')}
$('reset').addEventListener('click',reset);$('next-visitor').addEventListener('click',reset);updateRanks();updateTime();document.querySelector('nav [data-go="home"]').setAttribute('aria-current','page');
