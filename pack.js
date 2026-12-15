const PACK_KEY="london-pack";
const PACK_DEF=[
  {id:"home",title:"📋 משימות לפני הטיסה",items:[
    {id:"pre-eta",t:"UK ETA לכל 5 הנוסעים (£20 ≈ 86 ₪ לאדם) – gov.uk/eta/apply"},
    {id:"pre-guilford-cancel",t:"לבטל את הזמנת הדירה הקודמת ב-Guilford St לפני 8.05.2027 (אם עוד לא בוטלה)"},
    {id:"pre-apt-confirm",t:"לאשר את פרטי ההזמנה של Mulberry Flat 4 דרך הקישור במייל של המארח – אחרי 8.05.2027 ועד ~15.05.2027"},
    {id:"pre-apt-arrival",t:"לעדכן את המארח על שעת ההגעה – בסביבות 03:00 בלילה שבין 22 ל-23.05"},
    {id:"pre-apt-codes",t:"לחכות לקודים ולהוראות הכניסה לדירה במייל (~19.05, 3 ימים לפני) ולשמור אותם לפני הטיסה – המארח לא זמין אחרי 22:00"},
    {id:"pre-hp",t:"להזמין כרטיסים להארי פוטר (Warner Bros. Studio Tour) מוקדם – שני 24.5"},
    {id:"pre-aa",t:"להזמין סשן + השכרת ציוד ב-Adrenaline Alley – ראשון 23.5"},
    {id:"pre-ins",t:"ביטוח נסיעות עם הרחבת ספורט אתגרי"},
    {id:"pre-sky",t:"להזמין כניסה חינם ל-Sky Garden (בהזמנה מראש)"},
    {id:"pre-taxi",t:"להזמין מונית/הסעה מגטוויק לדירה (נחיתה 01:05) או לבדוק רכבת לילה"},
    {id:"pre-ci1",t:"צ'ק-אין חינמי Wizz Air להלוך – נפתח 21.5 ב-21:45"},
    {id:"pre-ci2",t:"צ'ק-אין חינמי Wizz Air לחזור – נפתח 25.5 ב-14:25"}
  ]},
  {id:"docs",title:"📄 מסמכים",items:[
    {id:"docs-pp",t:"דרכונים ×5 (בתוקף)"},
    {id:"docs-eta",t:"אישורי ETA (צילום מסך / PDF)"},
    {id:"docs-fly",t:"כרטיסי טיסה W9 5622 / W9 5303"},
    {id:"docs-apt",t:"פרטי הדירה Mulberry Flat 4 (21 Bowling Green Lane) + קודי הכניסה"},
    {id:"docs-hp",t:"כרטיסי הארי פוטר ואישור סשן Adrenaline Alley"},
    {id:"docs-ins",t:"אישור ביטוח באנגלית (PDF)"},
    {id:"docs-card",t:"כרטיס אשראי Contactless + מעט מזומן"}
  ]},
  {id:"bag",title:"🎒 תיקי גב (40×30×20 ס״מ, עד 10 ק״ג לכל נוסע)",items:[
    {id:"bag-fit",t:"כל תיק נכנס מתחת למושב וקל מ-10 ק״ג"},
    {id:"bag-rent",t:"בלי קסדה וקורקינט – שוכרים ב-Adrenaline Alley"},
    {id:"bag-pack",t:"לארוז בקוביות/שקיות דחיסה כדי לחסוך מקום"}
  ]},
  {id:"clothes",title:"🧥 בגדים",items:[
    {id:"cl-layers",t:"ביגוד קל לשכבות"},
    {id:"cl-rain",t:"מעיל גשם קומפקטי"},
    {id:"cl-shoes",t:"נעלי הליכה נוחות"},
    {id:"cl-sport",t:"נעלי ספורט סגורות לסקייטפארק"},
    {id:"cl-socks",t:"גרביים ותחתונים"},
    {id:"cl-change",t:"בגדים להחלפה אחרי הסשן"}
  ]},
  {id:"elec",title:"🔌 אלקטרוניקה",items:[
    {id:"el-plug",t:"מתאמי חשמל בריטיים Type G (3 פינים)"},
    {id:"el-pb",t:"מטען נייד"},
    {id:"el-chg",t:"מטעני טלפון"},
    {id:"el-hp",t:"אוזניות"},
    {id:"el-sim",t:"חבילת גלישה / eSIM לבריטניה"}
  ]},
  {id:"health",title:"🧴 תרופות והיגיינה",items:[
    {id:"hl-med",t:"תרופות קבועות"},
    {id:"hl-pain",t:"משכך כאבים"},
    {id:"hl-plaster",t:"פלסטרים"},
    {id:"hl-earplugs",t:"אטמי אוזניים ומסכות עיניים (אין וילונות האפלה בדירה)"},
    {id:"hl-brush",t:"מברשות שיניים ומשחה (בנוזלים עד 100 מ״ל)"}
  ]}
];
const packEsc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function packLoad(){try{const s=JSON.parse(localStorage.getItem(PACK_KEY)||"{}");return{done:s.done||{},hide:s.hide||[],extra:s.extra||{}}}catch(e){return{done:{},hide:[],extra:{}}}}
function packSave(s){localStorage.setItem(PACK_KEY,JSON.stringify(s))}
function packItems(g,s){return g.items.filter(i=>!s.hide.includes(i.id)).concat(s.extra[g.id]||[])}
function packView(){
  const s=packLoad();
  let total=0,done=0;
  const groups=PACK_DEF.map(g=>{
    const items=packItems(g,s);
    total+=items.length;
    done+=items.filter(i=>s.done[i.id]).length;
    const rows=items.map(i=>`<div class="chk ${s.done[i.id]?"done":""}"><label><input type="checkbox" data-pack="toggle" data-id="${packEsc(i.id)}" ${s.done[i.id]?"checked":""}>${packEsc(i.t)}</label><button type="button" class="del" data-pack="del" data-g="${g.id}" data-id="${packEsc(i.id)}" aria-label="מחיקה">×</button></div>`).join("");
    return `<div class="box${g.id==="home"?" leave":""}" data-g="${g.id}"><h2>${g.title}</h2>${rows}<div class="padd"><input data-pack="add" data-g="${g.id}" placeholder="פריט נוסף…" maxlength="80"><button type="button" data-pack="addbtn" data-g="${g.id}">הוספה</button></div></div>`;
  }).join("");
  return `<div class="box"><h2>✅ רשימת ציוד</h2><p class="pksum">סומן <b>${done}</b> מתוך <b>${total}</b></p><p class="sub">סימונים נשמרים בטלפון הזה. אפשר להוסיף ולמחוק פריטים.</p></div>`+groups;
}
function packAdd(g,text){
  text=(text||"").trim();if(!text)return;
  const s=packLoad();
  const all=packItems(PACK_DEF.find(x=>x.id===g),s);
  if(all.some(i=>i.t===text))return;
  (s.extra[g]=s.extra[g]||[]).push({id:"c-"+Date.now(),t:text});
  packSave(s);packRedraw();
}

