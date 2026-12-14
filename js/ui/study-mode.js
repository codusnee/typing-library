(()=>{
"use strict";
const $=id=>document.getElementById(id), courses=window.STUDY_LECTURES, bank=window.PLANT_PRACTICE;
if(!Array.isArray(courses)||!Array.isArray(bank))return;
const style=document.createElement("style");
style.textContent='#teacherDialog,#plantPracticeDialog{width:min(920px,95vw);max-height:90vh;overflow:auto;border:1px solid #d4b7cc;border-radius:19px;padding:20px;background:#fff8fc;color:var(--ink);box-shadow:0 12px 40px #46304b44} #teacherDialog::backdrop,#plantPracticeDialog::backdrop{background:#2d213b66;backdrop-filter:blur(3px)} .t-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.t-controls{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}.t-controls select{width:100%}.t-lecture{display:grid;grid-template-columns:130px 1fr;align-items:start;gap:14px;margin:18px 0}.t-lecture model-viewer{width:130px;height:150px}.t-lecture .speech{white-space:pre-wrap;padding:18px}.t-lecture h3{white-space:normal;margin:0 0 10px}.t-lecture p{margin:0;line-height:1.8;word-break:keep-all}.t-source{background:#f1e7ee;border-radius:12px;padding:12px;margin:12px 0}.t-source canvas{display:block;width:100%;height:auto;margin:10px auto;border-radius:4px}.t-source canvas[hidden]{display:none}.t-actions{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.t-actions button{border:1px solid #b992af;border-radius:9px}.t-choice{display:block;width:100%;text-align:left;border:1px solid #d2b9cd;border-radius:9px;margin:8px 0;background:#fff;white-space:normal}.t-choice.correct{background:#dbeedb;color:#22583a;border-color:#5e9b71}.t-choice.wrong{background:#f5dce0;color:#823547;border-color:#ba6c80}#pAnswer{width:100%;min-height:90px}#pExplanation{white-space:pre-wrap;padding:14px;background:#f5e8f0;border-radius:10px;margin:12px 0}#tProgress{width:100%}@media(max-width:560px){.t-controls{grid-template-columns:1fr}.t-lecture{grid-template-columns:68px 1fr;gap:10px}.t-lecture model-viewer{width:68px;height:95px}#teacherDialog,#plantPracticeDialog{padding:12px}.t-lecture p{word-break:normal}}';
document.head.append(style);
const html=document.createElement("div");html.innerHTML=
'<dialog id="teacherDialog"><div class="t-head"><h2>선생님 모드</h2><button type="button" id="tClose">닫기 ✕</button></div>'+
'<div class="t-controls"><label>과목<select id="tSubject"><option>컴퓨터그래픽스</option><option>식물보전학</option></select></label><label>강의<select id="tCourse"></select></label></div>'+
'<label>학습 위치<select id="tPage"></select></label><p id="tPosition" class="muted"></p><progress id="tProgress"></progress>'+
'<section class="t-source" id="tSource"><label>원본 교안 PDF (선택)<input type="file" id="tPDF" accept=".pdf,application/pdf"></label><small>선택한 파일은 이 브라우저에서만 읽으며 서버에 전송하지 않아요. 강의에 해당하는 PDF를 선택하세요.</small><p id="tStatus" role="status"></p><canvas id="tCanvas" hidden></canvas></section>'+
'<div class="t-lecture"><div id="tPortrait"></div><div class="speech"><strong id="tSpeaker"></strong><h3 id="tTitle"></h3><p id="tSpeech"></p></div></div>'+
'<div class="t-actions"><button type="button" id="tPrev">← 이전</button><button type="button" id="tVoice">음성 읽기</button><button type="button" class="primary" id="tNext">다음 →</button><button type="button" id="tPractice">식물보전학 실전 문제</button></div><p class="muted" id="tFoot"></p></dialog>'+
'<dialog id="plantPracticeDialog"><div class="t-head"><h2>식물보전학 · 기말 실전</h2><button type="button" id="pClose">닫기 ✕</button></div><p class="muted">기말 필기와 수강 후기 기반 신규 예상문제 · 가상 사례 포함</p>'+
'<div class="t-controls"><label>난이도<select id="pLevel"><option>전체</option><option>하</option><option>중</option><option>상</option></select></label><label>문제 유형<select id="pType"><option value="all">전체</option><option value="choice">객관식</option><option value="ox">O/X</option><option value="written">주관식</option></select></label></div>'+
'<div class="t-actions"><button class="primary" type="button" id="pStart">문제 시작 / 다시 시작</button></div><p id="pPosition" class="muted"></p><h3 id="pQuestion"></h3><div id="pOptions"></div><textarea id="pAnswer" placeholder="답안을 작성해 보세요." hidden></textarea>'+
'<div class="t-actions"><button id="pReveal" type="button" hidden>모범답안 확인</button><button id="pRight" type="button" hidden>맞혔어</button><button id="pWrong" type="button" hidden>다시 공부</button><button id="pNext" type="button" hidden>다음 문제 →</button></div><div id="pExplanation" hidden></div><p id="pScore" role="status"></p></dialog>';
document.body.append(...html.children);
const t=$("teacherDialog"),p=$("plantPracticeDialog");
let host={name:"랏코",url:new URL("assets/models/rakko.glb",document.baseURI).href},course,index=0,generation=0,pdfDocs=new Map();
const get=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const put=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
const progress=get("typing-library-teacher-progress-v1",{});
function options(select,items){select.replaceChildren(...items.map(([value,label])=>new Option(label,value)))}
function setCourse(){course=courses.find(c=>c.id===$("tCourse").value);if(!course)return;options($("tPage"),course.slides.map((s,i)=>[String(i),(course.subject==="컴퓨터그래픽스"?s.page+"p · ":"")+s.title]));index=Math.min(course.slides.length-1,Math.max(0,Number(progress[course.id])||0));$("tPDF").value="";render()}
function setSubject(id){const available=courses.filter(c=>c.subject===$("tSubject").value);options($("tCourse"),available.map(c=>[c.id,c.subject==="컴퓨터그래픽스"?c.id+"강 · "+c.title:c.title]));if(available.some(c=>c.id===id))$("tCourse").value=id;setCourse()}
function stopVoice(){if("speechSynthesis" in window)window.speechSynthesis.cancel();$("tVoice").textContent="음성 읽기"}
function render(){stopVoice();const s=course.slides[index];$("tPage").value=String(index);$("tTitle").textContent=s.title;$("tSpeech").textContent=s.text;$("tPosition").textContent=course.title+" · "+(index+1)+" / "+course.slides.length;$("tProgress").max=course.slides.length;$("tProgress").value=index+1;$("tPrev").disabled=index===0;$("tNext").disabled=index===course.slides.length-1;progress[course.id]=index;put("typing-library-teacher-progress-v1",progress);put("typing-library-teacher-course-v1",course.id);const cg=course.subject==="컴퓨터그래픽스";$("tSource").hidden=!cg;$("tPractice").hidden=cg;$("tFoot").textContent=cg?"원본 교안 페이지 순서와 연결되는 자체 작성 해설 · 원본 미포함":"HWP 필기 날짜와 주제 순서 · 기출 보충은 별도로 표시";renderPDF()}
async function renderPDF(){const token=++generation,canvas=$("tCanvas");canvas.hidden=true;$("tStatus").textContent="";if(!course||course.subject!=="컴퓨터그래픽스")return;const pdf=pdfDocs.get(course.id);if(!pdf){$("tStatus").textContent="원본 없이도 설명을 들을 수 있어요.";return}try{$("tStatus").textContent="원본 페이지 읽는 중…";const page=await pdf.getPage(course.slides[index].page);const image=await rasterPage(page,1500);if(token!==generation)return;canvas.width=image.width;canvas.height=image.height;canvas.getContext("2d").drawImage(image,0,0);canvas.hidden=false;$("tStatus").textContent=""}catch(e){if(token===generation)$("tStatus").textContent=e.message||"페이지를 읽지 못했어요."}}
$("tPDF").onchange=async()=>{const file=$("tPDF").files[0],chosen=course;if(!file)return;const token=++generation;$("tCanvas").hidden=true;$("tStatus").textContent="PDF 확인 중…";let task;try{const mod=await getPdfModule();task=mod.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false});const pdf=await task.promise;if(pdf.numPages!==chosen.slides.length)throw Error("이 강의는 "+chosen.slides.length+"페이지입니다. 해당 교안을 선택해 주세요.");const old=pdfDocs.get(chosen.id);pdfDocs.set(chosen.id,pdf);if(old)old.destroy().catch(()=>{});if(course===chosen&&t.open)renderPDF()}catch(e){if(task)await task.destroy().catch(()=>{});if(token===generation)$("tStatus").textContent=e.message||"PDF를 읽지 못했어요."}};
function openTeacher(selected,subject){host=selected||{name:"랏코",url:new URL("assets/models/rakko.glb",document.baseURI).href};$("tSpeaker").textContent=host.name.replace(/ 선생님$/,"")+" 선생님";const portrait=$("tPortrait");portrait.replaceChildren();if(host.url){const model=document.createElement("model-viewer");model.setAttribute("src",host.url);model.setAttribute("alt",host.name);model.setAttribute("interaction-prompt","none");portrait.append(model);loadModelViewer().catch(()=>{})}else if(host.animal){const canvas=document.createElement("canvas");canvas.width=32;canvas.height=32;canvas.style.width="100%";canvas.style.imageRendering="pixelated";drawNpc(canvas,host.animal);portrait.append(canvas)}const prev=courses.find(c=>c.id===get("typing-library-teacher-course-v1","07"));$("tSubject").value=subject||prev?.subject||"컴퓨터그래픽스";setSubject(prev?.id);if(!t.open)t.showModal()}
$("tClose").onclick=()=>t.close();t.addEventListener("close",()=>{generation++;stopVoice()});$("tSubject").onchange=()=>setSubject();$("tCourse").onchange=setCourse;$("tPage").onchange=()=>{index=Number($("tPage").value);render()};$("tPrev").onclick=()=>{if(index>0){index--;render()}};$("tNext").onclick=()=>{if(index+1<course.slides.length){index++;render()}};
$("tVoice").onclick=()=>{if(!("speechSynthesis" in window)){$("tVoice").textContent="음성 미지원";return}if(speechSynthesis.speaking){stopVoice();return}const u=new SpeechSynthesisUtterance(course.slides[index].text);u.lang="ko-KR";u.rate=.94;u.onend=u.onerror=()=>{$("tVoice").textContent="음성 읽기"};$("tVoice").textContent="읽기 중지";speechSynthesis.speak(u)};
let queue=[],current=null,graded=false,correct=0,wrong=0;
function shuffleLocal(list){const arr=[...list];for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
function grade(ok){if(graded||!current)return;graded=true;if(ok)correct++;else wrong++;$("pScore").textContent="정답 "+correct+" · 오답 "+wrong;$("pRight").hidden=$("pWrong").hidden=true;$("pNext").hidden=false;try{recordAccuracy(ok)}catch{}}
function reveal(){if(!current)return;$("pExplanation").textContent="모범답안: "+current.answer+"\n\n해설: "+current.explanation;$("pExplanation").hidden=false}
function next(){for(const id of ["pReveal","pRight","pWrong","pNext","pExplanation","pAnswer"])$(id).hidden=true;$("pAnswer").value="";$("pOptions").replaceChildren();current=queue.shift();graded=false;if(!current){$("pQuestion").textContent="선택한 문제 풀이 완료";$("pPosition").textContent="";return}$("pPosition").textContent="난이도 "+current.level+" · "+current.topic+" · "+({choice:"객관식",ox:"O/X",written:"주관식"}[current.type])+" · 남은 "+(queue.length+1)+"문제";$("pQuestion").textContent=current.question;if(current.options){for(const option of shuffleLocal(current.options)){const b=document.createElement("button");b.type="button";b.className="t-choice";b.textContent=option;b.onclick=()=>{if(graded)return;for(const other of $("pOptions").children){other.disabled=true;if(other.textContent===current.answer)other.classList.add("correct")}if(option!==current.answer)b.classList.add("wrong");reveal();grade(option===current.answer)};$("pOptions").append(b)}}else{$("pAnswer").hidden=false;$("pReveal").hidden=false}}
$("pStart").onclick=()=>{const level=$("pLevel").value,type=$("pType").value;queue=shuffleLocal(bank.filter(q=>(level==="전체"||q.level===level)&&(type==="all"||q.type===type)));correct=wrong=0;$("pScore").textContent="";next();if(!current)$("pQuestion").textContent="해당 조건의 문제가 없습니다. 다른 유형을 선택해 주세요."};
$("pReveal").onclick=()=>{reveal();$("pReveal").hidden=true;$("pRight").hidden=$("pWrong").hidden=false};$("pRight").onclick=()=>grade(true);$("pWrong").onclick=()=>grade(false);$("pNext").onclick=next;$("pClose").onclick=()=>p.close();
function openPractice(){if(!p.open)p.showModal();$("pStart").click()}
$("tPractice").onclick=()=>{t.close();openPractice()};
const b=(label,fn)=>{const x=document.createElement("button");x.type="button";x.textContent=label;x.onclick=fn;return x};
$("npcForm").querySelector(".row").prepend(b("수업 듣기",()=>{const h=selectedHost;$("npcDialog").close();openTeacher(h)}));
const shortcuts=$("plantExam").parentElement;shortcuts.append(b("📖 수업 듣기",()=>openTeacher()),b("식물보전학 · 난이도별 실전",openPractice));
const grouped=new Map(["하","중","상"].map(level=>["기출 응용 · "+level,[]]));
for(const q of bank)grouped.get("기출 응용 · "+q.level).push(["self",q.question,q.answer+" — "+q.explanation]);
plantBank.units.push(...[...grouped].map(([title,entries])=>[title,"식물보전학 기말",entries]));

function mergePracticeDecks(existing,groups,units,plantId,plantName,seed){
  const normalize=s=>String(s??"").normalize("NFC").trim();
  const recognized=d=>/^기출 응용\s*·\s*(하|중|상)(?:\s*·\s*.+)?$/.test(normalize(d.title))&&(
    ["식물보전학 기말","식물보전학 기말 예상문제"].includes(normalize(d.source))||
    groups.some(g=>g.id===d.group&&(g.id===plantId||g.name===plantName))
  );
  const legacy=existing.filter(d=>recognized(d)&&!units.has(normalize(d.title)));
  const existingPractice=existing.filter(recognized);
  if(!legacy.length&&!seed&&existingPractice.length===new Set(existingPractice.map(d=>normalize(d.title))).size)return {decks:existing,changed:false};
  let group=groups.find(g=>g.id===plantId||g.name===plantName);
  if(!group&&!existingPractice.length)return {decks:existing,changed:false};
  if(!group){group={id:plantId,name:plantName};groups.push(group)}
  const first=existing.findIndex(recognized);
  const rest=existing.filter(d=>!recognized(d));
  const merged=[];
  for(const [title,entries] of units){
    const level=title.split(" · ")[1];
    const old=existingPractice.filter(d=>normalize(d.title).match(/^기출 응용\s*·\s*(하|중|상)/)?.[1]===level);
    const cards=[],lookup=new Map(),mastered=new Set();
    for(const entry of entries){const card=makeCard(...entry);lookup.set(normalize(card.question),cards.length);cards.push(card)}
    for(const d of old){
      const done=new Set(d.mastered||[]);
      (d.cards||[]).forEach((card,i)=>{
        const key=normalize(card.question);
        if(!lookup.has(key)){lookup.set(key,cards.length);cards.push(card)}
        if(done.has(i))mastered.add(lookup.get(key))
      });
    }
    merged.push({title,source:"식물보전학 기말",group:group.id,cards,mastered:[...mastered].sort((a,b)=>a-b)});
  }
  rest.splice(first<0?rest.length:first,0,...merged);
  return {decks:rest,changed:true};
}
let practiceSeed=true;
try{practiceSeed=localStorage.getItem(storageKey+"-plant-difficulty-v2")!=="1"}catch{}
const migrationResult=mergePracticeDecks(decks,studyGroups,grouped,plantBank.id,plantBank.name,practiceSeed);
if(migrationResult.changed){decks=migrationResult.decks;save();renderDesks()}
try{if(migrationResult.changed||studyGroups.some(g=>g.id===plantBank.id||g.name===plantBank.name))localStorage.setItem(storageKey+"-plant-difficulty-v2","1")}catch{}
fastChoices.plant.push(...bank.filter(q=>q.options).map(q=>({question:q.question,answer:q.answer,options:q.options,explanation:q.explanation,guide:q.guide})));
})();