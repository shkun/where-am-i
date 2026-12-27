// Drawing helpers and small moving things (animals, trees, boats).
// Everything draws on `c`, the current canvas context, which travel.js sets before each frame.
// Kept to 2018-era JavaScript on purpose: TV browsers are often several years old.
let c;
const grad=(y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const poly=(p,f)=>{c.fillStyle=f;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};
const oval=(x,y,a,b,f,r)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,r||0,0,7);c.fill()};
const disc=(x,y,r,f)=>oval(x,y,r,r,f);
const half=(x,y,a,b,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,Math.PI,0);c.fill()};
const line=(p,w,s)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
const curve=(m,qs,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(m[0],m[1]);qs.forEach(q=>q.length==2?c.lineTo(q[0],q[1]):q.length==4?c.quadraticCurveTo(q[0],q[1],q[2],q[3]):c.bezierCurveTo(q[0],q[1],q[2],q[3],q[4],q[5]));c.closePath();c.fill()};
const at=(x,y,s,fn)=>{c.save();c.translate(x,y);c.scale(s,s);fn();c.restore()};
const arch=(x,y,w,h,f)=>curve([x-w,y],[[x-w,y-h*.6],[x-w,y-h,x,y-h],[x+w,y-h,x+w,y-h*.6],[x+w,y]],f);
const onion=(x,y,r,f,s)=>{curve([x-r*.86,y],[[x-r*1.4,y-r*.95,x-r*.35,y-r*1.45,x,y-r*1.9],[x+r*.35,y-r*1.45,x+r*1.4,y-r*.95,x+r*.86,y]],f);curve([x+r*.86,y],[[x+r*1.4,y-r*.95,x+r*.35,y-r*1.45,x,y-r*1.9],[x+r*.6,y-r*1.1,x+r*.8,y-r*.6,x+r*.4,y]],s);line([[x,y-r*1.9],[x,y-r*2.2]],3,'#c99a3c')};
const cloud=(x,y,s,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,90*s,16*s,0,0,7);c.ellipse(x-30*s,y-13*s,38*s,20*s,0,0,7);c.ellipse(x+22*s,y-18*s,46*s,26*s,0,0,7);c.fill()};
const wrap=(x,w)=>((x%w)+w)%w;
const smooth=k=>{k=Math.min(1,Math.max(0,k));return k*k*(3-2*k)};
const rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)};
const legs=(xs,h,w,f,t,sp)=>xs.forEach((x,i)=>line([[x,-h],[x+w*.6*(i%2?1:-1)*Math.sin(t*sp),0]],w,f));

