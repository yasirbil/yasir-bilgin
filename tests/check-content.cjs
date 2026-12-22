const fs=require('fs'), vm=require('vm'),cp=require('child_process');
const files=process.argv.length>2?process.argv.slice(2):cp.execSync("git ls-files '*.html'",{encoding:'utf8'}).trim().split('\n');
const indexed=new Set(JSON.parse(fs.readFileSync('assets/search-index.json')).map(p=>decodeURIComponent(new URL(p.url).pathname.slice(1))));
let checked=0, errors=0;
for(const path of files){
 const html=fs.readFileSync(path,'utf8');
 if(indexed.has(path)){
   if(!/<\/main>/i.test(html)||!/<\/html>/i.test(html)){console.error(path,'incomplete document');errors++}
   const markup=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
   for(const [,id] of markup.matchAll(/href="#([\w-]+)"/g)){
     if(!markup.includes('id="'+id+'"')&&!markup.includes("id='"+id+"'")){
       console.error(path,'missing internal target',id);errors++;
     }
   }
 }
 for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)){
  if(/\bsrc\s*=|type\s*=\s*["'](?!text\/javascript|application\/javascript|module)/i.test(m[1]))continue;
  if(!m[2].trim())continue;
  checked++;
  try{if(/type\s*=\s*["']module/i.test(m[1]))new vm.SourceTextModule(m[2]);else new vm.Script(m[2],{filename:path,lineOffset:html.slice(0,m.index).split('\n').length-1})}
  catch(e){errors++;console.log(path,e.message,e.stack.split('\n')[0].split(':').pop())}
 }
}
console.log(files.length,checked,errors);
process.exitCode=errors?1:0;