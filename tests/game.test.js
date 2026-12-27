// Run with: node --test tests/
const test=require('node:test'),assert=require('node:assert'),fs=require('fs'),vm=require('vm'),path=require('path');
const dir=path.join(__dirname,'../site'),read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const FILES=['art.js','landmarks.js','places.js','rules.js','travel.js'];
const G=vm.runInNewContext(FILES.map(read).join('\n')+'\n;({PROPS,LM,LEVELS,TOTAL,PER_LEVEL,makeOrder,makeChoices,placeAt,playerFor,pointsFor,levelOf,MODES,SKY,GROUND,BACK,VIEW,drawScene})',{Math});
const seeded=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
const all=[].concat(...G.LEVELS.map(l=>[...l.places]));
test('there are 50 different places, ten per level',()=>{assert.equal(all.length,50);assert.equal(new Set(all.map(p=>p.id)).size,50);G.LEVELS.forEach(l=>assert.equal(l.places.length,10))});
test('every place has a drawing, surroundings and words',()=>all.forEach(p=>{assert.equal(typeof G.LM[p.id],'function',p.id);assert.ok(G.SKY[p.sky]&&G.GROUND[p.ground]&&G.BACK[p.back],p.id);p.props.forEach(x=>assert.ok(G.PROPS[x],p.id+' '+x));['place','land','region','see','clue','fact'].forEach(k=>assert.ok(p[k],p.id+' '+k))}));
test('a clue never gives away the name',()=>all.forEach(p=>[p.place,p.land].forEach(n=>assert.ok(!p.clue.toLowerCase().includes(n.toLowerCase()),p.id))));
test('points rise with every level',()=>{for(let i=1;i<5;i++)assert.ok(G.LEVELS[i].points>G.LEVELS[i-1].points);assert.deepEqual([0,1,2].map(m=>G.pointsFor(4,m)),[50,25,0])});
test('each player gets 25 questions, five per level',()=>{for(let l=0;l<5;l++){let n=0;for(let i=l*10;i<l*10+10;i++)n+=G.playerFor(i);assert.equal(n,5)}});
test('order keeps the levels rising and uses every place once',()=>{for(let s=1;s<40;s++){const o=G.makeOrder(seeded(s));assert.equal(new Set(o.map(String)).size,50);o.forEach((q,i)=>assert.equal(q[0],G.levelOf(i)))}});
test('choices hold the answer once and never two from one country',()=>{for(let s=1;s<40;s++)G.makeOrder(seeded(s)).forEach(q=>{const c=G.makeChoices(q,seeded(s*7+q[1]));assert.equal(c.length,q[0]?4:3);assert.equal(c.filter(x=>x[0]==q[0]&&x[1]==q[1]).length,1);assert.equal(new Set(c.map(x=>G.placeAt(x).land)).size,c.length)})});
test('all 50 places draw in all four ways to travel',()=>{const grad={addColorStop(){}},ctx=new Proxy({},{get:(o,k)=>k in o?o[k]:k=='createLinearGradient'?()=>grad:(...a)=>a.forEach(v=>{if(typeof v=='number')assert.ok(isFinite(v),String(k))}),set:(o,k,v)=>{o[k]=v;return true}});all.forEach(p=>Object.keys(G.MODES).forEach(m=>[0,8,20,60].forEach(t=>G.drawScene(ctx,p,m,t))))});
test('no syntax that older TV browsers reject',()=>fs.readdirSync(dir).filter(f=>f.endsWith('.js')).forEach(f=>{const s=read(f);assert.ok(!/\?\.[a-zA-Z_[(]|\?\?|catch\s*\{|\.\.\.\w+\s*[},]|\.(flatMap|replaceAll|replaceChildren)\(|\w\.at\(/.test(s),f)}));
test('no page styles that older TV browsers ignore',()=>{const s=read('style.css').replace(/\/\*[^]*?\*\//g,'');assert.ok(!/grid|[^-]gap:|aspect-ratio:\s*\d+\s*\/\s*\d+\s*;|inset:|clamp\(|[^-]min\(|:is\(|:focus-visible/.test(s))});
