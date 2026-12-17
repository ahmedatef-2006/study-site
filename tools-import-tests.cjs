/* ===== اختبارات استيراد سجل التقدم (progress.js) =====
   تشغيل: node tools-import-tests.cjs
   بتغطي: ملف صالح، عنصر weak غير صالح، محاضرة غير موجودة، نوع حقل غلط،
   بنية قديمة ناقصة/غير صالحة، حقول غير معروفة، والتأكد إن السجل الحالي مااتغيرش عند الرفض. */
const fs=require('fs');
const path=require('path');
const run=(f,names)=>new Function(fs.readFileSync(path.join(__dirname,f),'utf8')+'\n;return {'+names.map(n=>n+':'+n).join(',')+'};')();
const d=run('assets/js/data.js',['SUBJECTS','DEADLINES']);
const LESSONS=run('assets/js/lessons.js',['LESSONS']).LESSONS;
const QUIZZES=run('assets/js/quizzes.js',['QUIZZES']).QUIZZES;

// بيئة متصفح مصغّرة
const mem=new Map(); let writes=0;
const store={get(k,def){const v=mem.get(k);return v===undefined?def:JSON.parse(v)},set(k,v){writes++;mem.set(k,JSON.stringify(v))}};
global.SUBJECTS=d.SUBJECTS; global.LESSONS=LESSONS; global.QUIZZES=QUIZZES; global.store=store;
global.localStorage={removeItem(k){mem.delete(k)}}; global.window={};
new Function('store','SUBJECTS','LESSONS','QUIZZES','window',fs.readFileSync(path.join(__dirname,'assets/js/progress.js'),'utf8'))(store,d.SUBJECTS,LESSONS,QUIZZES,global.window);
const PROG=global.window.PROG;

const TS=Date.now();
const base={app:'mnasat-elde3a',v:2,exported_at:new Date().toISOString(),note:'x',
  lectures:{'math:07':{opened:TS,check:true,best:85,last:70,attempts:2}},
  lastOpened:'math:07',bookmarks:['math:07'],
  weak:[{s:'math',l:'07',q:'سؤال؟',correct:'10',page:'ص. 3',ts:TS}]};

let pass=0,fail=0;
function check(name,cond,extra){ if(cond){pass++;console.log('PASS  '+name)} else {fail++;console.log('FAIL  '+name+(extra?' → '+extra:''))} }
function importCase(name,obj,expectOk){
  const before=JSON.stringify(mem.get('progressV2')||null);
  const w0=writes;
  const res=PROG.importData(typeof obj==='string'?obj:JSON.stringify(obj));
  const after=JSON.stringify(mem.get('progressV2')||null);
  check(name, res.ok===expectOk, 'ok='+res.ok+' error='+(res.error||''));
  check(name+' · لا كتابة ولا تغيير في السجل', writes===w0 && before===after, 'writes='+(writes-w0)+' changed='+(before!==after));
  if(!expectOk) check(name+' · رسالة سبب الرفض', typeof res.error==='string'&&res.error.length>10, res.error);
  return res;
}

// 1) ملف صالح
const r1=importCase('v2 صالح',base,true);
check('v2 صالح · الملخص صحيح', r1.ok&&r1.summary.lectures===1&&r1.summary.bookmarks===1&&r1.summary.weak===1, JSON.stringify(r1.summary));
check('v2 صالح · مفيش تحويل', r1.ok&&r1.converted===false);

// 2) عنصر weak غير صالح
const badWeak=JSON.parse(JSON.stringify(base)); badWeak.weak.push({s:'nope',l:'01',q:'x'});
importCase('v2 عنصر weak بمادة غير موجودة',badWeak,false);
const badWeak2=JSON.parse(JSON.stringify(base)); badWeak2.weak[0].q='';
importCase('v2 عنصر weak بدون نص سؤال',badWeak2,false);
const badWeak3=JSON.parse(JSON.stringify(base)); badWeak3.weak[0].ts='now';
importCase('v2 عنصر weak بنوع ts غلط',badWeak3,false);