// Props stand with their feet at y = 0 and are roughly 60 to 130 units tall.
const PROPS={
  tree(){rect(-6,-40,12,40,'#7a5236');disc(-20,-58,28,'#5f9a4a');disc(20,-60,28,'#6dab55');disc(0,-84,30,'#7bb862')},
  pine(){rect(-5,-20,10,20,'#6a4631');[0,1,2].forEach(i=>poly([[-38+i*9,-16-i*34],[0,-76-i*30],[38-i*9,-16-i*34]],i%2?'#3f7d5a':'#34704e'))},
  snowpine(){PROPS.pine();[0,1,2].forEach(i=>poly([[-15+i*3,-52-i*32],[0,-76-i*30],[15-i*3,-52-i*32],[0,-60-i*31]],'#fff'))},
  cypress(){oval(0,-60,15,60,'#3f7a48');oval(5,-56,8,50,'#4f8d56')},
  palm(t){curve([-7,0],[[2,-60,14,-118],[22,-116],[14,-50,8,0]],'#9a7146');for(let i=0;i<7;i++){const a=-2.9+i*.45+Math.sin(t+i)*.05;curve([18,-118],[[18+40*Math.cos(a),-128+34*Math.sin(a)-14,18+66*Math.cos(a),-108+50*Math.sin(a)+16],[18+34*Math.cos(a),-116+30*Math.sin(a),18,-118]],i%2?'#4f9a4d':'#3f8745')}},
  bamboo(){for(let i=0;i<4;i++){const h=110+i*17%40;for(let q=0;q<5;q++)rect(-30+i*18,-h+q*h/5,9,h/5-3,i%2?'#6fb04c':'#85c25c');oval(-14+i*18,-h+16,20,6,'#4f9340',.5)}},
  cactus(){line([[0,0],[0,-90]],20,'#4f8f58');line([[0,-34],[-28,-40],[-28,-68]],14,'#4f8f58');line([[0,-46],[27,-52],[27,-80]],14,'#5b9f64')},
  blossom(){line([[0,0],[2,-50],[-16,-84]],12,'#6a4636');line([[2,-46],[26,-80]],9,'#6a4636');for(let i=0;i<13;i++)disc(3+Math.cos(i*2.4)*(12+i*3),-92+Math.sin(i*2.4)*(8+i*2),16+i%3*4,['#f9b6cb','#fcd0dd','#f49ab8'][i%3])},
  tulips(){for(let i=0;i<9;i++){line([[-60+i*15,0],[-60+i*15,-26]],3,'#4f8d3d');curve([-67+i*15,-42],[[-67+i*15,-24,-60+i*15,-22],[-53+i*15,-24,-53+i*15,-42],[-60+i*15,-34]],['#e8453c','#ffcb2e','#e968a5'][i%3])}},
  bus(){rect(-80,-104,160,92,'#d5232b');rect(-80,-62,160,6,'#a5161e');for(let i=0;i<5;i++){rect(-72+i*30,-96,24,26,'#cfe8f2');rect(-72+i*30,-50,24,22,'#cfe8f2')}[-48,48].forEach(x=>{disc(x,-12,14,'#222');disc(x,-12,6,'#aaa')})},
  taxi(){curve([-60,-14],[[-60,-34],[-34,-38],[-20,-58],[22,-58],[38,-38],[60,-32],[60,-14]],'#ffc62e');poly([[-28,-38],[-17,-53],[0,-53],[0,-38]],'#cfe8f2');poly([[5,-38],[5,-53],[19,-53],[31,-38]],'#cfe8f2');rect(-9,-66,18,8,'#fff');[-34,34].forEach(x=>{disc(x,-12,12,'#222');disc(x,-12,5,'#aaa')})},
  tram(){rect(-70,-84,140,72,'#c23b32');rect(-76,-92,152,10,'#f3e6cc');for(let i=0;i<4;i++)rect(-60+i*32,-74,24,32,'#dff0f6');rect(-70,-34,140,6,'#f3c44a');[-40,40].forEach(x=>disc(x,-10,11,'#333'))},
  camel(t){const F='#c08a52';legs([-26,-14,22,34],46,8,'#a97443',t,3);oval(4,-56,46,19,F);oval(4,-76,18,18,F);line([[46,-58],[70,-54],[70,-92]],12,F);oval(80,-96,16,8,F,.15);disc(78,-99,2.500,'#222');poly([[-14,-84],[22,-84],[28,-54],[-20,-54]],'#c8372f')},
  elephant(t){at(0,-58,.95,()=>{const F='#7f8794',D='#68707d';legs.call(null,[],0,0,F,t,1);[[-34,1],[-14,-1],[20,1],[38,-1]].forEach(q=>line([[q[0],20],[q[0]+5*q[1]*Math.sin(t*3),56]],17,q[1]>0?F:D));oval(0,0,60,38,F);oval(62,-14,30,28,F);line([[84,-6],[94,20],[90+4*Math.sin(t*2),46]],13,F);oval(48,-12,18,25,D,.2);disc(70,-20,3.500,'#222');line([[78,8],[94,8]],5,'#fff6e2');line([[-58,-8],[-70,22]],4,D)})},
  giraffe(t){at(0,-82,.95,()=>{const F='#f0b94d',D='#a8642a';[[-30,1],[-16,-1],[22,1],[36,-1]].forEach(q=>line([[q[0],10],[q[0]+6*q[1]*Math.sin(t*2),82]],9,F));oval(2,0,46,24,F);const n=4*Math.sin(t*1.300);line([[36,-6],[66+n,-120]],19,F);oval(78+n,-128,24,11,F,.25);line([[62+n,-136],[60+n,-152]],4,D);disc(72+n,-133,3,'#222');[[-22,-6],[0,8],[14,-10],[28,6],[44,-34],[52,-64],[58,-92],[-8,-12]].forEach(q=>oval(q[0],q[1],6,5,D))})},
  panda(t){at(0,-76,.8,()=>{const B='#2a2a33';oval(0,40,56,52,'#fff');oval(-34,78,24,18,B);oval(34,78,24,18,B);disc(-32,-46,16,B);disc(32,-46,16,B);oval(0,-16,46,40,'#fff');oval(-17,-18,11,14,B,.4);oval(17,-18,11,14,B,-.4);disc(-15,-19,4,'#fff');disc(15,-19,4,'#fff');oval(0,-2,7,5,B);const m=5*Math.sin(t*5);line([[46,26],[20,14+m]],20,B);line([[-46,26],[-22,50]],20,B);line([[4,16+m],[64,-14+m]],7,'#5fa845')})},
  kangaroo(t){const y=-Math.abs(Math.sin(t*3.500))*30;at(0,y,1,()=>{const F='#b9784a',D='#99603a';line([[-20,-34],[-46,-8],[-70,-4]],11,D);oval(-6,-40,26,34,F,.35);oval(-10,-18,20,13,D);line([[-8,-8],[16,-4]],9,D);line([[10,-54],[26,-42]],7,D);line([[6,-66],[18,-92]],15,F);oval(25,-98,17,10,F,.15);line([[14,-104],[8,-126]],7,F);line([[20,-104],[20,-126]],7,D);disc(26,-101,2.500,'#222')})},
  llama(t){const F='#fbf1df';legs([-26,-14,16,28],38,9,'#e3d3b8',t,2.500);oval(0,-54,42,24,F);line([[32,-58],[42,-104]],18,F);oval(51,-110,18,10,F,.1);line([[38,-116],[36,-132]],6,F);line([[45,-116],[46,-132]],6,F);disc(50,-113,2.500,'#222');poly([[-20,-78],[16,-78],[20,-50],[-24,-50]],'#d8433b');rect(-22,-66,40,6,'#ffc83d')},
  penguin(t){at(0,0,1,()=>{c.rotate(.09*Math.sin(t*4));oval(0,-36,24,36,'#2b3444');oval(4,-32,16,28,'#fff');disc(2,-72,17,'#2b3444');oval(8,-68,9,8,'#ffd15a');disc(7,-75,3,'#fff');poly([[16,-74],[32,-70],[16,-67]],'#ff9a2e');oval(-22,-38,6,22,'#2b3444',.3);oval(-6,-2,10,4,'#ff9a2e');oval(12,-2,10,4,'#ff9a2e')})},
  sheep(t){legs([-18,-8,10,20],20,6,'#4a4148',t,2);[[-20,-34],[0,-40],[20,-34],[-10,-26],[12,-26]].forEach(q=>disc(q[0],q[1],18,'#fff'));oval(36,-40,13,10,'#4a4148',.3);disc(39,-43,2,'#fff')},
  cow(t){legs([-34,-20,20,32],32,9,'#e9e2d8',t,1.500);oval(0,-48,48,24,'#fff');oval(-16,-54,17,11,'#5b3f33');oval(20,-42,13,9,'#5b3f33');oval(56,-62,19,13,'#fff',.2);oval(66,-58,9,8,'#f2b5a5');disc(54,-67,2.500,'#222');line([[46,-73],[42,-82]],4,'#c9b48c');line([[-46,-54],[-58,-30]],4,'#e9e2d8')},
  reindeer(t){const F='#8d6a4f';legs([-28,-16,18,28],46,7,'#6f5140',t,3);oval(0,-58,40,18,F);line([[32,-60],[48,-90]],14,'#d9c7b2');oval(59,-94,17,9,F,.2);disc(74,-91,4.500,'#d8433b');disc(56,-97,2.500,'#222');[[44,-100,-1],[52,-102,1]].forEach(q=>{line([[q[0],q[1]],[q[0]+12*q[2],q[1]-26],[q[0]+4*q[2],q[1]-44]],4,'#e6d3b3');line([[q[0]+12*q[2],q[1]-26],[q[0]+26*q[2],q[1]-36]],4,'#e6d3b3')})},
  bison(t){legs([-34,-22,18,30],30,10,'#4a3226',t,2);oval(-8,-44,44,24,'#7a5439');oval(24,-54,32,32,'#5b3c2a');oval(52,-42,20,21,'#4a3226');line([[44,-60],[40,-74]],6,'#efe2c6');disc(58,-46,2.500,'#fff');line([[-50,-50],[-60,-26]],4,'#4a3226')},
  lemur(t){at(0,0,1,()=>{for(let i=0;i<9;i++)disc(-26-i*3+6*Math.sin(t+i*.4),-14-i*11,8,i%2?'#fff':'#2a2a33');oval(0,-30,20,28,'#9aa0a8');disc(8,-66,17,'#c9cdd3');disc(-4,-80,7,'#fff');disc(20,-80,7,'#fff');disc(3,-67,6,'#2a2a33');disc(16,-67,6,'#2a2a33');disc(3,-67,3,'#ffb22e');disc(16,-67,3,'#ffb22e');disc(11,-57,3,'#2a2a33')})},
  tortoise(t){[-28,24].forEach((x,i)=>line([[x,-14],[x+4*Math.sin(t*1.500+i),0]],15,'#6d6b4c'));half(0,-14,50,46,'#5b5738');[[-22,-28],[4,-42],[24,-26]].forEach(q=>oval(q[0],q[1],11,9,'#79744c'));line([[42,-20],[60,-44]],13,'#7e7a58');oval(67,-49,13,9,'#7e7a58');disc(70,-52,2.500,'#222')},
  flamingo(t){line([[-4,-44],[-4,0]],4,'#e0758e');line([[4,-44],[14,-26],[4,-22]],4,'#e0758e');oval(0,-54,25,15,'#f78fa7',-.15);const n=3*Math.sin(t*1.500);c.strokeStyle='#f78fa7';c.lineWidth=7;c.beginPath();c.moveTo(20,-58);c.bezierCurveTo(48,-70,14,-92,34+n,-106);c.stroke();disc(38+n,-107,8,'#f78fa7');poly([[43+n,-111],[56+n,-101],[45+n,-101]],'#2a2a33')},
  person(t,i){const F=['#e4572e','#2f7fc4','#7a4fb0','#2e8b57'][i%4],s=['#f0c7a0','#a86f47','#d9a070','#6f4630'][i%4];legs([-6,6],30,7,'#3c4660',t,4);oval(0,-44,14,22,F);line([[-10,-52],[-16+4*Math.sin(t*4),-30]],6,F);line([[10,-52],[16-4*Math.sin(t*4),-30]],6,F);disc(0,-74,11,s);half(0,-76,12,11,['#3a2a20','#e8bd4a','#222','#8a4b2a'][i%4])},
  boat(t){const y=3*Math.sin(t*1.700);at(0,y,1,()=>{poly([[-64,-20],[64,-20],[50,6],[-52,6]],'#fff');rect(-60,-12,120,5,'#d8433b');rect(-30,-44,56,24,'#2f7fc4');for(let i=0;i<3;i++)rect(-24+i*17,-38,11,11,'#dff0f6')})},
  sail(t){at(0,3*Math.sin(t*1.500),1,()=>{poly([[-44,-12],[46,-12],[34,6],[-34,6]],'#a45f38');rect(-2,-110,4,98,'#6a4636');poly([[4,-108],[46,-20],[4,-20]],'#fff');poly([[-6,-94],[-34,-20],[-6,-20]],'#ffcb6b')})},
  gondola(t){at(0,3*Math.sin(t*1.500),1,()=>{curve([-76,-30],[[-60,8,0,6],[60,8,78,-34],[62,-10,40,-12],[-46,-12],[-62,-12,-76,-30]],'#23262e');line([[-46,-14],[-46,-44]],7,'#23262e');oval(-46,-58,11,18,'#fff');for(let i=0;i<3;i++)rect(-57,-68+i*10,22,4,'#d8433b');disc(-46,-84,9,'#e8b98f');oval(-46,-91,16,4,'#f3d27a');line([[-34,-70],[-10,12]],4,'#8a5a33');rect(0,-24,30,10,'#c8372f')})},
  junk(t){at(0,3*Math.sin(t*1.400),1,()=>{curve([-62,-22],[[-40,8,0,6],[44,6,64,-28],[46,-14],[-44,-14]],'#7a4a2c');[[-24,64],[18,88]].forEach(q=>{curve([q[0]-22,-18],[[q[0]-30,-q[1]*.6,q[0]-12,-q[1]-18],[q[0]+18,-q[1]],[q[0]+26,-q[1]*.5,q[0]+18,-18]],'#c9552e');for(let i=1;i<5;i++)line([[q[0]-24,-18-i*q[1]*.18],[q[0]+20,-18-i*q[1]*.18]],2,'#8f351a')})})},
  balloon(t,i){at(0,-190+14*Math.sin(t*.8+i*2)-(i%3)*46,1,()=>{const A=['#e8453c','#ffb62e','#2f7fc4','#7a4fb0'][i%4];curve([-12,52],[[-54,6,-46,-44,0,-46],[46,-44,54,6,12,52]],A);curve([-5,52],[[-20,6,-18,-44,0,-46],[18,-44,20,6,5,52]],'#fff4d8');line([[-10,52],[-8,68]],2,'#6a4636');line([[10,52],[8,68]],2,'#6a4636');rect(-10,68,20,14,'#8a5a33')})},
  cable(t){at(0,-210,1,()=>{line([[-420,-34],[420,-74]],3,'#4a5561');line([[0,-54],[0,-26]],5,'#4a5561');rect(-34,-28,68,40,'#ffcb2e');for(let i=0;i<3;i++)rect(-28+i*20,-22,15,17,'#dff0f6')})},
  toucan(t,i){at(0,-130-i%2*40,1,()=>{const f=20*Math.sin(t*7+i);poly([[-14,0],[-34,-f],[8,2]],'#1f2430');oval(0,2,24,12,'#1f2430',.1);disc(22,-4,11,'#1f2430');disc(24,0,8,'#fff');curve([30,-10],[[54,-14,62,6],[48,2,30,2]],'#ff9a2e');disc(24,-6,2.500,'#2f7fc4')})},
  gull(t,i){at(0,-170-i%3*46,1,()=>{const f=12*Math.sin(t*6+i);line([[-22,-f],[0,0],[22,-f]],5,'#fff')})},
  fish(t,i){const A=['#ff8a2b','#ffd23f','#5ec5e8','#e968a5'][i%4];at(0,-60-(i*53%190)+8*Math.sin(t*2+i),1,()=>{poly([[-24,0],[-44,-15+4*Math.sin(t*8)],[-44,15]],A);oval(0,0,30,17,A);rect(-5,-15,7,30,'#fff');disc(15,-4,4,'#222')})},
  turtle(t){at(0,-150+10*Math.sin(t),1,()=>{const f=12*Math.sin(t*2);line([[18,8],[34,30+f]],12,'#7fae6a');line([[-20,8],[-34,24-f]],10,'#7fae6a');oval(0,0,40,24,'#4f8052');oval(0,-3,26,14,'#6d9e63');oval(48,-4,14,10,'#7fae6a');disc(52,-7,2.500,'#222')})}
};
