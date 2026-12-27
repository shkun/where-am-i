// The game itself. Everything works with a TV remote: arrows move, OK picks, Back opens the menu, 1 to 4 pick an answer.
(function(){
const $=i=>document.getElementById(i),ctx=$('cv').getContext('2d'),KEY='where-am-i-v1',MODE_IDS=Object.keys(MODES);
const NAMES=['Player 1','Player 2'],COLORS=['#c93420','#1c68a8'];
let S=fresh('walk'),paused=null,bannerUntil=0,t=9,last=0,lockUntil=0,demo=0;
function fresh(mode){return{phase:'title',mode,i:0,order:makeOrder(Math.random),opts:[],miss:[],pts:[],sound:true}}
const load=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));return d&&d.order&&d.order.length==TOTAL&&d.i<TOTAL?d:null}catch(e){return null}};
const save=()=>{try{S.phase=='end'?localStorage.removeItem(KEY):localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let saved=load();
const q=()=>S.order[S.i],place=()=>placeAt(q()),turn=()=>playerFor(S.i),level=()=>levelOf(S.i);
const total=p=>S.pts.reduce((a,x,i)=>a+(playerFor(i)==p?x:0),0);
const modeNow=()=>S.phase=='title'?(S.mode=='mix'?MODE_IDS[demo%4]:S.mode):S.mode=='mix'?MODE_IDS[S.i%4]:S.mode;

// Short tones, made on the spot so there are no sound files to load.
let audio=null;
function tones(list){if(!S.sound)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();list.forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),at=audio.currentTime+i*.13;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.16,at);g.gain.exponentialRampToValueAtTime(.001,at+.28);o.connect(g);g.connect(audio.destination);o.start(at);o.stop(at+.3)})}catch(e){}}

