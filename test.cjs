// Run the dashboard with lightweight DOM substitutes in Node.js 18+.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
class Element {
 constructor(){this.value='';this.style={}}
 replaceChildren(...items){this.children=items;this.value=''}
 setAttribute(){}
 add(){}
 click(){this.clicked=true}
}
const elements={metric:{value:'Revenue'}};
let download;
const document={
 getElementById:id=>elements[id]??=new Element(),
 createElement:()=>new Element()
};
const context=vm.createContext({document,Option:Element,Blob,URL:{createObjectURL(blob){download=blob}},setTimeout(){}});
const run=s=>vm.runInContext(s,context);
run(fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]);
const rows=fs.readFileSync(__dirname+'/sample.csv','utf8').trim().split(/\r?\n/).slice(1);
function check(records){
 let sales=0,profit=0;
 for(const row of records){
  const [,,,units,price,cost]=row.split(',');
  sales+=units*price;profit+=units*(price-cost);
 }
 assert.equal(run('filtered.length'),records.length);
 assert.equal(run("total(filtered,'revenue')"),sales);
 assert.equal(run("total(filtered,'profit')"),profit);
 assert.equal(elements.plot.children.length,12);
 console.log(records.length,sales,profit);
}
check(rows);
console.log(elements.insight.textContent,elements.caption.textContent);
elements.city.value='Surat';elements.category.value='Audio';elements.city.onchange();
const selected=rows.filter(r=>r.includes(',Surat,Audio,'));
check(selected);
elements.metric.value='Orders';elements.metric.onchange();
elements.export.onclick();
(async()=>{
 context.csv=await download.text();
 run("load(csv,'test.csv')");
 check(selected);
 assert.throws(()=>run("parse(header+'\\n2025-02-30,Surat,Audio,1,2,3')"));
 assert.throws(()=>run("parse('bad')"));
 elements.city.value='Delhi';elements.city.onchange();check([]);
 elements.reset.onclick();check(selected);
 console.log('All checks passed');
})();
