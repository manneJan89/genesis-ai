const {execFileSync}=require('child_process');const fs=require('fs');const path=require('path');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):e.name.endsWith('.js')?[path.join(d,e.name)]:[]);
for(const f of ['api','web','shared','tests'].filter(d=>fs.existsSync(d)).flatMap(walk)) execFileSync('node',['--check',f],{stdio:'inherit'});
console.log('lint ok');