const btn=(id,html,cls,off)=>'<button id="'+id+'" class="'+(cls||'')+'"'+(off?' disabled':'')+'>'+html+'</button>';
const label=p=>p.place+'<small>'+p.land+'</small>';
function bars(){return '<div class="lv">'+LEVELS.map((l,n)=>'<i><u style="width:'+Math.min(100,Math.max(0,(S.pts.length-n*PER_LEVEL)*10))+'%"></u></i>').join('')+'</div>'}
function show(focus){
  const f=paused?'menu':S.phase,now=S.phase=='play'||S.phase=='yes'||S.phase=='level';
  $('scores').hidden=S.phase=='title';
  $('scores').innerHTML=[0,1].map(p=>'<div class="who '+'ab'[p]+(now&&turn()==p?' now':'')+'">'+NAMES[p]+'<b>'+total(p)+'</b></div>').join('');
  $('sign').hidden=S.phase!='yes'||!!paused;$('sign').innerHTML=S.phase=='yes'?'<div>'+place().place+'<span>'+place().land+'</span></div>':'';
  $('bird').setAttribute('class',S.phase=='yes'&&S.pts[S.i]>0?'yay':'');
  let h='',say='';
  if(f=='title'){
    say="Hi, I'm Pip! Two players, 50 mystery places. How shall we travel?";
    h='<h1>Where am I?</h1><p class="sub">Pick a way to travel, then start.</p><div class="two">'+MODE_IDS.map(m=>btn('m-'+m,MODES[m],S.mode==m?'on':'')).join('')+'</div>'+btn('m-mix','Surprise mix',S.mode=='mix'?'on':'')+(saved?btn('resume','Keep playing<small>Question '+(saved.i+1)+' of 50</small>','go')+btn('start','New game'):btn('start','Start','go'));
  }else if(f=='level'){
    const l=LEVELS[level()];say=level()?'Level '+(level()+1)+'! The places are getting trickier.':'Take turns with the remote. '+NAMES[turn()]+' goes first!';
    h='<h2>Level '+(level()+1)+' of 5: '+l.name+'</h2>'+bars()+'<p class="sub">'+l.points+' points for the first try, '+l.points/2+' for the second.</p>'+btn('go',level()?'Next level':"Let's go!",'go')+btn('menu','Menu','quiet');
  }else if(f=='play'){
    say=S.miss.length?(S.miss[S.miss.length-1]<0?"Time's up! Clue: ":'Good try! Clue: ')+place().clue:NAMES[turn()]+', where are we?';
    h='<h2>Question '+(S.i+1)+' of 50</h2>'+S.opts.map((o,k)=>btn('o'+k,label(placeAt(o)),'',S.miss.indexOf(k)>=0)).join('')+btn('menu','Menu','quiet');
  }else if(f=='yes'){
    const p=S.pts[S.i];say=(p?'Yes! ':'It was ')+(p?'You found ':'')+place().see+'. '+place().fact;
    h='<h2>'+(p?'+'+p+' points for '+NAMES[turn()]:'No points this time')+'</h2>'+bars()+btn('next',S.i==TOTAL-1?'See who won':'Next','go')+btn('menu','Menu','quiet');
  }else if(f=='end'){
    const a=total(0),b=total(1);say=a==b?"It's a tie! You are both globe masters.":NAMES[a>b?0:1]+' wins! What a trip around the world.';
    h='<h2>'+(a==b?'A perfect tie':NAMES[a>b?0:1]+' wins!')+'</h2><table><tr><th>Level</th><th>P1</th><th>P2</th></tr>'+LEVELS.map((l,n)=>'<tr><td>'+l.name+'</td>'+[0,1].map(p=>'<td>'+S.pts.reduce((s,x,i)=>s+(levelOf(i)==n&&playerFor(i)==p?x:0),0)+'</td>').join('')+'</tr>').join('')+'</table>'+btn('home','Play again','go');
  }else{
    say='Taking a break. Your game is saved on this TV.';
    h='<h2>Menu</h2>'+btn('back','Keep playing','go')+'<div class="two">'+MODE_IDS.map(m=>btn('c-'+m,MODES[m],S.mode==m?'on':'')).join('')+'</div>'+btn('c-mix','Surprise mix',S.mode=='mix'?'on':'')+btn('sound','Sound: '+(S.sound?'on':'off'))+btn('home','Leave game','quiet');
  }
  $('talk').textContent=say;$('panel').innerHTML=h;
  const el=(focus&&$(focus))||$('panel').querySelector('.go')||$('panel').querySelector('button:not([disabled])');if(el)el.focus();
}
function banner(html,color,ms){const b=$('banner');b.innerHTML=html;b.style.background=color;b.hidden=false;bannerUntil=Date.now()+ms}
function ask(){S.phase='play';S.miss=[];S.left=SECONDS[0];S.opts=makeChoices(q(),Math.random);t=0;lockUntil=Date.now()+700;banner(NAMES[turn()]+"<small>It's your turn!</small>",COLORS[turn()],1500);save();show()}
function levelUp(){S.phase='level';t=0;const l=LEVELS[level()];banner('Level '+(level()+1)+'<small>'+l.name+'</small>','#3b1a50',1e9);save();show()}
function pick(k){
  if(S.miss.indexOf(k)>=0)return;
  if(placeAt(S.opts[k])==place()){S.pts.push(pointsFor(level(),S.miss.length));tones([523,659,784,1047])}
  else if(missed(k))return;
  S.phase='yes';t=Math.max(t,17);lockUntil=Date.now()+500;save();show();
}
// A wrong pick, or running out of time (k = -1). Returns true if the player still has a second try.
function missed(k){S.miss.push(k);tones([330,262]);if(S.miss.length<2){S.left=SECONDS[1];lockUntil=Date.now()+(k<0?700:0);save();show();return true}S.pts.push(0);return false}
function timeUp(){if(missed(-1))return;S.phase='yes';t=Math.max(t,17);lockUntil=Date.now()+700;save();show()}
// The bar shrinks from full to empty and turns red for the last few seconds. It waits during the menu and the turn banner.
function drawTimer(d){
  const b=$('timer'),on=S.phase=='play'&&!paused;
  if(on&&$('banner').hidden){S.left=Math.max(0,S.left-Math.min(1,d/1000));if(!S.left){timeUp();return drawTimer(0)}}
  const part=S.phase=='play'?S.left/SECONDS[S.miss.length?1:0]*100:0;
  b.className=S.phase=='play'?(S.left<=6?'on low':'on'):'';b.firstChild.style.width=part+'%';b.setAttribute('aria-valuenow',Math.round(part));
}
function press(id){
  if(Date.now()<lockUntil)return;
  const n=id.slice(2);
  if(id.slice(0,2)=='m-'){S.mode=n;t=9;show(id)}
  else if(id.slice(0,2)=='c-'){S.mode=n;save();show(id)}
  else if(/^o\d$/.test(id))pick(+id.slice(1));
  else if(id=='start'){full();guard();S=fresh(S.mode);levelUp()}
  else if(id=='resume'){full();guard();S=saved;$('banner').hidden=true;if(S.phase=='level')levelUp();else{if(S.left==null)S.left=SECONDS[0];t=S.phase=='yes'?17:0;show()}}
  else if(id=='go'){$('banner').hidden=true;ask()}
  else if(id=='next'){if(S.i==TOTAL-1){S.phase='end';save();tones([523,659,784,1047,1319]);show()}else{S.i++;S.i%PER_LEVEL?ask():levelUp()}}
  else if(id=='menu'){paused=true;save();show()}
  else if(id=='back'){paused=null;last=0;show()}
  else if(id=='sound'){S.sound=!S.sound;save();show(id);tones([660])}
  else if(id=='home'){paused=null;saved=load();$('banner').hidden=true;const m=S.mode;S=fresh(m);t=9;show()}
}
// Fills the screen where the TV browser allows it.
function full(){const e=document.documentElement,f=e.requestFullscreen||e.webkitRequestFullscreen;if(f&&!document.fullscreenElement)try{const r=f.call(e);if(r&&r.catch)r.catch(()=>{})}catch(x){}}
$('panel').addEventListener('click',e=>{let b=e.target;while(b&&b.tagName!='BUTTON')b=b.parentNode;if(b&&b.id&&!b.disabled)press(b.id)});

