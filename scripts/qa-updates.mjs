import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const read=p=>readFileSync(p,'utf8');
const dir='src/content/updates';
const records=readdirSync(dir).filter(p=>p.endsWith('.json')).map(p=>({id:p.slice(0,-5),data:JSON.parse(read(dir+'/'+p))}));
assert.ok(records.length>0);
const date=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
const hosts=new Set(['blog.google','workspaceupdates.googleblog.com','workspace.google.com','support.google.com']);
for(const {id,data:d} of records){
 assert.ok(/^\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)+$/.test(id)&&id.startsWith(d.officialDate+'-'),id);
 for(const k of ['title','description','tool'])assert.ok(typeof d[k]==='string'&&d[k].trim(),id+' '+k);
 assert.ok(date(d.date)&&date(d.officialDate)&&d.officialDate<=d.date,id);
 if(d.updatedDate!==undefined)assert.ok(date(d.updatedDate)&&d.updatedDate>=d.date,id);
 for(const k of ['tool_former_names','change_types','before','after','impact','visual','related_post_ids'])assert.ok(Array.isArray(d[k])&&d[k].every(x=>typeof x==='string'&&x.trim())&&new Set(d[k]).size===d[k].length,id+' '+k);
 for(const k of ['change_types','before','after','impact','visual'])assert.ok(d[k].length>0,id+' '+k);
 assert.ok(d.change_types.every(x=>['명칭','인터페이스','기능추가','종료'].includes(x)));
 assert.ok(d.visual.every(x=>['gemini-notebook-rename','gemini-notebook-sync'].includes(x)));
 assert.equal(typeof d.draft,'boolean');
 assert.ok(Array.isArray(d.official_sources)&&d.official_sources.length>0);
 for(const s of d.official_sources){const u=new URL(s.url);assert.ok(u.protocol==='https:'&&hosts.has(u.hostname)&&!u.username&&!u.password&&!u.port&&typeof s.title==='string'&&s.title.trim()&&(s.publishedAt===null||date(s.publishedAt)),id+' source');}
 for(const p of d.related_post_ids)assert.ok(/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(p)&&['md','mdx'].some(ext=>existsSync('src/content/blog/'+p+'.'+ext)),id+' related post');
}
const first=records.find(r=>r.id==='2026-07-16-gemini-notebook-rename');
assert.ok(first&&!first.data.draft&&first.data.visual.length===2&&first.data.official_sources.length===6);
assert.ok(first.data.after.some(x=>x.includes('2026-12-03 15:36(KST)')&&x.includes('HTTP 301')&&x.includes('notebooklm.google.com은 notebook.google.com')&&x.includes('support.google.com/notebooklm은 support.google.com/gemininotebook')));
assert.ok(!first.data.after.some(x=>x.includes('확인 필요')), 'entry must not leave the 301 check unresolved');
const baseline=process.argv.find(a=>a.startsWith('--baseline='))?.slice(11)??'dab12828cd81ff3b6c82a1c243483e0fddf28b48';
assert.match(baseline,/^[a-f0-9]{40}$/);
execFileSync('git',['diff','--exit-code',baseline,'--','src/content/blog','src/translations/en'],{stdio:'inherit'});
if(process.argv.includes('--rendered')){
 const xml=readdirSync('dist').filter(p=>/^sitemap-\d+\.xml$/.test(p)).map(p=>read('dist/'+p)).join('');
 for(const route of ['/updates/',...records.filter(x=>!x.data.draft).map(x=>'/updates/'+x.id+'/')]){
 const html=read('dist'+route+'index.html');
 assert.ok(html.includes('rel="canonical" href="https://sreborn.net'+route+'"')&&!html.includes('content="noindex"'),route);
 assert.ok(xml.includes('<loc>https://sreborn.net'+route+'</loc>'),route+' sitemap');
 assert.ok(!existsSync('dist/en'+route+'index.html'),route+' no EN');
 if(route!=='/updates/')assert.ok(html.includes('"@type":"Article"')&&html.includes('data-update-article')&&(html.match(/data-update-figure=/g)||[]).length>=2,route);
 }
 const post=read('dist/blog/ai-tools-general/notebooklm-source-grounded-notes/index.html');
 assert.ok(post.includes('data-tool-update-link')&&post.includes('/updates/2026-07-16-gemini-notebook-rename/')&&post.includes('이 글에서 다룬 NotebookLM의 이후 변동사항 보기'));
 const en=read('dist/en/blog/ai-tools-general/notebooklm-source-grounded-notes/index.html');
 assert.ok(en.includes('data-tool-update-link')&&en.includes('/updates/2026-07-16-gemini-notebook-rename/')&&en.includes('Read subsequent changes to NotebookLM (KO)'));
 assert.ok(!read('dist/blog/aerini/what-is-ai/index.html').includes('data-tool-update-link'));
}
console.log(JSON.stringify({updates:records.length,sourceValidation:'pass',baseline:'pass',rendered:process.argv.includes('--rendered')?'pass':'not requested'}));
