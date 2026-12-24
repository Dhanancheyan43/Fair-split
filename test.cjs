const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
let js=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nodes={},boxes=[{checked:false},{checked:false}],button={};
const el=id=>nodes[id]??={value:[50000,6,7,18,60000][+id.slice(1)],focus(){},querySelector(){return button},querySelectorAll(){return boxes.filter(b=>b.checked)}};
const ctx={document:{getElementById:el}};vm.runInNewContext(js,ctx);
const q=ctx.quote(50000,6,7,18,60000);assert.equal(q.rate,12);assert.equal(q.due,53000);assert.equal(q.delta,1250);assert.equal(q.fee,250);
assert(!ctx.quote(50000,6,18,18,60000).ok);assert(!ctx.quote(50000,6,7,18,52999).ok);
for(let i=3;i<=12;i++)for(let l=4;l<=24;l++)for(let b=6;b<=30;b++){const x=ctx.quote(50000,i,l,b,120000); if(x.ok)assert(Math.abs(x.high-x.I-x.fee-(x.I-x.low))<1e-6)}
let s=el('stage');ctx.show(1);assert(button.disabled);boxes[0].checked=true;s.onchange();assert(button.disabled);boxes[1].checked=true;s.onchange();assert(!button.disabled);
ctx.show(2);assert.match(s.innerHTML,/oven/);ctx.show(3);assert.match(s.innerHTML,/Loan closed/);ctx.show(4);assert.match(s.innerHTML,/Principal lost/);console.log('Pricing, limits, approvals, funding, repayment and default tests passed.');
