const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
function model(){const c={window:{}};for(const f of ['data','engine'])vm.runInNewContext(fs.readFileSync(`src/js/${f}.js`,'utf8'),c);return c.window.AtvosApp;}
function params(id='esperado'){return {scenarioId:id,stockMultiplier:1,purchasingMultiplier:1,freightMultiplier:1,capexMultiplier:1,taxMultiplier:0,economicRate:{esperado:.175,favoravel:.2,desfavoravel:.15}[id],horizonYears:5,waccRate:.135};}
test('esperado separa caixa, oportunidade e capital; payback operacional não usa oportunidade',()=>{
 const a=model(),r=a.engine.evaluateAllAlternatives(params());
 const find=id=>r.find(x=>x.id===id);
 assert.ok(Math.abs(find('OTIMIZADA').cashRecurringK-38)<1e-8);
 assert.ok(Math.abs(find('CENTRALIZADO').cashRecurringK+1512.8)<1e-8);
 assert.ok(Math.abs(find('HIBRIDO').cashRecurringK+327.2)<1e-8);
 assert.ok(Math.abs(find('POLO_NORTE').cashRecurringK-8)<1e-8);
 assert.equal(find('CENTRALIZADO').simplePaybackYears,null);
 assert.equal(find('HIBRIDO').simplePaybackYears,null);
 assert.equal(Math.ceil(find('OTIMIZADA').simplePaybackYears*12),39);
 assert.equal(Math.ceil(find('OTIMIZADA').discountedPaybackYears*12),48);
 assert.equal(find('POLO_NORTE').simplePaybackYears,null);
 assert.ok(Math.abs(find('OTIMIZADA').discountedCumulativeK[5]-find('OTIMIZADA').npvK)<1e-8);
});
test('três cenários e todas as alternativas usam suas próprias premissas',()=>{
 const a=model(),all=a.engine.evaluateScenariosComparison(params());
 for(const id of ['esperado','favoravel','desfavoravel'])for(const r of all[id])assert.ok(Number.isFinite(r.npvK));
 assert.equal(all.favoravel.find(r=>r.id==='CENTRALIZADO').capitalReleasedK,6650);
 assert.equal(all.desfavoravel.find(r=>r.id==='HIBRIDO').outboundFreightK,1910);
 assert.equal(all.esperado.find(r=>r.id==='COMPLETO').totalInitialOutlayK,563.5);
});
test('riscos fecham por grupo e unidade, sem misturar seis grupos',()=>{
 const d=model().data;
 for(const a of d.ALTERNATIVES_BASE)assert.equal(Object.values(a.highRiskByGroup).reduce((x,y)=>x+y),a.highRiskTotal);
 assert.equal(d.ATVOS_PLANTS.reduce((s,p)=>s+p.highRiskAtual,0),569);
 assert.equal(d.ATVOS_PLANTS.reduce((s,p)=>s+p.highRiskPoloNorte,0),477);
});
test('zero de taxa, tributos adicionais e alteração de frete propagam',()=>{
 const a=model(),alt=a.data.ALTERNATIVES_BASE.find(x=>x.id==='HIBRIDO');
 const base=a.engine.evaluateAlternative(alt,params());
 const changed=a.engine.evaluateAlternative(alt,{...params(),freightMultiplier:2,waccRate:0});
 assert.ok(Math.abs(changed.cashRecurringK-base.cashRecurringK+720)<1e-8);
 assert.equal(changed.discountedCumulativeK[5],changed.cumulativeFlowsK[5]);
 const stress=a.engine.evaluateAlternative(alt,{...params(),taxMultiplier:1});
 assert.ok(Math.abs(stress.cashRecurringK-base.cashRecurringK+1460)<1e-8);
});
