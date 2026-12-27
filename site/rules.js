// Game rules with no drawing or page code, so tests can check them.
const TOTAL=50,PER_LEVEL=10;
// Seconds to answer: first try, then second try after the clue. Running out counts as a wrong try.
const SECONDS=[30,15];
const shuffle=(a,rand)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
const levelOf=i=>Math.floor(i/PER_LEVEL);
// Players take turns. Whoever goes first swaps each level, so nobody always gets the first question.
const playerFor=i=>(i+levelOf(i))%2;
// Full points on the first try, half on the second, then the answer is shown.
const pointsFor=(level,misses)=>misses==0?LEVELS[level].points:misses==1?LEVELS[level].points/2:0;
// Places are shuffled inside each level, so difficulty still rises from question 1 to 50.
const makeOrder=rand=>LEVELS.map((l,n)=>shuffle(l.places.map((_,i)=>[n,i]),rand)).reduce((a,b)=>a.concat(b),[]);
const placeAt=q=>LEVELS[q[0]].places[q[1]];
// Level 1 has three choices from far apart. Later levels have four, and levels 4 and 5 favour the same part of the world.
const makeChoices=(q,rand)=>{
  const right=placeAt(q),level=q[0],pool=[];
  LEVELS.forEach((l,n)=>l.places.forEach((p,i)=>{if(p.land!=right.land&&Math.abs(n-level)<=1)pool.push([n,i])}));
  const same=x=>placeAt(x).region==right.region,mixed=shuffle(pool,rand);
  const near=mixed.filter(same),far=mixed.filter(x=>!same(x)),want=level==0?2:3;
  const list=level<=1?far.concat(near):level==2?mixed:near.concat(far),wrong=[];
  list.forEach(x=>{if(wrong.length<want&&!wrong.some(w=>placeAt(w).land==placeAt(x).land))wrong.push(x)});
  return shuffle([q].concat(wrong),rand);
};
