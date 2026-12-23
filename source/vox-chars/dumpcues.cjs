const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>window.ready);
const c=await p.evaluate(()=>({flicks:FLICKS,plan:PLAN}));require('fs').writeFileSync(__dirname+'/cues.json',JSON.stringify(c));
console.log(c.flicks.length,c.plan.filter(a=>a.type==='peck').length,c.plan.filter(a=>a.type==='pellet').map(a=>a.t0.toFixed(2)).join(' '));await b.close()})();
