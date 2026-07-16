const API = 'https://akabab.github.io/superhero-api/api/all.json';
const FALLBACK = [
  [70,'Batman','DC Comics'],[644,'Superman','DC Comics'],[149,'Captain America','Marvel Comics'],[346,'Iron Man','Marvel Comics'],
  [720,'Wonder Woman','DC Comics'],[332,'Hulk','Marvel Comics'],[620,'Spider-Man','Marvel Comics'],[309,'Harley Quinn','DC Comics']
].map(([id,name,publisher])=>({name,character:name,publisher,image:`https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/sm/${id}-${name.toLowerCase().replace(/[^a-z0-9]+/g,'-')}.jpg`}));
const CURATED = [
  ['Invincible','Invincible',78,92,70,'Invincible (character)'],['Atom Eve','Invincible',82,76,94,'Atom Eve'],['Robot','Invincible',64,58,100,'Robot (Invincible)'],['Rex Splode','Invincible',70,72,66,'Rex Splode'],
  ['Allen the Alien','Invincible',94,78,74,'Allen the Alien'],['The Immortal','Invincible',91,81,79,'The Immortal (character)'],['Monster Girl','Invincible',86,62,70,'Monster Girl'],['Dupli-Kate','Invincible',62,74,82,'Dupli-Kate'],
  ['Starlight','The Boys',76,68,78,'Starlight (The Boys)'],['Billy Butcher','The Boys',72,61,88,'Billy Butcher'],['Queen Maeve','The Boys',88,72,76,'Queen Maeve (The Boys)'],['Kimiko','The Boys',78,84,65,'Kimiko Miyashiro'],
  ["Mother's Milk",'The Boys',68,58,90,"Mother's Milk (The Boys)"],['Frenchie','The Boys',54,64,94,'Frenchie (The Boys)'],['Hughie Campbell','The Boys',48,56,86,'Hughie Campbell'],['Grace Mallory','The Boys',45,48,96,'Grace Mallory']
].map(([name,universe,power,speed,skill,wikiTitle])=>({name,character:name,universe,gameSeries:universe,image:'',wikiTitle,stats:{power,speed,skill},head:name}));
const KNOWN_WIKI_IMAGES={
  'Invincible':'https://upload.wikimedia.org/wikipedia/en/f/fc/Invincible_52.jpg',
  'Atom Eve':'https://upload.wikimedia.org/wikipedia/en/d/dc/Atom_Eve_Fan_art.png',
  'Robot':'https://upload.wikimedia.org/wikipedia/en/0/07/Invincible_Issue_75.jpeg',
  'Rex Splode':'https://upload.wikimedia.org/wikipedia/en/0/07/Invincible_Issue_75.jpeg',
  'The Immortal':'https://upload.wikimedia.org/wikipedia/en/0/07/Invincible_Issue_75.jpeg',
  'Monster Girl':'https://upload.wikimedia.org/wikipedia/en/0/07/Invincible_Issue_75.jpeg',
  'Dupli-Kate':'https://upload.wikimedia.org/wikipedia/en/0/07/Invincible_Issue_75.jpeg',
  'Starlight':'https://upload.wikimedia.org/wikipedia/en/thumb/e/ed/Annie_January_Erin_Moriarty.webp/330px-Annie_January_Erin_Moriarty.webp.png',
  'Billy Butcher':'https://upload.wikimedia.org/wikipedia/en/b/b7/Billy_Butcher.jpg'
};
const UNIVERSE_COLORS={'Marvel Comics':'#ff4b62','DC Comics':'#36b8ff','Invincible':'#ffd635','The Boys':'#67d6ff'};

