// Puts a landmark in its surroundings and films it four ways: on foot, by bike, by drone and by train.
const MODES={walk:'Walking',bike:'Biking',drone:'Drone',train:'Train'};
const SKY={day:['#5fb0e6','#e9f5ee'],dawn:['#86bfe6','#ffe0d2'],sunset:['#f5935a','#ffe6ab'],cold:['#8fb6d2','#eef4f4'],night:['#101a40','#33407c'],sea:['#1687b8','#0c5b93']};
const GROUND={grass:['#8cc46a','#5f9d50'],sand:['#eec88a','#d9a35e'],dry:['#e6bd62','#c98f45'],plaza:['#d9cfc0','#b5a793'],snow:['#ffffff','#cfe0ee'],water:['#58a5c4','#1f6489'],salt:['#f6f4fb','#c9d3ea'],seabed:['#e6d08f','#b79a5c']};
const BACK={
  none(){},
  hills(h,dx,n){for(let r=0;r<2;r++){c.fillStyle=n?['#26315f','#1d274f'][r]:['#a9cfae','#86b98a'][r];c.beginPath();c.moveTo(-10,h+4);for(let x=-10;x<=1300;x+=26)c.lineTo(x,h-(46-r*22)-(34-r*10)*Math.sin((x+dx*(1+r))/(150+r*50)+r));c.lineTo(1300,h+4);c.fill()}},
  dunes(h,dx){for(let r=0;r<2;r++){c.fillStyle=['#efc78d','#e4b373'][r];c.beginPath();c.moveTo(-10,h+4);for(let x=-10;x<=1300;x+=26)c.lineTo(x,h-24+r*10-18*Math.sin((x+dx*(1+r))/170+r*2));c.lineTo(1300,h+4);c.fill()}},
  peaks(h,dx){for(let i=0;i<6;i++)at(wrap(i*290-dx,1740)-230,h+3,.95,()=>peak(0,210,150+rnd(i)*90,'#a5bccf','#8aa5bd',1))},
  jungle(h,dx){for(let r=0;r<2;r++)for(let i=0;i<30;i++){const x=wrap(i*52-dx*(1+r*.4)+r*26,1560)-120;disc(x,h-12-r*-8-rnd(i+r*40)*26,38,r?'#4f8f4e':'#74ad6c')}},
  pines(h,dx){for(let i=0;i<30;i++)at(wrap(i*50-dx,1500)-90,h+4,.75+rnd(i)*.5,PROPS.pine)},
  houses(h,dx){for(let i=0;i<20;i++){const x=wrap(i*78-dx,1560)-120,t=54+rnd(i)*44;rect(x,h-t,70,t+4,['#e8c9a4','#d9a98a','#efdcbc','#c9b2a0'][i%4]);poly([[x-5,h-t],[x+35,h-t-26],[x+75,h-t]],['#a8523c','#7a5a50'][i%2]);for(let a=0;a<3;a++)rect(x+11+a*19,h-t+14,9,14,'#6d5648')}},
  skyline(h,dx){for(let i=0;i<24;i++){const x=wrap(i*62-dx,1488)-90,t=60+rnd(i)*130;rect(x,h-t,54,t+4,['#8ea3bb','#a5b6c8','#7f95b0'][i%3]);for(let a=0;a<3;a++)for(let b=0;b<t/24-1;b++)rect(x+9+a*14,h-t+10+b*24,7,11,'#dff0fa')}},
  sea(h){rect(0,h-26,1280,30,'#4f94b4');rect(0,h-26,1280,3,'#8cc3d8')}
};
// Which things belong in the sky, and which only make sense on water. Others keep to the shore.
const FLYERS={gull:1,toucan:1,balloon:1,fish:1,turtle:1},FLOATERS={boat:1,sail:1,gondola:1,junk:1};