// Arrow keys: move to the closest button in that direction.
function move(dx,dy){
  const all=[].slice.call($('panel').querySelectorAll('button:not([disabled])')),cur=document.activeElement;if(all.indexOf(cur)<0){if(all[0])all[0].focus();return}
  const mid=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},m=mid(cur);let best=null,score=1e9;
  all.forEach(b=>{const p=mid(b),x=p[0]-m[0],y=p[1]-m[1],fwd=x*dx+y*dy,side=Math.abs(x*dy)+Math.abs(y*dx);if(b!=cur&&fwd>4&&(dy||side<fwd)&&fwd+side*.6<score){score=fwd+side*.6;best=b}});
  if(best){best.focus();if(best.scrollIntoView)best.scrollIntoView({block:'nearest'})}
}
// TVs name their keys differently, so check the key's name first and its number second.
const NAMED={ArrowLeft:37,Left:37,ArrowUp:38,Up:38,ArrowRight:39,Right:39,ArrowDown:40,Down:40,Enter:13,Select:13,OK:13,GoBack:27,BrowserBack:27,XF86Back:27,Escape:27,Backspace:27};
const BACK_KEYS=[27,8,461,10009,166,4];
let backAt=0;
function goBack(){if(Date.now()-backAt<400)return;backAt=Date.now();lockUntil=0;press(paused?'back':S.phase=='end'?'home':'menu')}
document.addEventListener('keydown',e=>{
  const k=NAMED[e.key]||e.keyCode||e.which,arrows={37:[-1,0],38:[0,-1],39:[1,0],40:[0,1]};
  if(arrows[k]){e.preventDefault();move(arrows[k][0],arrows[k][1])}
  else if(BACK_KEYS.indexOf(k)>=0){if(S.phase!='title'){e.preventDefault();goBack()}}
  else if(k==13){const b=document.activeElement;e.preventDefault();if(!e.repeat&&b&&b.tagName=='BUTTON'&&!b.disabled)press(b.id)}
  else{const d=k>=96&&k<=105?k-96:k-48,b=S.phase=='play'&&!paused&&d>=1&&d<=4&&$('o'+(d-1));if(b&&!b.disabled)press(b.id)}
});
// Many TV browsers (LG's included) keep Back for themselves and leave the page.
// A spare history step catches that during a game, so Back opens the menu instead.
const guard=()=>{try{history.pushState({game:1},'')}catch(e){}};
window.addEventListener('popstate',()=>{if(S.phase!='title'){guard();goBack()}});
// Remotes with a pointer, such as LG's Magic Remote: the button under the pointer lights up.
$('panel').addEventListener('mouseover',e=>{let b=e.target;while(b&&b.tagName!='BUTTON')b=b.parentNode;if(b&&!b.disabled&&document.activeElement!=b)b.focus()});

// Draws the clip. If the TV can't keep up, the picture is drawn at a lower size instead of stuttering.
const SIZES=[[1280,720],[960,540],[640,360]];let size=0,slow=0,frames=0;
function frame(now){
  requestAnimationFrame(frame);
  const d=last?now-last:33;if(last&&d<30)return;last=now;
  if(!$('banner').hidden&&Date.now()>bannerUntil)$('banner').hidden=true;
  drawTimer(d);
  if(paused||S.phase=='level')return;
  if(S.phase=='title'){t+=Math.min(.1,d/1000);if(t>25){t=6;demo++}}
  else if($('banner').hidden)t+=Math.min(.1,d/1000)*1.15;
  const p=S.phase=='title'?LEVELS[0].places[[6,9,2,5][demo%4]]:S.phase=='end'?LEVELS[4].places[6]:place(),s=SIZES[size],begun=performance.now();
  ctx.setTransform(s[0]/1280,0,0,s[1]/720,0,0);drawScene(ctx,p,modeNow(),t);
  frames++;if(performance.now()-begun>28||d>70)slow++;
  if(frames==45){if(slow>22&&size<2){size++;$('cv').width=SIZES[size][0];$('cv').height=SIZES[size][1]}frames=slow=0}
}
show();requestAnimationFrame(frame);window.gameReady=true;
})();