const CAMPAIGNS={
  marvel:[
    ["HELL'S KITCHEN LOCKDOWN",'KINGPIN','MARVEL · NEW YORK','♟️',44,'Kingpin has sealed off Hell’s Kitchen. Break his grip before the city falls.'],
    ['OSCORP UNDER SIEGE','GREEN GOBLIN','MARVEL · MANHATTAN','🎃',53,'Goblin tech rains over Manhattan as Oscorp becomes a fortress.'],
    ['AGE OF ULTRON','ULTRON','MARVEL · GLOBAL','🤖',62,'Ultron has activated a worldwide machine uprising.'],
    ['FALL OF ASGARD','LOKI','MARVEL · ASGARD','🪄',71,'A stolen throne and a shattered Bifrost trap your squad in Asgard.'],
    ['INFINITY WAR','THANOS','MARVEL · TITAN','🟣',80,'The Mad Titan closes in on the last Infinity Stone.'],
    ['THE COMING OF GALACTUS','GALACTUS','MARVEL · EARTH ORBIT','🌌',87,'The world eater has marked Earth as his next meal.'],
    ['SECRET WARS','DOOM SUPREME','MARVEL · BATTLEWORLD','⚙️',94,'Doom rules a patchwork planet made from the ruins of reality.']
  ],
  dc:[
    ['GOTHAM BREAKOUT','BANE','DC · GOTHAM','💪',44,'Bane has emptied Blackgate and cut Gotham off from the world.'],
    ['THE LAST LAUGH','THE JOKER','DC · GOTHAM','🃏',53,'Joker toxin spreads through the city as the clock counts down.'],
    ['FLASHPOINT','REVERSE-FLASH','DC · CENTRAL CITY','⚡',62,'A broken timeline is rewriting every hero your squad knows.'],
    ['COLLECTED EARTH','BRAINIAC','DC · METROPOLIS','🧠',71,'Metropolis is next in Brainiac’s collection of bottled cities.'],
    ['DEATH OF SUPERMAN','DOOMSDAY','DC · METROPOLIS','☄️',80,'Doomsday leaves a path of destruction straight toward Metropolis.'],
    ['APOKOLIPS NOW','DARKSEID','DC · APOKOLIPS','🔻',87,'The boom tubes are open and the Anti-Life Equation is within reach.'],
    ['CRISIS ON INFINITE EARTHS','ANTI-MONITOR','DC · ANTIMATTER','💀',94,'Infinite worlds vanish as the antimatter wave reaches your Earth.']
  ],
  invincible:[
    ['CITY UNDERGROUND','DOC SEISMIC','INVINCIBLE · CHICAGO','🌋',44,'Doc Seismic tears open the streets with an underground army.'],
    ['DOUBLE TROUBLE','MAULER TWINS','INVINCIBLE · GDA LABS','👥',53,'The Maulers raid a GDA lab for technology that can clone an army.'],
    ['FLAXAN INVASION','FLAXAN GENERAL','INVINCIBLE · EARTH','🛸',62,'A portal army returns with decades of revenge packed into one day.'],
    ['PORTALS OF ANGER','ANGSTROM LEVY','INVINCIBLE · MULTIVERSE','🌀',71,'Angstrom scatters the team across hostile alternate dimensions.'],
    ['VILTRUMITE ARRIVAL','CONQUEST','INVINCIBLE · CHICAGO','👊',80,'Conquest arrives to test whether Earth deserves to survive.'],
    ["A FATHER'S LEGACY",'OMNI-MAN','INVINCIBLE · THE MOON','🥊',87,'The battle becomes personal when Nolan returns with an ultimatum.'],
    ['THE VILTRUMITE WAR','THRAGG','INVINCIBLE · VILTRUM','🩸',94,'Grand Regent Thragg commits the empire to one final war.']
  ],
  'the-boys':[
    ['VOUGHT TOWER BREACH','VUGHT SECURITY','THE BOYS · NEW YORK','🛡️',40,'Vought locks down its tower while evidence of Compound V disappears.'],
    ['DEEP WATER','THE DEEP','THE BOYS · ATLANTIC','🐙',48,'A staged rescue at sea hides a very real Vought operation.'],
    ['RUNNING INTERFERENCE','A-TRAIN','THE BOYS · MIDTOWN','💨',57,'A-Train races to destroy the evidence before your team can expose it.'],
    ['LIBERTY REBORN','STORMFRONT','THE BOYS · PORTLAND','⚡',66,'Stormfront turns a rally into a super-powered takeover.'],
    ['SILENT NIGHT','BLACK NOIR','THE BOYS · VOUGHT LABS','🥷',75,'Black Noir stalks the team through a darkened research complex.'],
    ['PAYBACK','SOLDIER BOY','THE BOYS · MANHATTAN','☢️',84,'Soldier Boy’s blast threatens to erase half of Manhattan.'],
    ['HOMELAND SECURITY','HOMELANDER','THE BOYS · VOUGHT TOWER','🦅',92,'Homelander takes the nation live and dares anyone to stop him.']
  ],
  all:[
    ["HELL'S KITCHEN LOCKDOWN",'KINGPIN','MARVEL · NEW YORK','♟️',44,'The crossover begins with Kingpin turning Manhattan into a fortress.'],
    ['THE LAST LAUGH','THE JOKER','DC · GOTHAM','🃏',53,'A boom tube drops the squad into Gotham during Joker’s final act.'],
    ['FLAXAN INVASION','FLAXAN GENERAL','INVINCIBLE · EARTH','🛸',62,'The portal shifts again—this time into the middle of a Flaxan invasion.'],
    ['LIBERTY REBORN','STORMFRONT','THE BOYS · PORTLAND','⚡',71,'Vought weaponizes the dimensional crisis for a live propaganda event.'],
    ['INFINITY WAR','THANOS','MARVEL · TITAN','🟣',80,'The trail leads to Titan and the hand that fractured every universe.'],
    ['APOKOLIPS NOW','DARKSEID','DC · APOKOLIPS','🔻',87,'Darkseid seizes the collapsing pathways between worlds.'],
    ['COLLISION OF EARTHS','THRAGG SUPREME','MULTIVERSE · THE NEXUS','💀',94,'Four realities collide as Thragg claims the power at their center.']
  ]
};
function campaign(){return CAMPAIGNS[state.universe]||CAMPAIGNS.all}
const $=s=>document.querySelector(s);
const state={pool:[],allPool:[],universe:'all',squad:[],candidate:null,continues:3,stage:0,hp:100,score:0,sound:true,difficulty:'story'};
const els={setup:$('#setupView'),battle:$('#battleView'),result:$('#resultView'),img:$('#candidateImg'),info:$('#candidateInfo'),loading:$('#loadingCard'),name:$('#candidateName'),series:$('#candidateSeries'),stats:$('#candidateStats'),reroll:$('#rerollBtn'),recruit:$('#recruitBtn'),launch:$('#launchBtn'),squad:$('#squad'),count:$('#squadCount'),continues:$('#continues'),hint:$('#draftHint')};