function pip(x,y,s,t){at(x,y+2*Math.sin(t*3),s,()=>{c.translate(-60,-114);curve([14,72],[[18,46,40,34,62,38],[82,42,88,58,84,76],[80,94,68,102,50,102],[34,102,10,92,4,82]],'#fff');curve([22,72],[[34,58,56,58,68,72],[60,90,36,94,22,72]],'#cfe3f2');curve([58,48],[[54,22,62,8,78,8],[94,8,100,22,94,32],[88,42,80,42,80,58]],'#fff');curve([88,16],[[120,30],[116,56,92,62,84,42]],'#ff8a1f');poly([[88,16],[120,30],[86,34]],'#ffb347');disc(80,20,4.500,'#3b1a50');curve([62,11],[[66,1,84,-1,90,8]],'#2f7fc4');line([[88,8],[100,11]],5,'#1f5a91')})}

function drawScene(ctx,place,mode,t){
  c=ctx;
  const k=smooth(t/20),night=place.sky=='night',sea=place.sky=='sea';
  const cam={walk:{h:452,x:640+470*(1-k),s:.8+.28*k,v:20,bob:4*Math.sin(t*5)},bike:{h:440,x:640+190*(1-k),s:.36+.7*k,v:44,bob:2.500*Math.sin(t*9)},drone:{h:210+40*k,x:640-330*(1-k)+14*Math.sin(t*.7),s:.34+.66*k,v:24,bob:7*Math.sin(t*1.100)},train:{h:430,x:1450-830*k,s:1,v:120,bob:1.500*Math.sin(t*16)}}[mode];
  const h=cam.h,go=t*cam.v;
  c.save();c.translate(0,cam.bob);
  // sky
  const S=SKY[place.sky];rect(-20,-20,1320,h+40,grad(0,h,S[0],S[1]));
  if(night){for(let i=0;i<60;i++)disc(rnd(i)*1280,rnd(i+70)*h*.8,1+rnd(i+9)*1.800,'rgba(255,255,255,'+(.5+.4*Math.sin(t*2+i))+')');disc(1060,92,34,'#fff6d6');disc(1074,84,30,S[0])}
  else if(sea){for(let i=0;i<5;i++)poly([[i*300-40+30*Math.sin(t*.4+i),-20],[i*300+60+30*Math.sin(t*.4+i),-20],[i*300-60,h],[i*300-260,h]],'rgba(255,255,255,.07)');for(let i=0;i<26;i++)disc(wrap(i*97,1280)+6*Math.sin(t*2+i),h-wrap(t*46+i*67,h),3+i%4*2,'rgba(255,255,255,.35)')}
  else{disc(230,mode=='drone'?84:150,46,place.sky=='sunset'?'#fff0c4':'#fff7dc');for(let i=0;i<6;i++)cloud(wrap(i*290-go*.12,1740)-230,(mode=='drone'?34:66)+(i*53%110),.9+(i%3)*.35,'rgba(255,255,255,.82)')}
  BACK[place.back](h,go*.22,night);
  // ground
  const G=GROUND[place.ground];rect(-20,h,1320,740-h,grad(h,720,G[0],G[1]));
  if(place.ground=='water'||place.ground=='salt'){c.fillStyle=place.ground=='water'?'rgba(255,255,255,.3)':'rgba(150,165,200,.35)';for(let i=0;i<56;i++){const y=h+6+(714-h)*((i*37%56)/56),q=(y-h)/(720-h);c.fillRect(wrap(i*211-go*(.4+q),1400)-90,y,26+70*q,1.500+2.500*q)}}
  else if(place.ground=='plaza')for(let i=0;i<9;i++){const y=h+8+i*i*4;rect(-20,y,1320,2,'rgba(90,70,50,.14)')}
  else for(let i=0;i<34;i++){const y=h+14+(690-h)*((i*29%34)/34),q=(y-h)/(720-h);oval(wrap(i*173-go*(.4+q),1400)-60,y,16+34*q,2+5*q,'rgba(60,50,30,.08)')}
  // landmark
  const base=mode=='drone'?h+60+150*k:h+4;
  if(mode=='drone')oval(cam.x,base+4,430*cam.s,26*cam.s,'rgba(30,30,50,.12)');
  at(cam.x,base,cam.s,()=>LM[place.id](t));
  // moving things in front
  const ps=mode=='drone'?.62:.98,py=mode=='drone'?base+66:h+92,wet=place.ground=='water';
  for(let i=0;i<7;i++){const n=place.props[i%place.props.length],x=wrap(i*236+90-go*(FLYERS[n]?.3:.55),1652)-190,row=i%3;
    if(FLYERS[n])at(x,py-(mode=='drone'?-20:0)-30,ps*.8,()=>PROPS[n](t,i));
    else{const y=py+row*13+(mode=='drone'?row*22:0);if(wet&&!FLOATERS[n]){oval(x+8,y+3,86*ps,13*ps,n=='penguin'?'#e9dcc0':'#d9c08a')}else oval(x+4,y+2,48*ps,6*ps,'rgba(30,30,50,.14)');at(x,y,ps*(.9+row*.1),()=>PROPS[n](t,i))}}
  c.restore();
  VIEW[mode](t,k,go,place,night);
}

