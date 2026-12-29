// Opsional, berjalan lokal. Menyalin berkas publik saja, tidak melakukan deploy.
import {cpSync, readFileSync, writeFileSync, mkdtempSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
const root = fileURLToPath(new URL('./',import.meta.url));
const domain = process.argv[2] || '';
if (!/^https:\/\/[a-z\d.-]+\.[a-z]{2,}\/?$/i.test(domain)) {
  throw new Error('Masukkan domain HTTPS final tanpa path atau parameter.');
}
const base = new URL(domain);
const read = f => readFileSync(join(root,f),'utf8');
const items = (file,template) => {
  const entries = JSON.parse(read('data/'+file+'.json'));
  const seen = new Set();
  return entries.map(({id}) => {
    if (!/^[a-z0-9_-]+$/i.test(id) || seen.has(id)) throw new Error('Periksa id di '+file);
    seen.add(id);
    return template+'.html?id='+id;
  });
};
const paths = ['','catatan.html',...items('projects','case-study'),...items('updates','catatan')];
const target = mkdtempSync(join(root,'rilis-'));
const write = (f,s) => writeFileSync(join(target,f),s);
for (const name of ['style.css','app.js','data','assets']) {
  cpSync(join(root,name),join(target,name),{recursive:true});
}
for (const f of ['index.html','catatan.html','case-study.html','404.html']) {
  const url = new URL(f==='index.html'?'':f,base).href;
  const html = read(f)
    .replace(/(<link rel="canonical" href=")[^"]*/,'$1'+url)
    .replace(/(<meta property="og:url" content=")[^"]*/,'$1'+url)
    .replace(/(<meta property="og:image" content=")[^"]*/,'$1'+base.href+'assets/share.png')
    .replace('"url": "./"','"url": "'+base.href+'"');
  write(f,html);
}
const rows = paths.map(path=>'  <url><loc>'+new URL(path,base).href+'</loc></url>');
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+rows.join('\n')+'\n</urlset>\n');
write('robots.txt',read('robots.txt').trim()+'\n\nSitemap: '+base.href+'sitemap.xml\n');
console.log(target);