function seedStats(item){
  if(item.stats)return item.stats;
  if(item.powerstats)return {power:Number(item.powerstats.strength)||50,speed:Number(item.powerstats.speed)||50,skill:Number(item.powerstats.intelligence)||50};
  const seed=[...(item.head||item.name)].reduce((a,c)=>a+c.charCodeAt(0),0);
  const stat=n=>55+((seed*(n*7+3))%41);
  return {power:stat(1),speed:stat(2),skill:stat(3)};
}
function normalized(a){const publisher=a.biography?.publisher||a.publisher||a.universe||'Independent';return {name:a.name||a.character,character:a.character||a.name,gameSeries:publisher,universe:a.universe||publisher,image:a.images?.md||a.images?.sm||a.image||'',head:String(a.id||a.name),stats:seedStats(a)}}
function uniqueCharacters(items){const seen=new Set();return items.filter(a=>{const key=(a.character||a.name).toLowerCase();if(seen.has(key))return false;seen.add(key);return true})}
function universeKey(character){return character.universe==='Marvel Comics'?'marvel':character.universe==='DC Comics'?'dc':character.universe==='Invincible'?'invincible':character.universe==='The Boys'?'the-boys':'other'}
async function loadCuratedImages(){
  CURATED.forEach(character=>character.image=KNOWN_WIKI_IMAGES[character.character]||'');
  try{
    const titles=CURATED.map(character=>character.wikiTitle).join('|');
    const url=`https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&pithumbsize=700&titles=${encodeURIComponent(titles)}`;
    const response=await fetch(url);if(!response.ok)throw Error();const data=await response.json();
    const images=new Map(Object.values(data.query?.pages||{}).filter(page=>page.thumbnail?.source).map(page=>[page.title,page.thumbnail.source]));
    CURATED.forEach(character=>character.image=images.get(character.wikiTitle)||character.image);
  }catch{}
}
function selectUniverse(key){if(!state.allPool.length){toast('ROSTER STILL LOADING');return}state.universe=key;state.pool=key==='all'?state.allPool:state.allPool.filter(x=>universeKey(x)===key);state.squad=[];state.continues=3;els.continues.textContent='03';document.querySelectorAll('.universe-option').forEach(b=>b.classList.toggle('active',b.dataset.universe===key));renderSquad();drawCandidate();toast(`${key==='all'?'ALL UNIVERSES':key.replace('-',' ').toUpperCase()} SELECTED`)}
async function loadPool(){
  await loadCuratedImages();
  try{const ctl=new AbortController();setTimeout(()=>ctl.abort(),6500);const r=await fetch(API,{signal:ctl.signal});if(!r.ok)throw Error();const data=await r.json();const comics=data.filter(x=>['Marvel Comics','DC Comics'].includes(x.biography?.publisher)&&x.biography?.alignment!=='bad');state.allPool=[...uniqueCharacters(comics).map(normalized),...CURATED.map(normalized)]}
  catch{state.allPool=[...FALLBACK.map(normalized),...CURATED.map(normalized)];toast('OFFLINE ROSTER LOADED')}
  state.pool=state.allPool;
  drawCandidate();renderSquad();
}
function initials(name){return name.split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase()}
function visualMarkup(f,className='mini-placeholder'){const color=UNIVERSE_COLORS[f.universe]||'#ff3d8d';return f.image?`<img class="${className==='fighter'?'fighter':''}" src="${f.image}" alt="${f.character}">`:`<div class="${className}" style="--universe-color:${color}" aria-label="${f.character}">${initials(f.character)}</div>`}
function drawCandidate(){
  const unavailable=new Set(state.squad.map(x=>x.character));const choices=state.pool.filter(x=>!unavailable.has(x.character));
  state.candidate=choices[Math.floor(Math.random()*choices.length)];
  const placeholder=$('#candidatePlaceholder');const color=UNIVERSE_COLORS[state.candidate.universe]||'#ff3d8d';els.loading.hidden=true;els.info.hidden=false;els.img.hidden=!state.candidate.image;placeholder.hidden=Boolean(state.candidate.image);placeholder.style.setProperty('--universe-color',color);$('#placeholderInitials').textContent=initials(state.candidate.character);$('#placeholderUniverse').textContent=state.candidate.universe.toUpperCase();if(state.candidate.image){els.img.src=state.candidate.image;els.img.alt=state.candidate.name}
  els.name.textContent=state.candidate.character;els.series.textContent=state.candidate.gameSeries;
  els.stats.innerHTML=Object.entries(state.candidate.stats).map(([k,v])=>`<div class="stat"><b>${v}</b><small>${k.toUpperCase()}</small></div>`).join('');
  els.reroll.disabled=state.continues<=0;els.recruit.disabled=false;els.hint.textContent='Recruit this icon or spend a redraw to change fate.';
}
function renderSquad(){
  els.squad.innerHTML=Array.from({length:5},(_,i)=>state.squad[i]?`<div class="slot">${visualMarkup(state.squad[i])}<span>${state.squad[i].character}</span><button data-remove="${i}" aria-label="Remove ${state.squad[i].character}">Remove</button></div>`:`<div class="slot empty">${i+1}</div>`).join('');
  els.count.textContent=`${state.squad.length} / 5`;els.launch.disabled=state.squad.length!==5;els.launch.innerHTML=state.squad.length===5?'BEGIN THE CRISIS <span>→</span>':`TEAM INCOMPLETE · ${state.squad.length}/5`;
  const rating=teamRating();const publishers=new Set(state.squad.map(f=>f.gameSeries)).size;$('#teamRating').textContent=state.squad.length?rating:'—';$('#synergyRating').textContent=state.squad.length?`+${Math.max(0,publishers-1)*5}`:'—';
  $('#teamAdvice').textContent=!state.squad.length?'Add your first character to start building the team.':state.squad.length<5?`${5-state.squad.length} open slot${state.squad.length===4?'':'s'}. Mixing universes earns a crossover bonus.`:rating>=72?'Elite lineup. This team is built for a final crisis.':rating>=58?'Solid lineup. Smart redraws could still improve it.':'Underdog lineup. Story mode is recommended.';
}
function teamRating(){if(!state.squad.length)return 0;return Math.round(state.squad.reduce((n,f)=>n+(f.stats.power+f.stats.speed+f.stats.skill)/3,0)/state.squad.length)}
function removeRecruit(index){if(index<0||index>=state.squad.length)return;const [removed]=state.squad.splice(index,1);renderSquad();els.loading.hidden=true;els.img.hidden=false;els.info.hidden=false;els.recruit.disabled=false;drawCandidate();toast(`${removed.character.toUpperCase()} RELEASED`)}
function recruit(){if(!state.candidate||state.squad.length>=5)return;state.squad.push(state.candidate);beep(420,.04);renderSquad();if(state.squad.length<5)drawCandidate();else{els.img.hidden=true;$('#candidatePlaceholder').hidden=true;els.info.hidden=true;els.loading.hidden=false;els.loading.innerHTML='<strong>TEAM ASSEMBLED</strong><small>THE MULTIVERSE AWAITS</small>';els.reroll.disabled=els.recruit.disabled=true;els.hint.textContent='Five icons locked. Begin the crisis when ready.'}}
function reroll(){if(state.continues<=0)return;state.continues--;els.continues.textContent=String(state.continues).padStart(2,'0');beep(180,.05);drawCandidate()}
function launch(){state.stage=0;state.hp=100;state.score=0;els.setup.hidden=true;els.battle.hidden=false;window.scrollTo({top:0,behavior:'smooth'});renderBattle()}
function renderBattle(){
  const villains=campaign(),b=villains[state.stage];$('#stageLabel').textContent=`ISSUE ${String(state.stage+1).padStart(2,'0')} / 07`;$('#bossName').textContent=b[0];$('#villainName').textContent=b[1];$('#bossGenre').textContent=b[2];$('#bossIcon').textContent=b[3];$('#bossPower').textContent=`THREAT ${b[4]}`;$('#teamHp').textContent=state.hp;
  $('#fighters').innerHTML=state.squad.map(f=>`<div class="battle-hero">${visualMarkup(f,'fighter')}<span>${f.character}</span></div>`).join('');$('#battleLog').innerHTML=`<span>EVENT</span><p id="eventDescription">${b[5]}</p>`;$('#fightBtn').disabled=false;$('#fightBtn').innerHTML='ENTER THE EVENT <span>→</span>';
  $('#issueTrack').innerHTML=villains.map((_,i)=>`<i class="issue-pip ${i<state.stage?'done':i===state.stage?'current':''}"></i>`).join('');
}
function fight(){
  const villains=campaign(),b=villains[state.stage],avg=state.squad.reduce((n,f)=>n+(f.stats.power+f.stats.speed+f.stats.skill)/3,0)/5;
  const crossover=Math.max(0,new Set(state.squad.map(f=>f.gameSeries)).size-1)*5;const modifier=state.difficulty==='story'?10:state.difficulty==='legendary'?-10:0;const roll=Math.random()*24-12;const teamPower=avg+crossover+modifier+roll-(100-state.hp)*.05;const win=teamPower>=b[4];
  $('#fightBtn').disabled=true;beep(win?620:110,.12);document.body.classList.add(win?'win-flash':'lose-flash');setTimeout(()=>document.body.classList.remove('win-flash','lose-flash'),400);
  if(win){const damage=Math.max(4,Math.round(b[4]-teamPower+16));state.hp=Math.max(1,state.hp-damage);state.score+=Math.round(b[4]*100+state.hp*12);$('#battleLog').innerHTML=`<span>DEFEATED</span><p>${state.squad[Math.floor(Math.random()*5)].character} takes down ${b[1]}. Squad loses ${damage} HP.</p>`;state.stage++;setTimeout(()=>state.stage>=villains.length?finish(true):renderBattle(),1450)}
  else{const rawDamage=Math.max(12,Math.round(b[4]-teamPower+20));const cap=state.difficulty==='story'?24:state.difficulty==='heroic'?36:50;const damage=Math.min(cap,rawDamage);state.hp-=damage;$('#battleLog').innerHTML=`<span>HIT!</span><p>${b[1]} overwhelms your squad for ${damage} damage.</p>`;setTimeout(()=>state.hp<=0?finish(false):renderBattle(),1450)}
}
function finish(won){els.battle.hidden=true;els.result.hidden=false;$('#resultTitle').textContent=won?'EARTH SAVED':'CRISIS LOST';$('#resultEyebrow').textContent=won?'ALL SEVEN ISSUES CLEARED':`DEFEATED IN ISSUE ${state.stage+1}`;$('#resultCopy').textContent=won?'Your impossible crossover team held the multiverse together. For now.':'This Earth falls—but a different team could change everything.';const final=state.score+state.stage*5000;$('#finalScore').textContent=String(final).padStart(6,'0');const old=Number(localStorage.getItem('continueHigh')||0);if(final>old)localStorage.setItem('continueHigh',final);$('#resultRecord').textContent=final>old?'NEW HIGH SCORE!':'';$('#highScore').textContent=String(Math.max(final,old)).padStart(6,'0');$('#resultSquad').innerHTML=state.squad.map(f=>visualMarkup(f)).join('')}
function reset(){Object.assign(state,{squad:[],candidate:null,continues:3,stage:0,hp:100,score:0,difficulty:'story'});els.continues.textContent='03';els.result.hidden=true;els.battle.hidden=true;els.setup.hidden=false;els.loading.innerHTML='<span class="pixel-loader"></span><strong>OPENING THE MULTIVERSE...</strong><small>CONTACTING SUPERHERO API</small>';document.querySelectorAll('.difficulty-option').forEach(b=>b.classList.toggle('active',b.dataset.difficulty==='story'));drawCandidate();renderSquad();window.scrollTo({top:0,behavior:'smooth'})}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
let audio;function beep(freq,duration){if(!state.sound)return;try{audio??=new AudioContext();const o=audio.createOscillator(),g=audio.createGain();o.type='square';o.frequency.value=freq;g.gain.setValueAtTime(.035,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+duration)}catch{}}
function openCrisis(){
  $('#hubView').hidden=true;$('#restartCrisis').hidden=false;els.setup.hidden=false;els.battle.hidden=true;els.result.hidden=true;document.body.classList.add('game-active');window.scrollTo({top:0,behavior:'smooth'});
}
function openHub(){
  $('#hubView').hidden=false;$('#restartCrisis').hidden=true;els.setup.hidden=true;els.battle.hidden=true;els.result.hidden=true;document.body.classList.remove('game-active');window.scrollTo({top:0,behavior:'smooth'});
}