const VIEW={
  walk(t,k,go,p,night){
    const y=628,b=4*Math.sin(t*5);rect(0,y,1280,92,night?'#7f8aa8':'#e6d6b8');rect(0,y,1280,7,night?'#a5afc9':'#f6ebd3');
    for(let i=0;i<12;i++){const x=wrap(i*130-go*3.200,1560)-140;line([[x,y+8],[x-40,722]],3,'rgba(90,70,50,.25)')}line([[0,y+44],[1280,y+44]],3,'rgba(90,70,50,.2)');
    for(let i=0;i<2;i++){const x=wrap(i*900+500-go*3.200,1800)-200;rect(x-6,330,12,302,'#3a4652');rect(x-26,300,52,36,'#3a4652');rect(x-19,306,38,26,night?'#ffe08a':'#fdf3cf');poly([[x-32,302],[x,278],[x+32,302]],'#2b343e')}
    at(250,690,1.150,()=>{const s=Math.sin(t*5);line([[-6,-8],[-6+14*s,16]],7,'#ff8a1f');line([[10,-8],[10-14*s,16]],7,'#ff8a1f');rect(38,-44+3*s,42,30,'#ff5b45');rect(38,-32+3*s,42,5,'#3b1a50')});pip(250,696+b*.5,1.250,t);
  },
  bike(t,k,go,p,night){
    poly([[590,560],[690,560],[1190,720],[90,720]],night?'#5d6684':'#8f8a8c');for(let i=0;i<6;i++){const q=wrap(i/6+t*.55,1),a=q*q;const y=560+160*a,w=3+11*a;poly([[640-w,y],[640+w,y],[640+w*1.300,y+6+26*a],[640-w*1.300,y+6+26*a]],'#fff4d0')}
    const s=6*Math.sin(t*2.200);c.save();c.translate(640+s,724);c.rotate(.02*Math.sin(t*2.200));
    line([[0,10],[0,-70]],18,'#2f7fc4');c.strokeStyle='#38434f';c.lineWidth=15;c.lineCap='round';c.beginPath();c.moveTo(-290,-14);c.bezierCurveTo(-240,-110,-120,-66,0,-72);c.bezierCurveTo(120,-66,240,-110,290,-14);c.stroke();line([[-300,8],[-282,-40]],28,'#ff5b45');line([[300,8],[282,-40]],28,'#ff5b45');half(-150,-84,24,24,'#ffd02f');disc(-150,-108,5,'#c99a1f');
    pip(6,-92,1.050,t);rect(-78,-128,156,66,'#c9935a');for(let i=0;i<7;i++)line([[-70+i*23,-126],[-70+i*23,-64]],3,'#a06f3c');[-110,-88].forEach(y=>line([[-76,y],[76,y]],3,'#a06f3c'));rect(-84,-134,168,11,'#a06f3c');c.restore();
  },
  drone(t,k,go,p,night){
    if(k<.55)for(let i=0;i<4;i++)cloud(240+i*290,200+i%2*190+k*640,3.200,'rgba(255,255,255,'+(.62*(1-k/.55))+')');
    for(let i=0;i<4;i++){const x=i%2?1280-60:60,y=i<2?26:-60;if(y>0){line([[i%2?1290:-10,-6],[x,y]],16,'#38434f');oval(x,y-8,120,9,'rgba(255,255,255,'+(.35+.15*Math.sin(t*40+i))+')');disc(x,y-6,12,'#ff5b45')}}
    [[40,70,1,1],[1240,70,-1,1],[40,690,1,-1],[1240,690,-1,-1]].forEach(q=>line([[q[0],q[1]+44*q[3]],[q[0],q[1]],[q[0]+44*q[2],q[1]]],5,'#fff'));
    line([[620,360],[660,360]],3,'rgba(255,255,255,.8)');line([[640,340],[640,380]],3,'rgba(255,255,255,.8)');
    rect(66,636,210,40,'rgba(20,26,50,.62)');c.fillStyle='#fff';c.font='700 24px Fredoka,Verdana,sans-serif';c.fillText((p.sky=='sea'?'Depth ':'Height ')+Math.round(120-84*k)+' m',80,664);
    disc(1126,656,9,Math.sin(t*5)>0?'#ff5b45':'#7a2f28');c.fillText('REC',1146,664);
    const x=1050+50*Math.sin(t*.9),y=170+20*Math.sin(t*1.700),f=20*Math.sin(t*9);poly([[x-26,y-50],[x-86,y-74-f],[x-4,y-30]],'#e3edf5');pip(x,y,.95,t);poly([[x-20,y-48],[x-66,y-96-f],[x+16,y-40]],'#fff');
  },
  train(t,k,go,p,night){
    for(let i=0;i<9;i++){const x=wrap(i*210-go*4,1890)-200;disc(x,650,58,night?'#26315f':'#5f8f4c');disc(x+60,664,44,night?'#1d274f':'#4d7d40')}
    const px=wrap(-go*9,2600)-200;rect(px,0,24,720,'rgba(60,60,70,.55)');
    const W='#b5412f',E='#8a2f22';c.fillStyle=W;c.beginPath();c.rect(0,0,1280,720);const a=56,b=44,r=1224,d=600,R=46;c.moveTo(a+R,b);c.quadraticCurveTo(a,b,a,b+R);c.lineTo(a,d-R);c.quadraticCurveTo(a,d,a+R,d);c.lineTo(r-R,d);c.quadraticCurveTo(r,d,r,d-R);c.lineTo(r,b+R);c.quadraticCurveTo(r,b,r-R,b);c.closePath();c.fill('evenodd');
    c.strokeStyle='#f3d9a0';c.lineWidth=9;c.beginPath();c.moveTo(a+R,b);c.lineTo(r-R,b);c.quadraticCurveTo(r,b,r,b+R);c.lineTo(r,d-R);c.quadraticCurveTo(r,d,r-R,d);c.lineTo(a+R,d);c.quadraticCurveTo(a,d,a,d-R);c.lineTo(a,b+R);c.quadraticCurveTo(a,b,a+R,b);c.stroke();
    [[a+4,1],[r-4,-1]].forEach(q=>{for(let i=0;i<4;i++)curve([q[0]+q[1]*i*26,b+4],[[q[0]+q[1]*(i*26+34),b+4],[q[0]+q[1]*(i*18+30),b+200,q[0]+q[1]*(i*9+20),d-110],[q[0]+q[1]*i*6,d-110],[q[0]+q[1]*i*20,b+200,q[0]+q[1]*i*26,b+4]],i%2?'#2f7f78':'#3a9a90')});
    rect(0,640,1280,80,E);rect(0,628,1280,16,'#d9a35e');const j=1.500*Math.sin(t*16);pip(220,634+j,1.350,t);at(1010,630+j,1,()=>{rect(-30,-44,60,44,'#fff');c.strokeStyle='#fff';c.lineWidth=8;c.beginPath();c.arc(36,-24,14,-1.500,1.500);c.stroke();rect(-30,-30,60,8,'#ff5b45');for(let i=0;i<2;i++)line([[-10+i*18,-56],[-6+i*18+4*Math.sin(t*3+i),-74]],4,'rgba(255,255,255,.6)')});
  }
};
