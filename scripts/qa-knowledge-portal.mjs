import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>readFileSync(p,'utf8');
const registry=JSON.parse(read('src/data/technology-registry.json'));
const rules=JSON.parse(read('src/data/technology-links.json'));
const ids=new Set(registry.entries.map(x=>x.id));
assert.equal(ids.size,288);assert.equal(registry.entries.length,288);assert.equal(registry.groups.length,5);
assert.equal(registry.entries.filter(x=>!x.parent).length,192);
assert.equal(registry.entries.filter(x=>x.parent).length,96);
for(const item of registry.entries){assert.ok(item.name&&item.definition);if(item.parent)assert.ok(ids.has(item.parent));}
const csv=read('docs/plans/taxonomy-v2-mapping.csv').trimEnd().split(/\r?\n/).slice(1);
assert.equal(csv.length,421);
for(const [slug,keys] of Object.entries(rules)){assert.ok(csv.some(row=>row.split(',')[0].replace(/\.mdx?$/,'').split('/').pop()===slug),slug);for(const id of keys)assert.ok(ids.has(id),id);}
for(const file of ['index.astro','skills-guide.astro','prompt-examples.astro'])assert.ok(read('src/pages/technology/'+file).includes('Layout'));
console.log(JSON.stringify({registry:ids.size,root:192,detail:96,legacyMapping:csv.length,slugRules:Object.keys(rules).length,status:'pass'}));
const depth=JSON.parse(read('src/data/technology-depth.json'));
assert.equal(depth.length,18);assert.equal(new Set(depth.map(x=>x.id)).size,depth.length);
for(const d of depth){assert.ok(ids.has(d.id));for(const key of ['principle','example','verify','sourceTitle'])assert.ok(typeof d[key]==='string'&&d[key].length>5);assert.ok(d.related.length>=3);for(const id of d.related)assert.ok(ids.has(id)&&id!==d.id);assert.ok(['www.anthropic.com','openai.com','agentskills.io','code.claude.com','agents.md'].includes(new URL(d.source).hostname));}
assert.ok(read('src/pages/technology/index.astro').includes('data-depth-id'));
console.log(JSON.stringify({technologyDepth:depth.length,status:'pass'}));

/* Classification: minimum counts, valid fields on every classified item, pilot items still present. */
const pilotRegistry=JSON.parse(read('src/data/technology-registry.json'));
const pilotTechIds=["ENG-001","ENG-002","ENG-004","ENG-009","ENG-017","ENG-023","CMP-001","CMP-007","CMP-009","CMP-013","CMP-033","REP-001","REP-002","RUN-007","RUN-016","PAT-001","PAT-012","ENG-001-T01","ENG-017-T05","ENG-017-T08"];
const pilotTech=pilotRegistry.entries.filter(e=>e.difficulty_level!==undefined);
assert.ok(pilotTech.length>=20,'technology classified minimum');
for(const id of pilotTechIds)assert.ok(pilotTech.some(e=>e.id===id),'pilot technology still classified '+id);
const pilotAudience=new Set(["general","patient","physician","medical_staff","clinic_manager","professional","developer","researcher","educator","learner"]);
const pilotGoals=new Set(["understand","compare","apply","solve","implement","optimize","verify"]);
const pilotFreshness=new Set(["evergreen","version_dependent","timely","historical"]);
const pilotPractice=new Set(["reading","prompt","tool","coding","project"]);
const pilotStatus=new Set(["unclassified","auto_classified","reviewed","needs_review"]);
function validatePilot(e,id){
 assert.ok(Number.isInteger(e.difficulty_level)&&e.difficulty_level>=1&&e.difficulty_level<=10,id);
 assert.ok(pilotAudience.has(e.primary_audience)&&Array.isArray(e.audiences)&&e.audiences.includes(e.primary_audience)&&e.audiences.every(a=>pilotAudience.has(a))&&new Set(e.audiences).size===e.audiences.length,id);
 assert.ok(Array.isArray(e.learning_goals)&&e.learning_goals.length&&e.learning_goals.every(g=>pilotGoals.has(g)),id);
 assert.ok(pilotFreshness.has(e.freshness_type)&&pilotPractice.has(e.practice_type)&&pilotStatus.has(e.classification_status),id);
 assert.ok(Array.isArray(e.prerequisites),id);
 if(e.difficulty_level>=9||e.audiences.includes('patient'))assert.equal(e.classification_status,'needs_review',id);
 if(e.classification_status==='reviewed')assert.ok(e.reviewed_at,id);
}
for(const e of pilotTech)validatePilot(e,e.id);

const pilotBlogIds=["aerini/ai-meeting-minutes","aerini/ai-patient-education","aerini/ai-slide-design","aerini/faq-ai-for-patients","aerini/history-word-ai","aerini/how-to-start-chatgpt","aerini/what-is-embedding","aerini/what-is-llm-fine-tuning-vs-rag","aerini/what-is-llm","aerini/what-is-prompt","ai-agents/agent-evaluation-medical","ai-history/llm-scaling-law","ai-tools-general/bolt-new-no-code-app","ai-tools-general/gamma-ai-presentation","ai-tools-general/ideogram-korean-text-image","clinical-research/meta-analysis-basics","context-engineering/context-compression","context-engineering/context-evaluation-methods","context-engineering/what-is-context-engineering","doctor-dev/git-for-doctors","doctor-dev/simple-rag-system","faq/claude-code-what-is-it","harness-engineering/eval-design","medical-data-science/reproducible-research","medical-data-science/survival-analysis-basics","orchestration/langgraph-intro","orchestration/orchestration-testing","orchestration/what-is-orchestration","prompt-engineering/zero-shot-vs-few-shot","regulations/korean-medical-law-ai"];
const {load:loadPilotYaml}=await import('js-yaml');
const pilotBlog=[];
for(const row of csv){
 const file=row.split(',')[0];
 const raw=read('src/content/blog/'+file);
 const front=raw.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
 if(!front)continue;
 const data=loadPilotYaml(front[1]);
 if(data?.difficulty_level===undefined)continue;
 const id=file.replace(/\.mdx?$/,'');
 validatePilot(data,id);
 if(pilotBlogIds.includes(id)&&id!=='aerini/history-word-ai')assert.equal(data.classification_status,'needs_review',id);
 pilotBlog.push(id);
 for(const pre of data.prerequisites)assert.ok(pre.startsWith('blog:')&&csv.some(r=>r.split(',')[0].replace(/\.mdx?$/,'')===pre.slice(5)),id+' prerequisite '+pre);
}
assert.ok(pilotBlog.length>=30,'blog classified minimum');
for(const id of pilotBlogIds)assert.ok(pilotBlog.includes(id),'pilot blog still classified '+id);
for(const e of pilotTech)for(const pre of e.prerequisites)assert.ok(pre.startsWith('tech:')&&ids.has(pre.slice(5)),e.id+' prerequisite '+pre);
const classSrc=read('src/components/ContentClassification.astro');
assert.ok(classSrc.includes("data.classification_status!=='needs_review'"),'hide audience while needs_review');
assert.doesNotMatch(classSrc, /detail && audience &&/);
console.log(JSON.stringify({pilotBlog:pilotBlog.length,pilotTechnology:pilotTech.length,status:'pass'}));