function packRedraw(){
  const y=scrollY;
  $("#main").innerHTML=packView();
  packInit();
  scrollTo(0,y);
}
function packInit(){
  $("#main").onclick=e=>{
    const b=e.target.closest("[data-pack]");if(!b)return;
    const act=b.dataset.pack,s=packLoad();
    if(act==="toggle"){s.done[b.dataset.id]=b.checked;packSave(s);b.closest(".chk").classList.toggle("done",b.checked);
      const all=PACK_DEF.flatMap(g=>packItems(g,s));const d=all.filter(i=>s.done[i.id]).length;const el=$(".pksum");if(el)el.innerHTML=`סומן <b>${d}</b> מתוך <b>${all.length}</b>`}
    if(act==="del"){e.preventDefault();e.stopPropagation();const id=b.dataset.id,g=b.dataset.g;if(PACK_DEF.some(x=>x.items.some(i=>i.id===id))){if(!s.hide.includes(id))s.hide.push(id)}else{s.extra[g]=(s.extra[g]||[]).filter(i=>i.id!==id)}delete s.done[id];packSave(s);packRedraw()}
    if(act==="addbtn"){const inp=$(`input[data-pack="add"][data-g="${b.dataset.g}"]`);packAdd(b.dataset.g,inp&&inp.value)}
  };
  $("#main").onkeydown=e=>{
    if(e.key!=="Enter")return;
    const inp=e.target.closest('input[data-pack="add"]');if(!inp)return;
    e.preventDefault();packAdd(inp.dataset.g,inp.value);
  };
}
