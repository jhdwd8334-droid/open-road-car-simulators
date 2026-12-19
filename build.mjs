import fs from 'node:fs';import path from 'node:path';
const root=process.cwd(),out=path.join(root,'dist');fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
for(const name of ['index.html','src']){const from=path.join(root,name),to=path.join(out,name);if(fs.statSync(from).isDirectory())fs.cpSync(from,to,{recursive:true});else fs.copyFileSync(from,to);}
fs.copyFileSync(path.join(root,'README.md'),path.join(out,'README.md'));console.log('Production site copied to dist/ (Three.js is loaded from jsDelivr at runtime).');