// 3) محاضرة غير موجودة
const badLec=JSON.parse(JSON.stringify(base)); badLec.lectures['math:99']={opened:TS};
importCase('v2 محاضرة غير موجودة في lectures',badLec,false);
const badBm=JSON.parse(JSON.stringify(base)); badBm.bookmarks=['math:99'];
importCase('v2 محفوظة غير موجودة',badBm,false);
const badLast=JSON.parse(JSON.stringify(base)); badLast.lastOpened='zzz:01';
importCase('v2 lastOpened غير صالح',badLast,false);

// 4) نوع حقل غلط
const badType=JSON.parse(JSON.stringify(base)); badType.lectures['math:07'].best='87';
importCase('v2 best كنص',badType,false);
const badType2=JSON.parse(JSON.stringify(base)); badType2.lectures['math:07'].check='yes';
importCase('v2 check كنص',badType2,false);
const badType3=JSON.parse(JSON.stringify(base)); badType3.lectures['math:07'].attempts=-1;
importCase('v2 attempts سالب',badType3,false);
const badType4=JSON.parse(JSON.stringify(base)); badType4.lectures['math:07'].best=140;
importCase('v2 best أكبر من 100',badType4,false);

// 5) حقول غير معروفة
const extra=JSON.parse(JSON.stringify(base)); extra.score=5;
importCase('v2 حقل أعلى غير معروف',extra,false);
const extra2=JSON.parse(JSON.stringify(base)); extra2.lectures['math:07'].note='x';
importCase('v2 حقل غير معروف داخل سجل محاضرة',extra2,false);
const extra3=JSON.parse(JSON.stringify(base)); extra3.weak[0].extra=1;
importCase('v2 حقل غير معروف داخل weak',extra3,false);

// 6) صيغة قديمة صالحة
const legacy={read:{math:{'07':TS}},check:{math:{'07':1}},best:{'math:07':90},weak:[{s:'math',l:'07',q:'q',correct:'a'}]};
const r6=importCase('قديم صالح',legacy,true);
check('قديم صالح · اتحوّل', r6.ok&&r6.converted===true);
check('قديم صالح · الحقول اتحولت', r6.ok&&r6.data.lectures['math:07'].check===true&&r6.data.lectures['math:07'].best===90);

// 7) صيغة قديمة غير مكتملة / غير صالحة
importCase('قديم بدون أي حقل معروف',{app:'mnasat-elde3a'},false);
importCase('قديم read بمحاضرة غير موجودة',{read:{math:{'99':TS}}},false);
importCase('قديم check بقيمة غير منطقية',{check:{math:{'07':2}}},false);
importCase('قديم best بنص',{best:{'math:07':'90'}},false);
importCase('قديم read بنوع غلط',{read:{math:{'07':'yesterday'}}},false);
importCase('قديم فيه weak غير صالح',{read:{math:{'07':TS}},weak:[{s:'math',l:'07'}]},false);
importCase('قديم بمادة غير موجودة',{read:{zzz:{'01':TS}}},false);

// 8) ملفات غير صالحة تمامًا
importCase('نص مش JSON','{oops',false);
importCase('مصفوفة بدل كائن',[1,2,3],false);
importCase('إصدار غير معروف',{v:3,lectures:{}},false);

// 9) بعد كل الرفض، الاستيراد الصالح لسه شغال والسجل بيتكتب بس عند التطبيق
const beforeApply=mem.get('progressV2')||null;
check('مفيش كتابة قبل التطبيق', beforeApply===null || beforeApply===mem.get('progressV2'));
const ok=PROG.importData(JSON.stringify(base));
check('ملف صالح جاهز للتطبيق', ok.ok===true);
PROG.applyImport(ok.data);
check('التطبيق كتب السجل', !!mem.get('progressV2') && JSON.parse(mem.get('progressV2')).v===2);
check('الإتقان محسوب صح', PROG.isMastered('math:07')===true);
const low=PROG.importData(JSON.stringify({...base,lectures:{'math:07':{check:true,best:79}}}));
PROG.applyImport(low.data);
check('check + 79% مش متقنة', PROG.isMastered('math:07')===false);

console.log('\n'+(fail?('FAILED: '+fail+' / '+(pass+fail)):('ALL PASSED: '+pass+' checks')));
process.exit(fail?1:0);
