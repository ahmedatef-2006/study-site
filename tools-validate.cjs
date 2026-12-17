const fs=require('fs');
const run=(f,names)=>new Function(fs.readFileSync(f,'utf8')+'\n;return {'+names.map(n=>n+':typeof '+n+'!=="undefined"?'+n+':null').join(',')+'};')();
const d=run('assets/js/data.js',['SUBJECTS','DEADLINES','UPDATED','REVIEW','SITE']);
const LESSONS=run('assets/js/lessons.js',['LESSONS']).LESSONS;
const QUIZZES=run('assets/js/quizzes.js',['QUIZZES']).QUIZZES;
const EN=run('assets/js/i18n-en.js',['L10N_EN']).L10N_EN;
const {SUBJECTS,DEADLINES}=d;
let errs=[];
const seen=new Set();
SUBJECTS.forEach(s=>{s.lectures.forEach(l=>{seen.add(l.file);if(!fs.existsSync(l.file))errs.push('missing file '+l.file)});(s.extra||[]).forEach(e=>{if(!fs.existsSync(e.file))errs.push('missing extra '+e.file)});});
Object.keys(LESSONS).forEach(k=>{const [sid,n]=k.split(':');const s=SUBJECTS.find(x=>x.id===sid);if(!s)errs.push('lesson unknown subject '+k);else if(!s.lectures.find(l=>l.n===n))errs.push('lesson unknown lecture '+k);});
Object.keys(QUIZZES).forEach(sid=>Object.keys(QUIZZES[sid]).forEach(n=>{const s=SUBJECTS.find(x=>x.id===sid);if(!s||!s.lectures.find(l=>l.n===n))errs.push('quiz unknown lecture '+sid+':'+n)}));
Object.keys(EN).forEach(k=>{if(!LESSONS[k])errs.push('EN unknown lesson '+k)});
DEADLINES.forEach((x,i)=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(x.date))errs.push('bad date '+x.date);const s=SUBJECTS.find(s=>s.id===x.subject);if(!s)errs.push('bad subject '+x.subject);if(!x.source)errs.push('deadline '+i+' no source');if(!x.updated)errs.push('deadline '+i+' no updated');if(x.lectures&&x.lectures.some(n=>!s.lectures.find(l=>l.n===n)))errs.push('deadline '+i+' unknown lecture');});
let qn=0;for(const k in QUIZZES)for(const l in QUIZZES[k])QUIZZES[k][l].forEach((q,i)=>{qn++;
 if(q.t==='order'){if(!Array.isArray(q.a)||q.a.length!==q.items.length||new Set(q.a).size!==q.items.length)errs.push('bad order '+k+':'+l+'#'+i);}
 else if(q.t==='short'){if(!Array.isArray(q.answers)||!q.answers.length)errs.push('short no answers '+k+':'+l+'#'+i);}
 else {if(!Array.isArray(q.o)||q.o.length<2||typeof q.a!=='number'||q.a>=q.o.length)errs.push('bad mcq '+k+':'+l+'#'+i);}
 if(!q.w)errs.push('no explanation '+k+':'+l+'#'+i);});
const expl=SUBJECTS.reduce((a,s)=>a+s.lectures.filter(l=>LESSONS[s.id+':'+l.n]&&LESSONS[s.id+':'+l.n].concepts&&LESSONS[s.id+':'+l.n].concepts.length&&!LESSONS[s.id+':'+l.n].needs_input).length,0);
console.log('lectures',SUBJECTS.reduce((a,s)=>a+s.lectures.length,0),'| with explanation',expl,'| files',seen.size,'| lessons',Object.keys(LESSONS).length,'| EN',Object.keys(EN).length,'| questions',qn,'| deadlines',DEADLINES.length);
console.log(errs.length?'ERRORS:\n'+errs.join('\n'):'ALL CHECKS PASSED');
