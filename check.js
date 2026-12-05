// node tools/check.js  ->  controlla coordinate e collegamenti di ogni tratta
const fs=require('fs'),vm=require('vm'),r=f=>fs.readFileSync(__dirname+'/../'+f,'utf8');
const app=r('app.js'),c={};vm.createContext(c);
vm.runInContext(r('places.js').replace(/^const /gm,'var '),c);
vm.runInContext(app.slice(0,app.indexOf('let active')).replace(/^const /gm,'var '),c);
vm.runInContext(app.slice(app.indexOf('const guides'),app.indexOf('function renderGuides')).replace(/^const /gm,'var '),c);
const km=(a,b)=>{const R=6371,t=x=>x*Math.PI/180,d=t(b.lat-a.lat),e=t(b.lon-a.lon);return 2*R*Math.asin(Math.sqrt(Math.sin(d/2)**2+Math.cos(t(a.lat))*Math.cos(t(b.lat))*Math.sin(e/2)**2))};
let err=0;const bad=m=>{err++;console.log('ERRORE:',m)};
for(const [k,p] of Object.entries(c.PLACES))if(!(p.lat>41.8&&p.lat<42&&p.lon>12.4&&p.lon<12.6))bad('fuori Roma: '+k);
for(const [a,k] of Object.entries(c.STOP_PLACE))if(!c.PLACES[k])bad('luogo mancante '+k);
c.days.forEach((d,di)=>{console.log('\n'+d.date);d.stops.forEach((s,i)=>{if(s[3]==='HOME')return;const p=c.PLACES[c.STOP_PLACE[s[3]]];if(!p){bad(`g${di+1} tappa ${i+1} "${s[1]}": nessuna coordinata per "${s[3]}"`);return}
 const pr=i>0&&d.stops[i-1][3]!=='HOME'?c.PLACES[c.STOP_PLACE[d.stops[i-1][3]]]:null;
 console.log(`${i+1}. ${s[1].padEnd(38)} ${p.lat},${p.lon} [${p.prec}]`+(pr?`  da tappa prec: ${km(pr,p).toFixed(2)} km`:''))})});
c.guides.forEach(g=>{if(!c.PLACES[c.GUIDE_PLACE[g.id]])bad('guida senza luogo: '+g.id)});
console.log(err?`\n${err} errori`:'\nTutto ok: ogni tappa e ogni guida ha coordinate valide.');process.exit(err?1:0);
