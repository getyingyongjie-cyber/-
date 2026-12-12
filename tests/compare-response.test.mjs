import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const bundle=html.match(/assets\/js\/appstreet-[a-f0-9]+\.js/)[0];
const code=fs.readFileSync(new URL('../'+bundle,import.meta.url),'utf8');
const source=code.slice(code.indexOf('function appStreetNormalizeComparison('),code.indexOf('function AppStreetCompare('));
const normalize=vm.runInNewContext(source+';appStreetNormalizeComparison',{URL});
const apps=[{name:'A'},{name:'B'}];
const valid=()=>({apps:[{fit:'A fits the task',limit:'Check A'},{fit:'B fits the task',limit:'Check B'}],answers:[{question:'Which fits?',answer:'Compare the relevant conditions.'}],recommendation:'A',reason:'It fits the stated task.',references:[]});
test('reject malformed service data before rendering',()=>{
 for(const value of [null,{}, {...valid(),apps:[null,null]}, {...valid(),apps:[{fit:{bad:true},limit:'x'},valid().apps[1]]}, {...valid(),answers:[null]}, {...valid(),answers:[{question:'Q',answer:{text:'bad'}}]}, {...valid(),reason:{bad:true}}, {...valid(),recommendation:'Unselected app'}])assert.throws(()=>normalize(value,apps,'zh','保留原问题'),/invalid_result/);
});
test('accept complete results and retain the requested language and question',()=>{
 const input=valid();const before=JSON.stringify(input);const result=normalize(input,apps,'zh','哪款适合？');assert.equal(result.question,'哪款适合？');assert.equal(result.language,'zh');assert.equal(result.apps.length,2);assert.equal(result.answers[0].answer,input.answers[0].answer);assert.equal(result.recommendation,'A');assert.equal(JSON.stringify(input),before);
});
test('ignore malformed or unsafe optional reference links',()=>{
 const input=valid();input.references=[null,{name:{bad:true},url:'https://example.com'},{name:'bad',url:'javascript:alert(1)'},{name:'credentials',url:'https://user:pass@example.com/'},{name:'Official',url:'https://example.com/source'}];const result=normalize(input,apps,'en','Q');assert.equal(result.references.length,1);assert.equal(result.references[0].url,'https://example.com/source');
});
