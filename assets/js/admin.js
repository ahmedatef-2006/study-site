/* ===== لوحة الإدارة ===== */
const REPO={owner:'ahmedatef-2006',repo:'study-site',branch:'main',path:'assets/js/data.js'};
let MODEL=null;
function loadModel(){
  MODEL=store.get('adminModel',null)||JSON.parse(JSON.stringify({SITE,SUBJECTS,DEADLINES}));
  // نحتفظ بالحاجات اللي اللوحة مش بتعدّلها (REVIEW و UPDATED) عشان ما نمسحهاش وقت النشر
  if(typeof REVIEW!=='undefined') MODEL.REVIEW=MODEL.REVIEW||JSON.parse(JSON.stringify(REVIEW));
  if(typeof UPDATED!=='undefined') MODEL.UPDATED=MODEL.UPDATED||UPDATED;
  drawAll();
}
function saveLocal(){store.set('adminModel',MODEL);toast('اتحفظ على المتصفح')}
function toast(msg){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function drawAll(){drawLectures();drawDeadlines()}
function drawLectures(){
  const box=document.getElementById('lectures');if(!box)return;
  box.innerHTML=MODEL.SUBJECTS.map((s,si)=>`<div class="panel" style="margin-bottom:12px">
    <h3 style="color:${s.accent}">${s.name} <small style="color:var(--muted)">${s.code}</small></h3>
    <div class="hint" style="margin-bottom:10px">${s.lectures.length} ملف</div>
    ${s.lectures.map((l,li)=>`<div class="row" style="margin-bottom:8px">
      <div class="field"><label>العنوان</label><input value="${esc(l.title)}" oninput="MODEL.SUBJECTS[${si}].lectures[${li}].title=this.value"></div>
      <div class="field"><label>مسار الملف</label><input value="${esc(l.file)}" oninput="MODEL.SUBJECTS[${si}].lectures[${li}].file=this.value"></div>
    </div>`).join('')}
    <button class="btn btn-ghost" onclick="addLecture(${si})">+ أضف محاضرة</button>
  </div>`).join('');
}
function addLecture(si){MODEL.SUBJECTS[si].lectures.push({n:String(MODEL.SUBJECTS[si].lectures.length+1).padStart(2,'0'),title:'محاضرة جديدة',file:'files/'+MODEL.SUBJECTS[si].id+'/new.pdf',meta:'محاضرة · PDF'});drawLectures()}
function drawDeadlines(){
  const box=document.getElementById('deadlines');if(!box)return;
  box.innerHTML=MODEL.DEADLINES.map((d,i)=>`<div class="row" style="margin-bottom:8px">
    <div class="field"><label>التاريخ</label><input type="date" value="${d.date}" oninput="MODEL.DEADLINES[${i}].date=this.value"></div>
    <div class="field"><label>النوع</label><select oninput="MODEL.DEADLINES[${i}].type=this.value">
      ${['exam','quiz','due','disc'].map(t=>`<option value="${t}" ${d.type===t?'selected':''}>${{exam:'امتحان',quiz:'كويز',due:'تسليم',disc:'مناقشة'}[t]}</option>`).join('')}
    </select></div>
  </div>
  <div class="field"><label>العنوان</label><input value="${esc(d.title)}" oninput="MODEL.DEADLINES[${i}].title=this.value"></div>
  <div class="field"><label>تفاصيل</label><input value="${esc(d.note||'')}" oninput="MODEL.DEADLINES[${i}].note=this.value"></div>
  <button class="chip" onclick="MODEL.DEADLINES.splice(${i},1);drawDeadlines()">حذف</button><hr style="border-color:var(--line);margin:14px 0">`).join('')
  +`<button class="btn btn-ghost" onclick="MODEL.DEADLINES.push({date:new Date().toISOString().slice(0,10),time:'',type:'due',subject:'programming',title:'موعد جديد',note:''});drawDeadlines()">+ أضف موعد</button>`;
}
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}
function serialize(){
  const J=o=>JSON.stringify(o,null,1);
  const review = (MODEL.REVIEW && MODEL.REVIEW.length) ? `\nconst REVIEW = ${J(MODEL.REVIEW)};\n` : '';
  const updated = MODEL.UPDATED ? `\nconst UPDATED = ${J(MODEL.UPDATED)};\n` : '';
  return `/* بيانات المنصة — آخر تعديل من لوحة الإدارة */\nconst SITE = ${J(MODEL.SITE)};\n\nconst SUBJECTS = ${J(MODEL.SUBJECTS)};\n\nconst DEADLINES = ${J(MODEL.DEADLINES)};\n` + review + updated;
}
async function publish(){
  const token=document.getElementById('token').value.trim();
  if(!token)return toast('الصق الـ Token الأول');
  store.set('ghToken',token);
  const api=`https://api.github.com/repos/${REPO.owner}/${REPO.repo}/contents/${REPO.path}`;
  const h={Authorization:'Bearer '+token,Accept:'application/vnd.github+json'};
  try{
    const r=await fetch(api+'?ref='+REPO.branch,{headers:h});
    if(!r.ok) throw new Error('قراءة الملف فشلت: '+r.status);
    const cur=await r.json();
    const body={message:'تحديث البيانات من لوحة الإدارة',branch:REPO.branch,
      content:btoa(unescape(encodeURIComponent(serialize()))),sha:cur.sha};
    const w=await fetch(api,{method:'PUT',headers:{...h,'Content-Type':'application/json'},body:JSON.stringify(body)});
    if(!w.ok) throw new Error('النشر فشل: '+w.status+' '+(await w.text()).slice(0,120));
    toast('تم النشر — الصفحة هتتحدّث خلال دقيقة');
  }catch(e){toast(e.message)}
}
function download(){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([serialize()],{type:'text/javascript'}));
  a.download='data.js';a.click();
}
document.addEventListener('DOMContentLoaded',()=>{
  themeInit(); loadModel();
  const t=store.get('ghToken',''); if(t) document.getElementById('token').value=t;
  document.getElementById('saveBtn').onclick=saveLocal;
  document.getElementById('pubBtn').onclick=publish;
  document.getElementById('dlBtn').onclick=download;
  document.getElementById('resetBtn').onclick=()=>{localStorage.removeItem('adminModel');location.reload()};
});

