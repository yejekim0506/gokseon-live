'use strict';
const $=(s,e=document)=>e.querySelector(s),all=(s,e=document)=>Array.from(e.querySelectorAll(s)),main=$('main'),dlg=$('dialog'),isApp=document.body.classList.contains('app'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
const W=isApp?1080:1920,H=isApp?1920:1080,NS='http://www.w3.org/2000/svg';
const titles=['시티팝에서 보사노바까지','디스코에서 하우스로','포크에서 드림 팝으로'],seq=(n,start=0)=>Array.from({length:n},(_,i)=>start+i);
const key='gokseon.live.2', state={songs:[2,5,14],mixes:[1,2],recent:0};
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{}
const persist=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}};
let timer,life,playing=-1,audio,seed=0,choice=0,distance=1,result=2,features=[0],aiReason='',lastHash='',historyDepth=history.state?.depth||0;
const elements=['리듬','기타','보컬'],distances=['가깝게','조금 새롭게','더 멀리'];
const track=i=>TRACKS[i],title=i=>track(i).title,next=(i,d=1)=>5*Math.floor(i/5)+(i%5+5+d)%5;
function notify(msg){let t=$('output');t.textContent=msg;t.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('show'),2350)}
function toggle(k,i){let a=state[k];if(a.includes(i)){a.splice(a.indexOf(i),1);notify('보관함에서 삭제했습니다.')}else{a.unshift(i);notify('보관함에 저장했습니다.')}persist()}
function openMusic(i){state.recent=i;persist();stop();window.open(audioLinks[i][0],'_blank','noopener')}
function connectTransport(button,cx,cy,r,triangle,base){
 const svg=button.parentElement.querySelector('svg');
 if(!triangle||!base)return;
 const g=document.createElementNS(NS,'g');
 const bar=r*.115,h=r*.55;
 g.innerHTML='<path fill="#f6f3fb" d="M'+(cx-r*.203)+' '+(cy-h/2)+'h'+bar+'v'+h+'h-'+bar+'z M'+(cx+r*.088)+' '+(cy-h/2)+'h'+bar+'v'+h+'h-'+bar+'z"/>'+
 '<circle fill="none" cx="'+cx+'" cy="'+cy+'" r="'+(r-2)+'" stroke="#D9FDB2" stroke-width="3" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" stroke-linecap="round" transform="rotate(-90 '+cx+' '+cy+')"/>';
 svg.append(g);button.transport={g,triangle,progress:$('circle',g)};
 emphasize(button,base,'lift');
}
function progress(){
 const fraction=audio?.duration?Math.min(1,audio.currentTime/audio.duration):0;
 for(const el of all('[data-audio]'))if(el.transport)el.transport.progress.setAttribute('stroke-dashoffset',1-fraction)
}
function audioUI(){
 all('[data-audio]').forEach(el=>{
   const selected=+el.dataset.audio===playing,active=selected&&audio&&!audio.paused;
   const loading=selected&&audio&&audio.readyState<2;
   if(el.transport){
    el.transport.triangle.style.visibility=active&&!loading?'hidden':'visible';
    el.transport.g.style.display=active&&!loading?'':'none';
   }
   el.classList.toggle('playing',!!active&&!loading);el.classList.toggle('pending',!!loading);
   el.setAttribute('aria-pressed',String(!!active));
   const action=loading?'불러오는 중':active?'일시정지':selected?'이어 듣기':'미리듣기';
   el.setAttribute('aria-label',title(+el.dataset.audio)+' '+action);
   if(el.dataset.caption)el.textContent=active?'일시정지':selected?'이어 듣기':el.dataset.caption;
 });
 progress()
}
function stop(){
 const old=audio;audio=null;playing=-1;
 if(old){old.onended=old.ontimeupdate=old.onerror=old.onplaying=old.onpause=null;old.pause();old.removeAttribute('src');old.load()}
 audioUI()
}
async function listen(i){
 if(playing===i&&audio&&!audio.paused){audio.pause();audioUI();return}
 if(playing!==i||!audio){stop();state.recent=i;persist();playing=i;audio=new Audio(audioLinks[i][1])}
 const a=audio;
 const failed=()=>{if(a!==audio)return;stop();showSong(i,'미리듣기에 연결할 수 없어요. Apple Music에서 곡을 열어 보세요.')};
 a.onended=()=>{if(a===audio)stop()};a.ontimeupdate=progress;
 a.onplaying=a.onpause=audioUI;a.onerror=failed;
 try{const started=a.play();audioUI();await started;if(a===audio)audioUI();else a.pause()}
 catch(err){if(err.name!=='AbortError')failed()}
}
function btn(parent,name,fn,cl=''){let b=document.createElement('button');b.type='button';b.className=cl;b.setAttribute('aria-label',name);b.onclick=fn;parent.append(b);return b}
function pop(h){dlg.replaceChildren();let header=document.createElement('header');header.textContent=h;btn(header,'닫기',()=>dlg.close()).textContent='×';dlg.append(header);if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
dlg.addEventListener('click',e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}})
function item(i,fn){let a=btn(dlg,title(i),fn);a.innerHTML='<img alt="" src="'+covers[i]+'"><span>'+title(i)+'<small>'+track(i).artist+'</small></span><em>›</em>';return a}
function row(actions){let r=document.createElement('div');r.className='row';dlg.append(r);for(let [label,fn,i] of actions){const b=btn(r,label,fn);b.textContent=label;if(i!=null){b.dataset.audio=i;b.dataset.caption=label}}}
function showSong(i,msg){
 pop(track(i).genreEn);item(i,()=>listen(i)).dataset.audio=i;
 let p=document.createElement('p');p.textContent=msg||track(i).note;dlg.append(p);
 row([['미리듣기',()=>listen(i),i],['Apple Music ↗',()=>openMusic(i)]]);
 row([[state.songs.includes(i)?'저장 해제':'곡 저장',()=>{toggle('songs',i);dlg.close();if(isApp&&location.hash==='#song/'+i)draw(true)}],['이 곡으로 탐색',()=>{seed=i;go(isApp?'preferences/'+i:'ai/'+i)}]]);audioUI()
}
function choose(h,ids,fn){pop(h);ids.forEach(i=>item(i,()=>{dlg.close();fn(i)}))}
function options(h,a,sel,fn){pop(h);a.forEach((v,i)=>{let b=btn(dlg,v,()=>{dlg.close();fn(i)});b.textContent=v;if(i===sel)b.style.color='#c6f56a'})}
function remember(){
 history.replaceState({...history.state,y:scrollY,selection:{seed,features:features.slice(),distance,aiReason}},'')
}
function recall(){
 const context=history.state?.selection;
 if(context){seed=context.seed;features=context.features.slice();choice=features[0];distance=context.distance;aiReason=context.aiReason}
}
function go(path,replace=false){
 dlg.close();if(location.hash==='#'+path)return draw();
 const samePage=path.split('/')[0]===location.hash.slice(1).split('/')[0];
 if(replace)history.replaceState({depth:historyDepth},'','#'+path)
 else{
   history.replaceState({...history.state,y:scrollY},'');historyDepth++;
   history.pushState({depth:historyDepth},'','#'+path)
 }
 draw(samePage);remember()
}
function back(){if(history.state?.depth)history.back();else go(isApp?'home':'main',true)}
onpopstate=()=>{historyDepth=history.state?.depth||0;recall();draw();if(history.state?.y)scrollTo(0,history.state.y)};
function on(e,type,fn){e.addEventListener(type,fn,{passive:true,signal:life.signal})}
function frame(n,parent=main){
 const launch=n===26&&$('section[data-page="26"]',parent);
 const s=launch||document.createElement('section'),d=launch?$('.board',s):document.createElement('div');
 if(!launch){d.className='board';s.dataset.page=n;s.append(d);parent.append(s);d.innerHTML=art[n]}
 const svg=d.firstElementChild;
 if(n!==26)all("image",svg).forEach(e=>e.setAttribute("preserveAspectRatio","none"));const group=name=>$('[data-name="'+name+'"]',svg);
 const dock=(el,right=false)=>el?.classList.add(right?"out-right":"out-left");
 const hot=(x,y,w,h,name,fn,cl='')=>{let b=btn(d,name,fn,'hot '+cl);if(n<7&&(y<100||y>978))b.classList.add('navhit');if(n<26){
   if(y<100&&(x<360||x>1600))dock(b,x>1600);
   else if(n<7&&y>=100)dock(b,x>800)
 }b.removeAttribute('title');Object.assign(b.style,{left:x/W*100+'%',top:y/H*100+'%',width:w/W*100+'%',height:h/H*100+'%'});return b};
 const play=(x,y,w,h,i,cl='orb')=>{let b=hot(x,y,w,h,title(i)+' 미리듣기',()=>listen(i),cl||'artwork');b.dataset.audio=i;return b};
 function node(tag,props,content){let a=document.createElementNS(NS,tag);for(let k in props)a.setAttribute(k,props[k]);if(content!=null)a.textContent=content;svg.append(a);return a}
 function text(x,y,str,size=22,color='#f5f3fd',max=Infinity,weight=400,anchor='start'){
  let t=node('text',{x,y,fill:color,'font-size':size,'font-weight':weight,'text-anchor':anchor},str);let len=t.getComputedTextLength();if(len>max)t.setAttribute('font-size',size*max/len);return t
 }
 function inside(x,y,w,h,selector='g[enable-background]'){
  let r=d.getBoundingClientRect(),k=W/r.width;return all(selector,svg).filter(t=>{let a=t.getBoundingClientRect(),cx=(a.x+a.width/2-r.x)*k,cy=(a.y+a.height/2-r.y)*k;return a.width>0&&cx>=x&&cy>=y&&cx<x+w&&cy<y+h})
 }
 function clear(...args){inside(...args).forEach(t=>t.remove())}
 function cover(x,y,size,i){return node('image',{href:covers[i],x,y,width:size,height:size,preserveAspectRatio:'xMidYMid slice'})}
 function rect(x,y,width,height,rx,fill,stroke='none',sw=1){return node('rect',{x,y,width,height,rx,fill,stroke,'stroke-width':sw})}
 if(n===27||n===28)all('path[stroke="#DDFCD3"]',svg).forEach(p=>p.style.strokeWidth='52px')
 if(n<26){
 // SVG translations use viewBox units while HTML controls use screen pixels.
 const fitEdges=()=>{
  const width=d.getBoundingClientRect().width;
  if(width)svg.style.setProperty('--edge',Math.max(0,(innerWidth-width)*960/width)+'px')
 };
 fitEdges();on(window,'resize',fitEdges);
 // Follow the viewport edges without scaling letters, covers or buttons.
 $('g[clip-path]',svg)?.removeAttribute('clip-path');
 const brand=group('navigation2'),labels=all('g[enable-background]',group('navigation4'));
 dock(group('approved-wordmark1'));dock($('image',brand),true);
 dock(labels[0]);dock(labels[1]);dock(labels[6],true);
 if(n<7){
   ['copy2','cta1','CTA-editable-text','Listening-shelf'].forEach((name,k)=>dock(group(name),k===3));
   all('g[enable-background]',group('footer2')).forEach((el,k)=>dock(el,k>2))
 }
 hot(66,15,287,84,'곡선 홈',()=>go('main'));const navLabels=all('g[enable-background]',group('navigation4')).slice(2,6);
 ;[['Editorial',700,130,'editorial/2'],['Genre Map',845,140,'map'],['My Routes',1007,137,'routes'],['About',1165,98,'about']].forEach(([l,x,w,p],k)=>emphasize(hot(x,26,w,70,l,()=>go(p)),navLabels[k]));
 emphasize(hot(1677,25,180,65,'앱에서 걷기',()=>window.open('app.html?v=1216c#launch','_blank','noopener'),'glass'),$('image',group('navigation2')),'lift')
 }else if(n>28){hot(12,4,126,134,'뒤로',back);hot(156,10,690,115,'오늘의 발견으로',()=>go('home'))}
 return {s,d,svg,group,hot,play,node,text,clear,cover,rect,inside}
}
function scrollToScreen(i){main.querySelectorAll('section')[i]?.scrollIntoView({behavior:reduced.matches?'instant':'smooth'})}
// Feedback changes the original paths. The larger hit area never paints its own surface.
function emphasize(button, nodes, className='tint'){
 const targets=[].concat(nodes).filter(Boolean);
 const toggle=value=>targets.forEach(t=>t.classList.toggle(className,value));
 button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')toggle(true)});
 button.addEventListener('pointerleave',()=>toggle(false));
 button.addEventListener('pointercancel',()=>toggle(false));
 button.addEventListener('blur',()=>toggle(false));
 return button
}
function journey(){
 const passage=document.createElement('div');passage.id='passage';passage.innerHTML='<div class="camera"><div class="board"><svg viewBox="0 0 1920 1080"></svg><div class="foil"><div class="shine"></div></div></div></div>';main.append(passage);
 const cam=$('svg',passage),foil=$('.foil',passage),scene=[1,4,5,6].map(n=>frame(n));
 const hero=scene[0].group('hero');cam.append(hero);all("image[data-name^=Bead-]",scene[0].svg).forEach(e=>hero.append(e));
 
 let alt=document.createElement('div');alt.innerHTML=art[2];
 const hover=$('[data-name="hero"]',alt),rolling=scene[1].group('hero').cloneNode(true);
 cam.append(rolling,hover);
 const shade=document.createElementNS(NS,'g');cam.append(shade);
 all('radialGradient,ellipse',scene[1].svg).filter(e=>e.tagName==='ellipse'||e.id==='v4_12'||e.id==='v4_13').forEach(e=>shade.append(e));
 scene.slice(2).forEach(ctx=>all('ellipse',ctx.svg).forEach(e=>e.remove()));hover.style.opacity=rolling.style.opacity=0;
 alt.innerHTML=art[3];let station=$('[data-name="Station-hover"]',alt),exactShelf=$('[data-name="Listening-shelf"]',alt);
 scene[0].svg.append(station);station.style.display='none';
 const hideHints=()=>{station.style.display='none';watch.forEach(t=>t.tip.hidden=true)};

 let tilt=0,aim=0,last=0,raf=0,phase=0;
 const stops=[[960,580,0,1],[918,622,-4,1.19],[870.1,679.2,-7.44,1.3596],[815,740,-12,1.58]];
 const glass=[],watch=[];
 scene.forEach((ctx,j)=>{
  const {s,d,group,hot,svg}=ctx;s.className='scene';
  if(j){group('hero').remove();all('svg>g>g>g>rect',d).forEach(el=>el.remove())}
  const offset=j===3?46:0,initial=Math.max(0,j-1);
  const shelf=group('Listening-shelf'),original=shelf.cloneNode(true);
  let selected=initial,tip=document.createElement('div');tip.className='tip';tip.hidden=true;d.append(tip);
  const nav=$('image',group('navigation2'));if(!j){nav.classList.add('hoverNav');glass.push(nav)}
  emphasize(hot(88,405,278,80,'오늘의 경로 따라가기',()=>scrollToScreen(j+1),'glass'),$('image',group('cta1')),'lift');
  hot(75,985,121,64,'에디터 믹스',()=>go('editorial/0'));hot(220,985,135,64,'AI 곡 탐색',()=>go('ai'));hot(375,985,106,65,'에디토리얼',()=>go('editorial/2'));
  hot(1550,984,285,63,'AI로 다음 곡 찾기',()=>go('ai'));
  const preview=hot(894,824+offset,132,132,'미리듣기',()=>listen(selected),'artwork');preview.dataset.audio=selected;
  hot(1573,818+offset,231,66,'Apple Music에서 듣기',()=>openMusic(selected),'glass');
  hot(1042,826+offset,463,130,'선택한 곡 상세',()=>showSong(selected));
  function select(i){
    if(selected===i)return;
    selected=i;preview.dataset.audio=i;request();shelf.replaceChildren(...original.cloneNode(true).childNodes);
    if(i===2&&j===0){shelf.replaceChildren(...exactShelf.cloneNode(true).childNodes)}else if(i!==initial){
      let fields=all('g[enable-background]',shelf).slice(0,3);
      fields.forEach((g,k)=>{let t=document.createElementNS(NS,'text');t.textContent=['SELECTED TRACK / 0'+(i+1),title(i),track(i).artist+' · '+track(i).genreKr][k];t.setAttribute('x',1056);t.setAttribute('y',offset+[852,899,939][k]);t.setAttribute('font-size',[16,31,18][k]);t.setAttribute('fill',['#c6f56a','#eceaf2','#bcb6c9'][k]);if(!k)t.style.fontFamily='monospace';g.replaceWith(t)});
      const cover=$('image',shelf);cover.removeAttributeNS('http://www.w3.org/1999/xlink','href');cover.setAttribute('href',covers[i]);
      all('path,rect,line',shelf).filter(n=>n.getAttribute('fill')==='#C6F56A'||n.getAttribute('stroke')==='#C6F56A').forEach(n=>n.setAttribute('transform','translate('+(i-initial)*52+' 0)'))
    }
    audioUI()
  }
  for(let i=0;i<5;i++){let b=hot(1541+i*52,888+offset,51,57,title(i),()=>select(i));b.onpointerenter=e=>{if(e.pointerType==='mouse')select(i)};b.onfocus=()=>select(i)}
  watch.push({d,select,tip,get:()=>selected})
 });
 
 const dots=[[455,731,0],[993,495,2],[1377,334,3],[1748,298,4],[1476,136,4],[1058,635,-1]].map(([x,y,i])=>{
   let b=btn(passage,i<0?'선택한 곡 미리듣기':title(i),()=>{let t=watch[phase];if(i<0){b.dataset.audio=t.get();listen(t.get())}else{t.select(i);showSong(i)}},i<0?'hot disc-play':'hot orb');
   b.removeAttribute('title');b.onpointerenter=b.onfocus=()=>{if(i<0)return;let t=watch[phase];hideHints();t.select(i);if(i===2&&phase===0){station.style.display='';aim=0;request();return}let tip=t.tip;tip.innerHTML='<b>'+title(i).toUpperCase()+' / 0'+(i+1)+'</b>'+track(i).artist;tip.hidden=false;let r=b.getBoundingClientRect(),p=t.d.getBoundingClientRect();tip.style.left=Math.max(0,Math.min(77,(r.right-p.left)/p.width*100))+'%';tip.style.top=Math.max(10,(r.bottom-p.top)/p.height*100-1)+'%'};
   b.onpointerleave=b.onblur=hideHints;
   $('.camera .board').append(b);
   return {x,y,i,b}
 });
 const ease=t=>t*t*(3-2*t);
 function drawCamera(){
  raf=0;let h=scene[0].s.offsetHeight,p=Math.max(0,Math.min(3,scrollY/h)),a=Math.min(2,Math.floor(p)),k=ease(p-a);let prev=phase;phase=Math.round(p);
  if(!reduced.matches)watch.forEach(({d},k)=>{
   let delta=Math.min(1,Math.abs(p-k));
   d.style.setProperty('--nav',Math.max(0,1-delta*4));
   d.style.setProperty('--readability',Math.min(1,delta*3));
   d.classList.toggle('in-transit',delta>=.25);
   d.style.setProperty('--content',Math.max(0,1-Math.pow(delta,3)*1.75))
  });
  if(Math.abs(last-p)>.001)hideHints();
  let speed=Math.min(.47,Math.abs(p-last)*4);last=p;
  tilt+=.13*(aim-tilt);if(Math.abs(tilt-aim)<.001)tilt=aim;
  let [x,y,r,z]=stops[a].map((m,l)=>m+(stops[a+1][l]-m)*k);
  let u=Math.max(0,1-4*p)*tilt;
  const tr='translate('+x+' '+y+') rotate('+r+') scale('+z+') translate(-960 -580)';
  
  let A=1+.030*u,B=.025*u,D=1+.035*u,F=-.045*u;
  let m=new DOMMatrix([A,B,F,D,-4*u,-42*u]).translate(-31*u,-20*u).scale(1+.03302*u,1+.03263*u);
  let ma=q=>'matrix('+[q.a,q.b,q.c,q.d,q.e,q.f].join(' ')+')';
  hero.setAttribute('transform',tr+' '+ma(m));rolling.setAttribute('transform',tr);
  shade.style.opacity=rolling.style.opacity=Math.min(1,p*3);
  let inv=new DOMMatrix().scale(1/1.03302,1/1.03263).translate(31,20);
  hover.setAttribute('transform',tr+' '+ma(m.multiply(inv)));hover.style.opacity=u;
  glass[0].style.opacity=Math.max(tilt,Math.min(1,p*4));
  let rad=r*Math.PI/180,C=Math.cos(rad)*z,S=Math.sin(rad)*z;
  foil.style.transform='translate('+x/19.2+'%,'+y/10.8+'%) rotate('+r+'deg) scale('+z+') translate(-50%,-53.7037%)';
  foil.style.setProperty('--turn',p*175+tilt*45+'deg');foil.style.setProperty('--strength',reduced.matches?0:speed+Math.sin(p*Math.PI)**2*.31+tilt*.08);
  dots.forEach(({x:ox,y:oy,i,b})=>{
    
    let o=m.transformPoint({x:ox,y:oy}),xx=x+C*(o.x-960)-S*(o.y-580),yy=y+S*(o.x-960)+C*(o.y-580);
    if(i<0){let active=watch[phase].get();if(+b.dataset.audio!==active||b.dataset.audio==null){b.dataset.audio=active;audioUI()}}
    b.style.left=xx/19.2+'%';b.style.top=yy/10.8+'%';b.style.width=(i<0?176:i===2?79:56)*z/19.2+'%';b.style.height=(i<0?87:i===2?79:56)*z/10.8+'%';b.style.transform='translate(-50%,-50%)';b.hidden=xx>1920||yy>1080||yy<0||xx<0;
  });
  if(prev!==phase)audioUI();if(speed||tilt!==aim)request()
 }
 function request(){if(!raf)raf=requestAnimationFrame(drawCamera)}
 on(window,'scroll',request);on(window,'resize',request);on(window,'pointermove',e=>{
   const r=cam.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   let v=!reduced.matches&&e.pointerType==='mouse'&&((x-.54)/.41)**2+((y-.65)/.33)**2<1&&scrollY<8?1:0;
   if(station.style.display!=='none')v=0;if(v!==aim){aim=v;request()}
 });
 on(document.documentElement,'pointerleave',()=>{aim=0;request()});life.signal.addEventListener('abort',()=>cancelAnimationFrame(raf));
 
 drawCamera();editorial(0,true);mapView(8)
}
function compare(i){
 const j=i===3?2:3;pop('A / B  ·  기타와 보컬 비교');
 for(let k of [2,3]){item(k,()=>listen(k)).dataset.audio=k;let p=document.createElement('p');p.textContent=k===2?'A   기타의 짧은 엇박과 색소폰의 긴 호흡에 집중해 보세요.':'B   같은 엇박 위로 보컬이 들어옵니다. 노래가 쉬는 자리의 기타에 귀를 기울여 보세요.';dlg.append(p)}
 row([['A 듣기',()=>listen(2),2],['B 듣기',()=>listen(3),3]]);row([[title(j)+' 열기',()=>go('editorial/'+j)]]);audioUI()
}
function editorial(i,embedded=false){
 let n=embedded||i===0?7:i===3?11:i===2?9:10;
 const {hot,svg,text,clear,cover,play,inside}=frame(n);
 if(i===1||i===4){
  let bg=$('path[fill="#25202F"]',svg);if(bg)$('g[data-name^=Cover_]',svg).before(bg);if(bg)bg.setAttribute('transform','translate(0 '+(i-2)*104+')');
  clear(1050,405,650,495);cover(1080,434,230,i);text(1351,486,'LISTENING NOTE',16,'#c6f56a');text(1351,540,'Track 0'+(i+1),36);
  text(1081,768,title(i),34);text(1081,813,track(i).artist,21,'#bbb5c6');text(1081,868,track(i).note,20,'#eceaf2',584);clear(1310,913,360,59);
  inside(893,430,74,508).forEach((a,k)=>all('path',a).forEach(p=>p.style.fill=k===i?'#c6f56a':'#aaa5b7'))
 }
 seq(5).forEach(k=>emphasize(hot(242,426+k*104,753,91,title(k),()=>go('editorial/'+k)),inside(343,428+k*104,476,43)));
 play(1080,434,230,230,i,'');hot(1070,911,240,67,'Apple Music에서 듣기',()=>openMusic(i),'glass');
 if([2,3].includes(i))hot(1330,910,260,65,'A/B 비교',()=>compare(i));
 hot(230,157,385,64,'이 경로의 음악',()=>choose(titles[0],seq(5),showSong));
}
const stations=[[534,655,'City Pop',0],[720,655,'Jazzy Pop',1],[875,500,'Japanese Bossa',2],[1100,500,'Jazz Bossa',3],[1300,300,'Bossa Nova',4],[1520,300,'MPB',4],[1680,460,'Samba',2],[534,345,'Indie Folk',10],[720,345,'Acoustic',11],[875,700,'Neo Soul',5],[1040,865,'R&B',5],[1260,865,'Soul Jazz',2],[1090,240,'Synth Pop',6],[1300,390,'Fusion',9],[1300,535,'Jazz Funk',5],[1440,675,'Latin Jazz',3],[1660,675,'Afrobeat',8]];
function mapView(n){
 const {hot,play,group,inside}=frame(n);
 if(n===8)hot(71,841,290,90,'전체 노선 펼치기',()=>go('map'));
 else ['전체 노선','에디터 노선','AI 노선'].forEach((t,i)=>hot(84,434+62*i,277,58,t,()=>go('map/'+(12+i))));
 stations.forEach(([x,y,l,k],j)=>{
  let b=hot(x-56,y-42,112,84,l,()=>{
    if(n===14&&j>=12){go('ai/'+k);return}
    if(j===1||j===2){go('map/'+(j+14));return}
    showSong(k,l+'에서 이어 듣기  ·  '+track(k).note)
  },'orb');
  const names=all('g[enable-background]',group('Route-'+(j<7?0:j<12?1:2)));
  emphasize(b,names[j<7?j:j<12?j-7:j-12]);
  if(j===2&&n===16||j===1&&n===15)b.onclick=()=>go('editorial/'+k);
 });
 if(n===14)hot(85,655,318,180,'AI 곡 탐색',()=>go('ai'));if(n<15){hot(1423,948,230,67,'Apple Music에서 듣기',()=>openMusic(2),'glass');play(966,913,123,123,2,'');hot(1100,918,300,116,'곡 상세',()=>go('editorial/2'))}
 else{hot(86,893,240,69,'Apple Music에서 듣기',()=>openMusic(n-14),'glass');hot(87,684,365,204,'리스닝 노트',()=>go('editorial/'+(n-14)))}
}
function routes(i){
 const {hot,group,inside}=frame(17+i);const open=k=>go('routes/'+(k+1===i?0:k+1));
 [[494,604],[307,604],[401,559]].forEach(([x,y],k)=>hot(x-22,y-22,44,44,['12월 12일','12월 8일','12월 3일'][k],()=>open(k),'orb'));
 seq(3).forEach(k=>{
  let y=492+83*k+(i&&k>=i?183:0);emphasize(hot(697,y,1024,80,titles[k],()=>open(k)),inside(786,y,540,79));
  if(i===k+1)seq(5).forEach(j=>hot(697+205*j,y+80,193,158,title(k*5+j),()=>showSong(k*5+j)))
 });
 hot(1490,406,169,62,'날짜별 경로 선택',()=>options('저장된 날짜',['12.12   '+titles[0],'12.08   '+titles[1],'12.03   '+titles[2]],i-1,k=>go('routes/'+(k+1))));
}
function about(){
 for(let j=0;j<3;j++){
  const {hot,group,inside}=frame(21+j);
  ['정거장','노선','환승'].forEach((t,i)=>emphasize(hot(232+i*164,402,140,65,t,()=>scrollToScreen(i)),inside(232+i*164,402,140,65)));
  hot(215,915,373,79,'다음 단계',()=>j<2?scrollToScreen(j+1):go('map'));
  [[1040,706,0],[1340,607,2],[1510,607,4]].slice(0,j?3:1).forEach(([x,y,i])=>hot(x-64,y-36,130,88,title(i),()=>go('editorial/'+i),'orb'));
  if(j===2)hot(1490,695,148,90,'관련 곡',()=>go('ai'))
 }
}