els.recruit.addEventListener('click',recruit);els.reroll.addEventListener('click',reroll);els.launch.addEventListener('click',launch);els.squad.addEventListener('click',e=>{const button=e.target.closest('[data-remove]');if(button)removeRecruit(Number(button.dataset.remove))});document.querySelectorAll('.difficulty-option').forEach(button=>button.addEventListener('click',()=>{state.difficulty=button.dataset.difficulty;document.querySelectorAll('.difficulty-option').forEach(b=>b.classList.toggle('active',b===button));beep(320,.04)}));$('#fightBtn').addEventListener('click',fight);$('#againBtn').addEventListener('click',reset);$('#restartCrisis').addEventListener('click',()=>{openCrisis();reset()});$('#playCrisis').addEventListener('click',openCrisis);$('#backToHub').addEventListener('click',openHub);$('#homeBtn').addEventListener('click',openHub);$('#helpBtn').addEventListener('click',()=>$('#helpDialog').showModal());$('#closeHelp').addEventListener('click',()=>$('#helpDialog').close());$('#soundBtn').addEventListener('click',e=>{state.sound=!state.sound;e.currentTarget.textContent=`SOUND ${state.sound?'ON':'OFF'}`});
document.querySelectorAll('.universe-option').forEach(button=>button.addEventListener('click',()=>selectUniverse(button.dataset.universe)));
$('#highScore').textContent=String(Number(localStorage.getItem('continueHigh')||0)).padStart(6,'0');loadPool();
