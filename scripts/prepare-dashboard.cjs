const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const target=path.join(root,'docs/static/painel');
fs.mkdirSync(target,{recursive:true});
for(const name of ['index.html','js','css','assets'])fs.cpSync(path.join(root,'src',name),path.join(target,name),{recursive:true});
console.log('Painel e planilha preparados em docs/static/painel.');