// Editorial features on a 0–10 scale: pulse, guitar, voice, acoustic character, spaciousness.
const profiles=[[8,4,8,3,4],[7,6,8,6,4],[6,8,0,9,5],[5,9,7,10,5],[4,6,0,9,7],[10,9,6,5,2],[10,0,7,0,5],[10,7,4,1,5],[9,9,7,2,5],[10,1,6,0,7],[3,10,9,10,3],[3,10,10,10,4],[4,9,9,9,6],[4,8,8,7,9],[4,4,7,3,10]];
function suggest(){
 if(seed===0&&distance===1&&features.length===1&&choice===0)return 2;
 const score=i=>{
   const delta=profiles[i].map((v,j)=>Math.abs(v-profiles[seed][j]));
   const carry=features.reduce((s,k)=>s+delta[k]*.65+(10-profiles[i][k])*.35,0)/features.length;
   const breadth=delta.reduce((a,b)=>a+b,0)/5+(track(i).routeId===track(seed).routeId?0:2.6)+(track(i).genreKr===track(seed).genreKr?0:1);
   return 1.6*carry+Math.abs(breadth-[1.5,4.4,7.5][distance])*1.75+(i===next(seed)?-.45:0)
 };
 return seq(15).filter(i=>i!==seed).sort((a,b)=>score(a)-score(b))[0]
}
async function recommend(mobile){
 result=!mobile&&seed===0&&choice===0&&distance===1?3:suggest();aiReason='';
 const run=life.signal;
 if(main.hasAttribute('aria-busy'))return;
 main.setAttribute('aria-busy','true');
 if(location.protocol.startsWith('http')&&['localhost','127.0.0.1','[::1]'].includes(location.hostname)){
  try{
   const res=await fetch('/recommend',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({seed,features,distance}),signal:AbortSignal.any([run,AbortSignal.timeout(7500)])});
   if(res.ok){let data=await res.json();if(track(data.index)&&Number.isInteger(data.index)&&data.index!==seed){result=data.index;aiReason=String(data.reason||'').slice(0,85)}}
  }catch{}
 }
 if(!run.aborted){main.removeAttribute('aria-busy');go(mobile?'result/'+result+'/'+seed:'ai/'+seed+'/'+result)}
}
function discovery(done){
 let {hot,clear,text,cover,play}=frame(done?25:24);
 if(seed){clear(420,540,530,109);swap($('section svg [data-name^="Cover_"] image'),seed);text(446,581,title(seed),34,'#eeeaf5',475);text(446,626,track(seed).artist,21,'#c4bdce',475)}
 hot(226,462,665,210,'출발곡 변경',()=>choose('익숙한 곡 선택',seq(15),i=>{seed=i;go('ai/'+i)}));
 ;[elements,distances].forEach((list,j)=>{
  let y=712+82*j,i=j?distance:choice;
  if(i!==(j?1:0)){clear(512,y,205,51);text(532,y+33,list[i],21)}
  hot(510,y,247,51,j?'탐색 폭':'이어 듣고 싶은 요소',()=>options(j?'탐색 폭':'이어 듣고 싶은 요소',list,i,k=>{if(j)distance=k;else{choice=k;features=[k]}go('ai/'+seed)}))
 });
 hot(242,891,271,56,'다음 곡 추천받기',()=>recommend(false),'glass');
 if(done){
  if(seed!==0||choice!==0||result!==3||aiReason){
   clear(986,516,705,50);clear(1189,512,483,173);clear(990,728,702,91);cover(1005,513,173,result);
   text(1216,554,'NEXT TRACK',16,'#c6f56a');text(1216,611,title(result),34,'#fff',421);text(1216,652,track(result).artist,20,'#c4bdce',427);
   text(1006,767,elements[choice]+' 중심으로 이어 듣기',25);text(1006,807,aiReason||track(result).note,18,'#ded9ec',629)
  }
  play(1004,511,176,176,result,'');hot(1186,502,471,195,'곡 상세',()=>showSong(result));hot(999,814,237,72,'Apple Music에서 듣기',()=>openMusic(result),'glass')
 }
}
function swap(img,i){img.removeAttributeNS('http://www.w3.org/1999/xlink','href');img.setAttribute('href',covers[i])}
function openMix(k){go(k?'saved/'+k:'mix')}
function openTrack(i){
 const continuing=location.hash.startsWith('#song/')&&audio&&!audio.paused&&playing!==i;
 state.recent=i;persist();if(playing!==i)stop();
 go('song/'+i,location.hash.startsWith('#song/'));
 if(continuing)listen(i)
}
function bookmark(f,k,i){
 let paths=f.inside(913,0,162,130,'path[stroke]'),mark=f.hot(900,0,174,144,'저장 또는 해제',()=>{toggle(k,i);update()});
 function update(){let set=state[k].includes(i);paths.forEach(p=>p.style.fill=set?'#c6f56a':'none');mark.setAttribute('aria-pressed',set)}
 update()
}
const muted='#cec8da';
function appStart(){
 const f=frame(26);
 f.hot(0,0,1080,1920,'곡선 시작 · 첫 방문 안내로 이동',()=>go('welcome'),'start');
}
function welcome(){
 let {hot}=frame(27);
 hot(23,10,245,146,'오늘의 발견',()=>go('home'));
 hot(93,1610,894,170,'오늘의 믹스 만나기',()=>go('home'),'glass');
 hot(210,1780,660,127,'내 곡으로 AI 탐색 시작',()=>go('seed'))
}
function home(){
 let {hot,play,clear,text,group}=frame(28),i=state.recent;
 hot(28,10,224,140,'내 보관함',()=>go('library'));
 hot(0,370,1080,633,'오늘의 믹스',()=>go('mix'),'lp');
 emphasize(hot(93,1000,894,162,'오늘의 추천 경로',()=>go('mix'),'glass'),$('image[width="470"]',group('Hero')),'lift');
 emphasize(hot(62,1233,466,263,'에디터 믹스',()=>go('mix')),group('Surface-01'),'lift');
 emphasize(hot(551,1233,467,263,'한 곡에서 이어 찾기',()=>go('seed')),group('Surface-02'),'lift');
 hot(58,1520,956,113,'내 보관함 열기',()=>go('library'));
 if(i){swap($('[data-name="Selected-track"] image'),i);clear(240,1660,590,160);text(258,1721,title(i),49,'#fff',575);text(258,1780,track(i).artist,36,muted,575)}
 hot(61,1643,808,190,title(i),()=>openTrack(i));
 const player=play(870,1664,148,153,i,'symbol');
 connectTransport(player,944.929,1740.284,40.948,$('[data-name="Selected-track"] circle+path'),$('[data-name="Selected-track"] circle'))
}
function mix(){
 const f=frame(29);bookmark(f,'mixes',0);
 const genreLabels=all('g[enable-background]',f.group('Editorial')).slice(-4);
 [130,374,624,876].forEach((x,j)=>{
   const k=[0,1,2,4][j];
   emphasize(f.hot(x-96,455,192,222,['City Pop','Jazzy Pop','Bossa Jazz','Bossa Nova'][j],()=>openTrack(k)),genreLabels[j])
 });
 seq(5).forEach(j=>emphasize(f.hot(64,1080+j*160,952,144,title(j),()=>openTrack(j)),f.inside(202,1095+160*j,654,57)))
}
function song(i){
 let f=frame(i===1?31:30),{svg,hot,clear,cover,play,text,rect}=f,t=track(i),j=next(i);
 bookmark(f,'songs',i);
 if(i>1){
  clear(440,155,600,345);$('path[fill="#31283F"]',svg)?.remove();cover(67,155,345,i);
  let words=t.title.split(' '),cut=words.length>1&&t.title.length>=16?Math.ceil(words.length/2):0;
  if(cut)text(460,214,words.splice(0,cut).join(' '),55,'#fff',543);
  text(460,cut?273:255,words.join(' '),cut?55:60,'#fff',545);
  text(460,332,t.artist,36,muted,538);let width=Math.max(178,t.genreEn.length*17+53);
  rect(460,366,width,58,29,'#31283F','#67547E',1.6);text(460+width/2,405,t.genreEn,30,'#fff',width-35,400,'middle');
  clear(724,1150,300,310);
  [t.harmony,t.rhythm,t.instruments].forEach((v,k)=>text(969,1214+k*102,v,34,muted,242,400,'end'));
  all('path[stroke="#D4A6FF"],path[stroke="#D1F296"],path[stroke="#F1A7DA"]',svg).forEach((p,k)=>p.setAttribute('d','M298 '+(1201+k*102)+'h'+4*[t.harmonyVal,t.rhythmVal,t.instVal][k]));
  cover(87,1674,132,j);clear(240,1660,620,150);text(252,1730,title(j),44,'#fff',620);text(252,1784,track(j).artist,33,muted,620)
 }
 hot(67,155,345,345,'앨범과 곡 정보',()=>showSong(i));
 hot(154,536,170,180,'이전 곡',()=>openTrack(next(i,-1)));connectTransport(play(450,536,180,180,i,'symbol'),540,625.5,89,$('image+path',f.group('Listen-action')),$('image',f.group('Listen-action')));hot(755,536,170,180,'다음 곡',()=>openTrack(j));
 hot(196,810,688,112,'Apple Music에서 듣기',()=>openMusic(i),'glass');
 songTabs(f,i);
 hot(65,1649,950,187,title(j),()=>openTrack(j))
}
// Keep the original glass backing, active gradient, and outlined tab lettering.
function songTabs(f,i){
 const {hot,svg,group,inside,text,node,cover}=f;
 const panel=group('Listening-note');
 const labels=all('g[enable-background]',panel).slice(0,3);
 const highlight=$('path[fill^="url"]:not([stroke])',panel),rim=group('Surface-03');
 const charts=inside(70,1154,944,311,'g[enable-background],path[stroke-width="9.0995"],text');
 const tabs=['곡 분석','다음 곡','관련 경로'].map((name,k)=>hot(89+307*k,1042,286,94,name,()=>render(k),'glass'));
 const children=[];
 function render(index){
  for(const el of children.splice(0))el.remove();
  charts.forEach(el=>el.style.display=index===0?'':'none');
  const shift='translate('+(index*307)+' 0)';
  for(const el of [highlight,rim])if(el)el.setAttribute('transform',shift);
  tabs.forEach((b,k)=>{
   b.setAttribute('aria-pressed',k===index);
   all('path',labels[k]).forEach(el=>el.style.fill=k===index?'#100E18':'#F6F3FB');
  });
  if(!index)return;
  for(let k=0;k<3;k++){
   let y=1202+102*k,id=next(i,k+1),mix=(Math.floor(i/5)+k)%3;
   const isSong=index===1,name=isSong?title(id):titles[mix],artist=isSong?track(id).artist:(k?'에디터 믹스 · 5곡':'현재 경로 · 5곡');
   children.push(cover(105,y-38,76,isSong?id:mix*5+2),text(210,y-1,name,35,'#f6f3fb',664,500),
    text(210,y+35,artist,29,muted,660),node('path',{d:'M945 '+(y-12)+'l12 12 -12 12',fill:'none',stroke:'#D1CADA','stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round'}));
   const link=hot(81,y-47,922,97,name,()=>isSong?openTrack(id):openMix(mix));
   children.push(emphasize(link,children[children.length-3]))
  }
 }
 render(0)
}
function seedView(){
 const {hot,svg,text,clear,inside}=frame(32),seeds=[0,5,10,6,14];
 let j=seeds.indexOf(seed);
 if(j<0){j=0;seed=0}
 if(j){
  const move=(e,y)=>e.setAttribute('transform','translate(0 '+y+')');
  inside(0,539+j*220,1080,182,'path[fill="#211E2C"],path[stroke="#BDB5C9"]').forEach(p=>move(p,-220*j));
  all('path[fill="#303426"],circle[fill="#C6F56A"],path[stroke="#0F0D16"]',svg).forEach(p=>move(p,220*j));
  clear(250,1720,600,111);text(552,1795,title(seed)+'에서 시작',44,'#fff',702,500,'middle')
 }
 seeds.forEach((k,m)=>hot(64,539+m*220,952,182,title(k),()=>{seed=k;draw(true)}).setAttribute('aria-pressed',m===j));
 hot(93,1695,894,170,'이 곡에서 시작',()=>go('preferences/'+seed),'glass')
}
function prefs(){
 const {hot,svg,text,clear,cover}=frame(33);
 if(seed){swap($('[data-name="Preferences"] image'),seed);clear(215,490,640,168);text(233,563,title(seed),48,'#fff',640);text(233,620,track(seed).artist,36,muted,640)}
 hot(54,492,972,163,'출발곡 변경',()=>choose('출발곡 변경',seq(15),k=>{seed=k;go('preferences/'+k,true)}));
 const paint=(el,c,s)=>{el.setAttribute('fill',c);if(s)el.setAttribute('stroke',s)};
 const switchBars=all('path[fill="#A36AED"],path[fill="#474451"]',svg),knobs=all('circle[fill="#F6F3FB"]',svg);
 all('path[stroke="#BC93FA"],path[stroke="#423C50"]',svg).sort((a,b)=>a.getBBox().y-b.getBBox().y).forEach((p,j)=>{
  let active=features.includes(j);
  paint(p,active?'#30263F':'#1B1924',active?'#BC93FA':'#423C50');paint(switchBars[j],active?'#A36AED':'#474451');knobs[j].setAttribute('cx',active?949:903)
 });
 elements.forEach((v,j)=>hot(69,858+j*141,944,116,v,()=>{
  if(features.includes(j)){if(features.length===1)return notify('한 가지 이상 선택해 주세요.');features=features.filter(k=>k!==j)}else features.unshift(j);
  choice=features[0];draw(true)
 }).setAttribute('aria-pressed',features.includes(j)));
 if(features.length!==1){clear(830,1370,190,65);text(965,1420,'선택 '+features.length+'개',31,'#d5afff',160,400,'end')}
 all('path[fill="#100E17"][stroke="#82798C"],path[stroke="#CDADFF"]',svg).forEach((p,j)=>paint(p,distance===j?'#584178':'#100E17',distance===j?'#CDADFF':'#82798C'));
 distances.forEach((v,j)=>hot(69+j*316,1474,300,105,v,()=>{distance=j;draw(true)},'glass').setAttribute('aria-pressed',distance===j));
 hot(64,1708,952,140,'다음 곡 추천받기',()=>recommend(true),'glass')
}
const shortNotes=['반복되는 베이스 위로 목소리가 떠올라요.','건반이 베이스의 리듬을 이어받아요.','기타의 엇박 위로 색소폰이 길게 이어져요.','기타가 박자를 짚고 보컬이 그 사이를 채워요.','선율이 밀려왔다 잦아들며 화성이 바뀌어요.','기타와 베이스가 짧게 주고받는 소리를 찾아보세요.','신스가 드럼처럼 일정한 박자를 만들어요.','짧은 기타 소리가 반복되며 춤추는 박자가 돼요.','기타 리프가 보컬 사이의 빈 곳을 채워요.','전자음 위로 목소리가 악기처럼 겹쳐져요.','기타 사이로 드문드문 피아노가 들려요.','겹친 목소리와 여린 기타 소리가 함께 맴돌아요.','기타와 만돌린의 울림이 점점 넓어져요.','슬라이드 기타가 노래 끝을 길게 늘여요.','신스와 기타의 긴 잔향이 멜로디를 감싸요.'];
function recommendation(i){
 const {hot,group,text,clear}=frame(34);
 if(i!==2||seed!==0||choice!==0||features.length!==1||aiReason){
  clear(60,220,960,150);clear(56,960,965,300);clear(90,1410,915,150);
  swap($('image',group('Orbit-art')),i);
  text(69,321,track(i).genreKr+'의 '+elements[choice]+' 만나기',61,'#fff',945,500);
  text(71,988,track(i).genreEn.toUpperCase(),23,'#ee98d5',628);
  let name=text(70,1142,title(i),96,'#fff',926);name.style.fontFamily='Georgia,serif';if(name.getComputedTextLength()>926)name.setAttribute('font-size',parseFloat(name.getAttribute('font-size'))*926/name.getComputedTextLength());text(73,1222,track(i).artist,39,muted,909);
  text(112,1470,features.map(k=>elements[k]).join(' · ')+'에 귀를 기울여 보세요.',37,muted,853);
  text(112,1530,aiReason||shortNotes[i],37,muted,853)
 }
 hot(284,424,511,514,'곡 상세',()=>openTrack(i));hot(196,1654,688,112,'Apple Music에서 듣기',()=>openMusic(i),'glass');
 hot(215,1795,650,110,'이 곡에서 이어 찾기',()=>{seed=i;go('preferences/'+i)})
}
function library(){
 const {hot,group,clear,text,cover,rect}=frame(35),{songs,mixes}=state;
 hot(65,511,950,118,'모든 저장 믹스',()=>mixes.length?options('저장한 믹스',mixes.map(i=>titles[i]),-1,k=>openMix(mixes[k])):go('mix'));
 if(mixes.join()!=='1,2'){
  clear(897,525,140,100);text(1009,603,mixes.length+'개',36,muted,130,400,'end');
  all('path',group('Frost-surface')).forEach((p,k)=>{if(k>=mixes.length)p.remove()});
  for(let k=0;k<2;k++){
   let g=group('Collection'+k),i=mixes[k],x=69+487*k;
   if(i===k+1)continue;
   if(i===undefined){g.remove();continue}
   let imgs=all('image',g);[0,4,1,3,2].forEach((a,b)=>swap(imgs[b],5*i+a));
   clear(x,862,455,131);text(x+30,895,'VOL. 0'+[12,10,11][i],26,'#d2a8fe');text(x+30,967,titles[i],39,'#fff',399)
  }
  if(!mixes.length){text(69,855,'에디터 믹스를 저장해 보세요.',42,muted);hot(69,755,942,172,'믹스 둘러보기',()=>go('mix'))}
 }
 mixes.slice(0,2).forEach((k,j)=>hot(69+j*487,645,455,463,titles[k],()=>openMix(k)));
 hot(63,1195,966,106,'저장한 곡 전체 보기',()=>songs.length?choose('저장한 곡',songs,openTrack):go('seed'));
 if(songs.join()!=='2,5,14'){
  clear(62,1300,960,520);clear(62,1300,960,520,'image,path[stroke]');clear(890,1210,142,96);
  text(1009,1280,songs.length+'곡',36,muted,140,400,'end');
  songs.slice(0,3).forEach((i,j)=>{let y=1333+157*j;cover(74,y,123,i);text(233,y+53,title(i),46,'#fff',676);text(233,y+110,track(i).artist,34,muted,676);text(970,y+77,'›',48)});
  if(!songs.length){text(69,1430,'곡 상세에서 북마크를 눌러 보세요.',40,muted);hot(69,1320,942,174,'곡 둘러보기',()=>go('seed'))}
 }
 songs.slice(0,3).forEach((i,j)=>hot(65,1318+157*j,951,154,title(i),()=>openTrack(i)))
}
function saved(k){
 const {hot,clear,text}=frame(35+k);
 if(!state.mixes.includes(k)){clear(800,714,235,110);text(1008,788,'저장하기',35,'#c6f56a',175,400,'end')}
 const edges=[117,260,408,672,820,963];
 seq(5).forEach(j=>hot(edges[j],278,edges[j+1]-edges[j],268,title(k*5+j),()=>openTrack(k*5+j)));
 hot(810,714,232,110,'믹스 저장 또는 해제',()=>{toggle('mixes',k);draw(true)});
 seq(5).forEach(j=>hot(64,915+j*153,952,153,title(k*5+j),()=>openTrack(k*5+j)));
 hot(93,1695,894,170,'첫 곡 열기',()=>openTrack(k*5),'glass')
}
if(isApp){
 let origin;
 main.addEventListener('touchstart',e=>{origin=e.touches.length===1?e.touches[0]:null},{passive:true});
 main.addEventListener('touchend',e=>{
   if(!origin||dlg.open||e.touches.length)return;
   const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY;
   origin=null;if(Math.abs(dx)<75||Math.abs(dx)<2*Math.abs(dy))return;
   const [path,id]=location.hash.slice(1).split('/');
   if(path==='home'&&dx<0)go('library');
   else if(path==='song'&&track(+id))openTrack(next(+id,dx<0?1:-1));
   else if(path==='welcome'&&dx<0)go('home');
   else if(path&&path!=='home'&&path!=='welcome'&&dx>0)back()
 },{passive:true})
}
history.scrollRestoration='manual';
function draw(quiet=false){
 const prevFocus=quiet?document.activeElement?.getAttribute('aria-label'):null;
 life?.abort();main.removeAttribute('aria-busy');life=new AbortController();dlg.close();if(location.hash!==lastHash)$('output').classList.remove('show');
 const firstLaunch=isApp&&(!location.hash||location.hash==='#launch')&&!!$('section[data-page="26"] svg',main)&&!$('button',main);
 if(!firstLaunch)main.replaceChildren();window.scrollTo(0,0);
 lastHash=location.hash;const [p,a,b]=lastHash.slice(1).split('/'),num=(v,max,def=0)=>Number.isInteger(+v)&&+v>=0&&+v<=max?+v:def;
 if(isApp){
  switch(p){
   case 'welcome':welcome();break;case 'home':home();break;case 'mix':mix();break;
   case 'song':song(num(a,14));break;case 'seed':seedView();break;
   case 'preferences':seed=num(a,14,seed);prefs();break;
   case 'result':seed=num(b,14,seed);result=num(a,14,2);recommendation(result);break;
   case 'library':library();break;case 'saved':saved(+a===2?2:1);break;
   default:appStart()
  }
 }else{
  switch(p){
   case 'editorial':editorial(num(a,4,2));break;
   case 'map':mapView([12,13,14,15,16].includes(+a)?+a:12);break;
   case 'routes':routes(num(a,3));break;case 'about':about();break;
   case 'ai':seed=num(a,14);if(b!==undefined)result=num(b,14,3);discovery(b!==undefined);break;
   default:journey()
  }
 }
 if(prevFocus)all('button',main).find(b=>b.getAttribute('aria-label')===prevFocus)?.focus({preventScroll:true});
 const labels=['음악을 선으로 잇다','LP 위로 포인터 이동','곡 선택','오늘의 경로','리듬을 따라가다','보사노바에 닿다','에디토리얼','장르 지도 미리보기','에디토리얼 상세','리스닝 노트','곡 비교','장르 지도','에디터 노선','AI 노선','재지 팝','환승','내 노선도','시티팝에서 보사노바까지','디스코에서 하우스로','포크에서 드림 팝으로','정거장','노선','환승','AI 곡 탐색','다음 곡','앱 시작','첫 방문 안내','오늘의 발견','에디터 믹스','곡 상세','곡 상세','출발곡 선택','탐색 조건','추천곡','내 보관함','디스코에서 하우스로','포크에서 드림 팝으로'];
 all('section',main).forEach(el=>{el.setAttribute('aria-label',labels[+el.dataset.page-1]);$('.board>svg',el).setAttribute('aria-hidden','true')});
 document.title='곡선 · '+(p==='song'&&track(+a)?title(+a):$('section').getAttribute('aria-label'));
 if(quiet)remember();
 if(!quiet&&main.childElementCount===1&&$('section').dataset.page!=='26'&&document.visibilityState==='visible'&&!reduced.matches){
   const scene=main.firstChild;
   scene.animate([{opacity:.9},{opacity:1}],{duration:160,easing:'ease-out'})
 }
 if(audio&&!all('main [data-audio]').some(el=>Number(el.dataset.audio)===playing))stop();
 audioUI()
}
onhashchange=()=>{if(lastHash!==location.hash)draw()};
document.addEventListener('keydown',e=>{
 if(dlg.open||e.metaKey||e.altKey||e.ctrlKey)return;
 if(isApp&&$('section')?.dataset.page==='26'){
  if(e.key==='Enter'||e.key===' '){e.preventDefault();go('welcome')}
  return
 }
 if(e.key==='Escape')back();
 if(isApp&&/^#song\//.test(location.hash)&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();openTrack(next(+location.hash.split('/')[1],e.key==='ArrowLeft'?-1:1));return
 }
 if(isApp&&e.key==='ArrowLeft')back();
 if(!isApp&&main.childElementCount>1&&['ArrowDown','ArrowUp'].includes(e.key)){
  e.preventDefault();scrollToScreen(Math.round(scrollY/$('section').offsetHeight)+(e.key==='ArrowDown'?1:-1))
 }
});
recall();draw();remember();
window.addEventListener('storage',e=>{
 if(e.key!==key||!e.newValue)return;
 try{Object.assign(state,JSON.parse(e.newValue))}catch{return}
 if(isApp&&!dlg.open&&['home','library','mix','saved','song'].includes(location.hash.slice(1).split('/')[0]))draw(true)
});
window.addEventListener('pagehide',stop);
