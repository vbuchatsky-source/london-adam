const $=s=>document.querySelector(s),T="<span class='todo'>למלא</span>";
const TABS=[["info","🇬🇧","לונדון"],["trip","🧳","טיול"],["spots","📸","ספוטים"],["fly","✈️","טיסות"],["routes","🗺️","מסלול"]];
const tel=(n,l)=>`<a class="btn" href="tel:${n.replace(/[^+\d*]/g,'')}">📞 ${l||n}</a>`;
const pr=g=>"£"+g+" ≈ "+Math.round(g*GBP_ILS).toLocaleString("en-US")+" ₪";
const TRIP_START=new Date("2027-05-22T21:45:00+03:00");
const goRoute=id=>{RT=Math.max(0,ROUTES.findIndex(r=>r.id==id));localStorage.setItem("lon-rt",RT);go("routes")};
const day=(t,body,rid)=>`<div class="box"><h2>${t}</h2><p>${body}</p>${rid?`<button type="button" class="btn alt" onclick="goRoute('${rid}')">🗺️ למסלול ביום הזה</button>`:""}</div>`;
const V={
trip:()=>`<div class="box"><h2>הטיול</h2><p>✈️ <b>22.05.2027</b> → 🏠 <b>26.05.2027</b> (5 ימים)</p><p>🎉 בר מצווה של אדם · לונדון</p><p>👨‍👩‍👦‍👦 ויטאלי, יעל, ליובוב (סבתא), אדם (13), טום (11)</p><p id="cd"></p></div>
<div class="box"><h2>✅ משימות לפני הטיסה ורשימת ציוד</h2><button class="btn" onclick="go('pack')">לרשימה</button></div>
${V.aptBox()}
${day("שבת 22.05 · יוצאים לבריטניה",`🛫 המראה מנתב״ג <b>21:45</b> (טיסה W9 5622) → 🛬 נחיתה בגטוויק <b>01:05</b> בלילה, כבר ביום ראשון.<br>🚆 לדירה בקלרקנוול (Farringdon): Thameslink ישירה מ־Gatwick ל־St Pancras International (~45 דק׳, בדקו שיש שירות בשעה הזאת) או מונית/הסעה ל־5 נוסעים מוזמנת מראש.`,"arr")}
${day("ראשון 23.05 · Adrenaline Alley (קורבי)",`🛌 בוקר רגוע אחרי הטיסה.<br>🛹 אחר הצהריים: <b>Adrenaline Alley</b> – הסקייטפארק המקורה הגדול באירופה. <b>פתוח רק חמישי–ראשון</b> בתקופת לימודים. סשן ערב 16:00–20:30: ${pr(21.95)} לילד · השכרת קורקינט + קסדה + מגנים (£9+£5+£4) ${pr(18)} · צופה ${pr(2.95)}.<br>🚆 רכבת ישירה מ־St Pancras לקורבי (~1 שע׳ 10 דק׳). כדאי להזמין סשן והשכרת ציוד מראש.`,"sun")}
${day("שני 24.05 · הארי פוטר",`⚡ <b>Warner Bros. Studio Tour</b> – רכבת מ־Euston ל־Watford Junction (~20 דק׳) ושם שאטל חינם. כרטיס משפחתי (2+2 + מבוגר נוסף) ≈ 1,090 ₪ – חובה להזמין מראש לשעה מסוימת.<br>🎭 אחה״צ/ערב: קובנט גארדן, לסטר סקוור (חנות לגו ו־M&M's), סוהו ורחוב אוקספורד.`,"mon")}
${day("שלישי 25.05 · לונדון הקלאסית",`🏛️ המוזיאון הבריטי (כ-20 דק׳ הליכה מהדירה, כניסה חינם!) · 🕰️ ביג בן ווסטמינסטר · 🎡 London Eye · 👑 ארמון בקינגהאם · 🌇 תצפית Sky Garden (חינם בהזמנה מראש) / 🌉 טאואר ברידג׳ / 🍴 Borough Market.<br>🛴 גיבוי סקייטפארק בתוך לונדון: <b>BaySixty6</b> (מקורה מתחת לגשר Westway, ליד Ladbroke Grove).`,"tue")}
${day("רביעי 26.05 · חוזרים הביתה",`🥐 ארוחת בוקר בדירה, צ׳ק־אאוט עד 10:00 ויציאה.<br>🚆 מ־St Pancras ל־Luton Airport Parkway (Thameslink) ואז שאטל DART לטרמינל (~45 דק׳ בסך הכול).<br>🛫 טיסה W9 5303 ב-<b>14:25</b> מלוטון (LTN) → נחיתה בנתב״ג 21:35.`,"wed")}
<div class="box"><h2>💷 כרטיסים ועלויות (הערכה)</h2><p>שער לחישוב: £1 ≈ 4.30 ₪ (מחשבון בלשונית "לונדון").</p>
<p>🛂 UK ETA: ${pr(20)} לאדם · ${pr(100)} לכל ה-5. <a href="https://www.gov.uk/eta/apply" target="_blank" rel="noopener">gov.uk/eta/apply</a></p>
<p>🛹 Adrenaline Alley (ילד): סשן ${pr(21.95)} + השכרה ${pr(18)} + צופה ${pr(2.95)}. <a href="https://www.adrenalinealley.co.uk/sessions-times-and-prices/" target="_blank" rel="noopener">מחירים והזמנה</a></p>
<p>⚡ Warner Bros. Studio Tour: כרטיס משפחתי ≈ 1,090 ₪. <a href="https://www.wbstudiotour.co.uk/" target="_blank" rel="noopener">הזמנה באתר</a></p>
<p>🏠 הדירה Mulberry Flat 4: ₪6,187 ל-4 לילות · הסבתא 1/3 · המשפחה 2/3 ≈ ₪4,125</p>
<p>🏛️ המוזיאון הבריטי: חינם · 🌇 Sky Garden: חינם בהזמנה מראש</p>
<p class="sub">המחירים הם הערכה לפי האתרים הרשמיים – בדקו מחיר סופי לתאריך לפני ההזמנה.</p></div>`,
aptBox:()=>`<div class="box hotel"><h2>🏠 הדירה · Mulberry Flat 4 by City Living London</h2><p>21 Bowling Green Lane, London EC1R 0BD<br>📍 קלרקנוול / Farringdon · כ-5 דק׳ הליכה מתחנת Farringdon · כ-15 דק׳ הליכה מ־Angel<br>🛏️ 2 חדרי שינה · 2 חדרי רחצה · קומה 2 · 71 מ״ר</p>
<p>🔑 צ׳ק־אין: שבת 22.05.2027 מ־15:00, כניסה עצמית עם קודים דיגיטליים (ההוראות והקודים נשלחים במייל כ-3 ימים לפני, ~19.05)<br>🧳 צ׳ק־אאוט: רביעי 26.05.2027 עד 10:00<br>💳 הוזמן דרך Booking.com · ביטול חינם עד 8.05.2027<br>💷 ₪6,187 ל-4 לילות (הסבתא משלמת 1/3, המשפחה 2/3 ≈ ₪4,125)</p>
<p class="sub">⚠️ מגיעים בסביבות 03:00 בלילה שבין 22 ל-23.05 – צריך לעדכן את המארח על שעת ההגעה. המארח לא זמין אחרי 22:00, אז שומרים את הקודים לפני הטיסה. אין וילונות האפלה – כדאי אטמי אוזניים ומסכות עיניים.</p>
<a class="btn big" href="${APT_NAV}" target="_blank" rel="noopener">🧭 נווט לדירה</a><a class="btn alt" href="https://waze.com/ul?ll=${APT.lat},${APT.lng}&navigate=yes" target="_blank" rel="noopener">Waze</a></div>`,
fly:()=>V.flySec()+V.ppSec(),
flySec:()=>`<div class="box bpbox" id="bpwrap" hidden></div>
<div class="box"><h2>✈️ Wizz Air · טיסות לונדון</h2><p>5 נוסעים: ויטאלי, יעל, ליובוב, אדם וטום. פרטי ההזמנה וכרטיסי העלייה יתווספו לכספת המוצפנת דרך הבוט.</p><a class="btn alt" href="https://www.wizzair.com/" target="_blank" rel="noopener">אתר Wizz Air</a></div>
<div class="box"><h2>הלוך – שבת 22.05.2027</h2><p><b>W9 5622</b><br>🛫 21:45 נתב״ג (TLV)<br>🛬 01:05 (ביום ראשון 23.05) גטוויק (LGW), לונדון – שעון מקומי<br>⏱️ 5 שעות ו־20 דקות</p></div>
<div class="box"><h2>חזור – רביעי 26.05.2027</h2><p><b>W9 5303</b><br>🛫 14:25 לוטון (LTN), לונדון<br>🛬 21:35 נתב״ג (TLV) – שעון ישראל<br>⏱️ 5 שעות ו־10 דקות</p></div>
<div class="ok">✅ צ׳ק־אין אונליין חינמי נפתח <b>24 שעות</b> לפני כל טיסה:<br>הלוך – 21.05.2027 ב־21:45<br>חזור – 25.05.2027 ב־14:25</div>
<div class="box"><h2>🧳 כבודה</h2><p>לכל נוסע: <b>תיק גב אחד מתחת למושב בלבד</b> – <span dir="ltr">40 × 30 × 20</span> ס״מ, עד 10 ק״ג. אין כבודה נוספת כלולה בכרטיס.</p><p class="sub">לכן אורזים קל, ואת הקורקינט והציוד לסקייטפארק שוכרים במקום (Adrenaline Alley).</p></div>
<div class="box"><h2>🛂 אישור כניסה לבריטניה (UK ETA)</h2><p>צריך אישור ETA אלקטרוני לכל אחד מה-5, לפני הטיסה: ${pr(20)} לאדם.</p><a class="btn alt" href="https://www.gov.uk/eta/apply" target="_blank" rel="noopener">gov.uk/eta/apply</a></div>
<div class="box"><h2>🚆 מהנמלים ללונדון</h2><p><b>גטוויק → דירה:</b> Thameslink ישירה ל־St Pancras (~45 דק׳), או מונית/הסעה מוזמנת מראש בלילה.<br><b>דירה → לוטון:</b> Thameslink מ־St Pancras ל־Luton Airport Parkway, ואז שאטל DART לטרמינל (~45 דק׳ בסך הכול).</p></div>`,
ppSec:()=>`<div class="box"><h2>🔐 כספת מסמכים (מוצפנת)</h2><div id="vault"></div></div>`,
skateSec:()=>`<div class="box"><h2>🛹 Adrenaline Alley · קורבי</h2><p>הסקייטפארק המקורה הגדול באירופה, ביום <b>ראשון 23.05</b>.<br>🕐 סשן ערב 16:00–20:30 (או כל היום 12:00–20:30)<br>💷 ילד: ${pr(21.95)} · צופה: ${pr(2.95)}<br>🛴 השכרה: קורקינט £9 + קסדה £5 + מגנים £4 = ${pr(18)}<br>📅 פתוח <b>חמישי–ראשון</b> בתקופת לימודים; <b>סגור בשני ושלישי (24–25.05)</b><br>🚆 רכבת ישירה מ־St Pancras (~1 שע׳ 10 דק׳)</p>
<a class="btn" href="${nav(SKATE,"transit")}" target="_blank" rel="noopener">🧭 ניווט (תחבורה ציבורית)</a><a class="btn alt" href="https://www.adrenalinealley.co.uk/sessions-times-and-prices/" target="_blank" rel="noopener">🌐 הזמנת סשן והשכרה</a>
<p class="sub">ביום שלישי 25.05 אפשר BaySixty6 בלונדון (מקורה מתחת לגשר, ליד Ladbroke Grove): <a href="https://www.baysixty6.com/" target="_blank" rel="noopener">baysixty6.com</a>. סקייטפארק מקורה נוסף: <a href="https://thexc.co.uk/skate/" target="_blank" rel="noopener">The XC</a> בהמל המפסטד – אין שם השכרת ציוד.</p></div>`,
ins:()=>`<div class="box"><h2>🛡️ ביטוח נסיעות</h2><p>⏳ <b>לא לשכוח להסדיר לפני הטיסה</b>: ביטוח נסיעות ל־22–26.05.2027 לכל ה-5, עם <b>הרחבה לספורט אתגרי</b> (סקייטפארק / קורקינט) לאדם ולטום.</p><p>🌐 כדאי לקבל את האישור גם באנגלית (PDF).</p><p class="sub">פרטי הפוליסה ומספרי החירום של חברת הביטוח יתווספו לכאן דרך הבוט אחרי הרכישה.</p></div>`,
routes:()=>routesView(),
fam:()=>famView(),spots:()=>spotsView(),
info:()=>`<div class="box"><h2>🚨 חירום בבריטניה</h2><p>🚓🚑🚒 <b>999</b> – משטרה, אמבולנס, כיבוי אש<br>🏥 <b>111</b> – NHS, רפואה לא דחופה<br>👮 <b>101</b> – משטרה, לא דחוף</p>${tel("999","999 – חירום")}${tel("111","111 – NHS")}${tel("101","101 – משטרה לא דחופה")}</div>
<div class="box"><h2>🌤️ מזג אוויר – לונדון</h2><div id="wx">טוען…</div><p class="sub">במאי בדרך כלל כ-13–19°C עם סיכוי לגשם קל – לבוש בשכבות ומעיל גשם קל.</p></div>
<div class="box"><h2>🇮🇱 שגרירות ישראל בלונדון</h2><p>2 Palace Green, Kensington, London W8 4QB</p>${tel("+442079579500","📞 +44 20 7957 9500")}<a class="btn alt" href="https://www.google.com/maps/dir/?api=1&destination=2+Palace+Green,+London+W8+4QB,+UK" target="_blank" rel="noopener">🧭 ניווט לשגרירות</a><a class="btn alt" href="https://embassies.gov.il/london" target="_blank" rel="noopener">אתר השגרירות</a></div>
<div class="box"><h2>ℹ️ מידע שימושי</h2><p>🚇 <b>תחבורה:</b> Contactless (כרטיס אשראי / Apple Pay / Google Pay) – יש תקרה יומית אוטומטית. אפשר גם Oyster. לילדים בני 11–15 כדאי לבקש <b>Young Visitor Discount</b> בתחנה.<br>🔌 <b>שקע חשמל:</b> Type G (3 פינים) – להביא מתאמים!<br>🚦 <b>בכביש:</b> מסתכלים קודם <b>ימינה</b>.<br>💷 <b>מטבע:</b> ליש״ט (£). ההמרה בממיר למעלה (£1 ≈ 4.30 ₪).</p></div>`,
};

const enc=new TextEncoder(),dec=new TextDecoder();
// ---------- encrypted vault ----------
let VK=null;const b64=x=>Uint8Array.from(atob(x),c=>c.charCodeAt(0));
async function vdec(k,id){const u=new Uint8Array(await (await fetch("sec/"+id+".bin")).arrayBuffer());return crypto.subtle.decrypt({name:"AES-GCM",iv:u.slice(0,12)},k,u.slice(12))}
async function vUnlock(pin){const m=await (await fetch("sec/meta.json")).json();const b=await crypto.subtle.importKey("raw",enc.encode(pin),"PBKDF2",false,["deriveKey"]);const k=await crypto.subtle.deriveKey({name:"PBKDF2",salt:b64(m.salt),iterations:m.iter,hash:"SHA-256"},b,{name:"AES-GCM",length:256},false,["decrypt"]);await vdec(k,"info");VK=k}
function bpZoom(root){(root||document).querySelectorAll(".bp img").forEach(img=>img.onclick=()=>{const z=document.createElement("div");z.id="bpz";z.innerHTML=`<img src="${img.src}" alt="">`;z.onclick=()=>z.remove();document.body.appendChild(z)})}
function bpCardsHtml(info,pref){return (info.boarding||[]).map(p=>`<div class="pp bp"><h3>🎫 ${p.n}${p.seat?" · "+p.seat:""}</h3><img id="${pref}${p.f}" alt="כרטיס עלייה"></div>`).join("")}
let VR=null;async function vaultReady(){if(VR===null){try{VR=(await fetch("sec/meta.json",{method:"HEAD",cache:"no-store"})).ok}catch(e){VR=false}}return VR}
async function vault(){const el=$("#vault");if(!el)return;if(!(await vaultReady())){el.innerHTML='<p>📂 הכספת ריקה כרגע. המסמכים של לונדון (כרטיסי עלייה, דרכונים, אישורי ETA, אישורי הזמנה) יתווספו לכאן מוצפנים דרך הבוט.</p><p class="sub">אותה כספת מוצפנת בסיסמה כמו בטיולים הקודמים – שום מסמך פרטי לא נשמר בגלוי באתר.</p>';return}if(!VK){el.innerHTML=`<p class="sub">הזינו את קוד הכספת. אפשר גם ללחוץ על הכפתור האדום למעלה.</p><input id="vpw" type="password" inputmode="numeric" placeholder="סיסמה" autocomplete="off"><button class="btn" id="vgo">🔓 פתיחה</button><p class="sub" id="vmsg"></p>`;
const go=async()=>{$("#vmsg").textContent="מפענח… (כמה שניות)";try{await vUnlock($("#vpw").value);vault();bpShow()}catch(e){$("#vmsg").textContent="סיסמה שגויה"}};
$("#vgo").onclick=go;$("#vpw").onkeydown=e=>{if(e.key=="Enter")go()};return}
const info=JSON.parse(dec.decode(await vdec(VK,"info")));
const people=info.people.map(p=>`<div class="pp"><h3>${p.n}</h3>${p.exp?`<p>תוקף: <b>${p.exp.split("-").reverse().join("/")}</b></p>${new Date(p.exp)<new Date("2027-11-26")?'<div class="warn">⚠️ הדרכון בתוקף פחות מ-6 חודשים מיום החזרה (26.5.2027) – לבדוק מול דרישות הכניסה לבריטניה ול־Wizz Air, ולשקול חידוש.</div>':""}`:""}<img id="im-${p.f}" alt=""></div>`).join("");
const bps=bpCardsHtml(info,"im-");
el.innerHTML=(bps?`<h2>כרטיסי עלייה · W9 5622 / W9 5303</h2><p class="sub">לחצו על כרטיס כדי להגדיל את הברקוד לסריקה</p>`+bps:"")+people+`<button class="btn alt" id="vlock">🔒 נעילה</button>`;
$("#vlock").onclick=()=>{VK=null;vault()};
for(const p of (info.boarding||[]).concat(info.people)){const d=await vdec(VK,p.f);const im=$("#im-"+p.f);if(im)im.src=URL.createObjectURL(new Blob([d],{type:"image/jpeg"}))}
bpZoom(el)}
function bpOpen(){if(VK){bpShow();return}let d=$("#bpmodal");if(d)d.remove();d=document.createElement("div");d.id="bpmodal";
d.innerHTML=`<div class="bpm"><h2>🎫 כרטיסי עלייה</h2><p class="sub">הזינו את הקוד של הכספת (קוד הכספת)</p><input id="bppin" type="password" inputmode="numeric" placeholder="סיסמה" autocomplete="off"><button class="btn" id="bpgo">🔓 פתיחה</button><p class="sub" id="bpmsg"></p><button type="button" class="btn alt" id="bpcx">סגירה</button></div>`;
document.body.appendChild(d);const go=async()=>{$("#bpmsg").textContent="מפענח… (כמה שניות)";try{await vUnlock($("#bppin").value);d.remove();vault();bpShow()}catch(e){$("#bpmsg").textContent="סיסמה שגויה"}};
$("#bpgo").onclick=go;$("#bppin").onkeydown=e=>{if(e.key=="Enter")go()};$("#bpcx").onclick=()=>d.remove();d.addEventListener("click",e=>{if(e.target===d)d.remove()});$("#bppin").focus()}
async function bpShow(){if(!VK){bpOpen();return}let d=$("#bpmodal");if(d)d.remove();d=document.createElement("div");d.id="bpmodal";
d.innerHTML=`<div class="bpm"><h2>🎫 כרטיסי עלייה · W9 5622 / W9 5303</h2><p class="sub">לחצו על כרטיס כדי להגדיל את הברקוד לסריקה</p><div id="bpards">טוען…</div><button type="button" class="btn alt" id="bpcx">סגירה</button></div>`;
document.body.appendChild(d);const info=JSON.parse(dec.decode(await vdec(VK,"info")));const el=$("#bpards");
el.innerHTML=bpCardsHtml(info,"bm-")||"<p>אין כרטיסי עלייה בכספת</p>";
for(const p of info.boarding||[]){const data=await vdec(VK,p.f);const im=$("#bm-"+p.f);if(im)im.src=URL.createObjectURL(new Blob([data],{type:"image/jpeg"}))}
bpZoom(el);$("#bpcx").onclick=()=>d.remove();d.addEventListener("click",e=>{if(e.target===d)d.remove()})}


async function bpInit(){const w=$("#bpwrap");if(!w)return;if(!(await vaultReady()))return;w.hidden=false;w.innerHTML='<button type="button" class="btn bpbtn" id="bpopen">🎫 כרטיסי עלייה – ברקודים</button><p class="sub">לחצו כאן, הזינו את קוד הכספת, והברקודים יופיעו מיד</p>';$("#bpopen").onclick=bpOpen}

// ---------- weather ----------
const WI=c=>c==0?"☀️":c<3?"🌤️":c<4?"☁️":c<50?"🌫️":c<70?"🌧️":c<80?"🌨️":"⛈️";
const WXURL="https://api.open-meteo.com/v1/forecast?latitude=51.5074&longitude=-0.1278&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&hourly=temperature_2m,weather_code,precipitation_probability&timezone=Europe%2FLondon&forecast_days=16";
async function wx(){const el=$("#wx");if(!el)return;try{const r=await fetch(WXURL);const d=await r.json();localStorage.lonWx=JSON.stringify(d);showWx(d)}catch(e){if(localStorage.lonWx)showWx(JSON.parse(localStorage.lonWx),1);else el.textContent="אין חיבור"}}
function showWx(d,off,sel){
  const el=$("#wx");if(!el||!d||!d.daily)return;
  const days=d.daily.time,today=new Date().toLocaleDateString("en-CA",{timeZone:"Europe/London"});
  if(!sel)sel=days.includes(today)?today:(days.find(t=>t>="2027-05-22"&&t<="2027-05-26")||days[0]);
  const chips=days.map((t,i)=>`<button type="button" class="wxc${t>="2027-05-22"&&t<="2027-05-26"?" trip":""}${t===sel?" on":""}" data-day="${t}">${t.slice(8)}/${t.slice(5,7)}<br>${WI(d.daily.weather_code[i])}<br>${Math.round(d.daily.temperature_2m_max[i])}°/${Math.round(d.daily.temperature_2m_min[i])}°<br><small>💧${d.daily.precipitation_probability_max[i]}%</small></button>`).join("");
  const h=d.hourly,idx=[];
  if(h&&h.time)for(let i=0;i<h.time.length;i++)if(h.time[i].startsWith(sel))idx.push(i);
  let hourly=`<p class="sub">אין תחזית שעתית ליום הזה</p>`;
  if(idx.length){
    const temps=idx.map(i=>h.temperature_2m[i]),min=Math.min(...temps),max=Math.max(...temps),span=Math.max(1,max-min);
    const bars=idx.map(i=>{
      const t=h.temperature_2m[i],pct=18+Math.round(((t-min)/span)*72),rain=h.precipitation_probability?h.precipitation_probability[i]:null;
      return `<div class="wxh"><span class="wxbar" style="height:${pct}px"></span><b>${Math.round(t)}°</b><span>${WI(h.weather_code[i])}</span><span class="wh">${h.time[i].slice(11,13)}:00</span>${rain!=null?`<small>💧${rain}%</small>`:""}</div>`;
    }).join("");
    hourly=`<p class="wxdayt">לפי שעה · ${sel.slice(8)}/${sel.slice(5,7)}</p><div class="wxrow">${bars}</div>`;
  }
  el.innerHTML=`<p>עכשיו: ${WI(d.current.weather_code)} <b>${Math.round(d.current.temperature_2m)}°</b>${off?" (נתון שמור)":""}</p><div class="wxchips">${chips}</div>`+hourly;
  el.querySelectorAll("[data-day]").forEach(b=>b.onclick=()=>showWx(d,off,b.dataset.day));
}


// ---------- currency calculator ----------
// Fallback rates: 1 GBP = 4.30 ILS (default per trip plan); live rates from open.er-api.com override them
const FX_CUR=[["GBP","£","לירה שטרלינג"],["ILS","₪","שקל"],["USD","$","דולר"],["EUR","€","יורו"]];
const FX_FALLBACK={USD:1,EUR:0.87,GBP:0.7465,ILS:3.21};
const FXURL="https://open.er-api.com/v6/latest/USD";
let FX=null,fxLock=0;
const fxFmt=n=>{if(!isFinite(n))return"";const r=Math.round(n*100)/100;return Math.abs(r-Math.round(r))<1e-9?String(Math.round(r)):r.toFixed(2)};
const fxWhen=d=>d.toLocaleDateString("he-IL",{timeZone:"Asia/Jerusalem",day:"2-digit",month:"2-digit",year:"numeric"});
function fxView(){return `<div class="box" id="fxbox"><h2>💱 מחשבון מטבע</h2>
<div class="fxrows">${FX_CUR.map(([c,s,n])=>`<label class="fxrow"><span class="fxn">${n} <small>${s}</small></span><input id="fx-${c}" type="text" inputmode="decimal" enterkeyhint="done" dir="ltr" placeholder="0" autocomplete="off"></label>`).join("")}</div>
<p class="sub" id="fxmeta">טוען שערים…</p></div>`}
function fxApply(rates,when,src){
  FX={USD:1,EUR:+rates.EUR,GBP:+rates.GBP,ILS:+rates.ILS};
  const el=$("#fxmeta");if(!el)return;
  const note=src=="live"?"":src=="cache"?" (שמורים)":" (שערים שמורים מראש)";
  el.textContent=`שערים מעודכנים ל-${when}${note} · £1 ≈ ${fxFmt(FX.ILS/FX.GBP)} ₪`;
}
function fxRecalc(from){
  if(!FX||fxLock)return;
  const inp=$(`#fx-${from}`);if(!inp)return;
  const raw=String(inp.value).replace(/,/g,".").replace(/[^\d.]/g,"");
  if(raw===""||raw==="."){fxLock=1;FX_CUR.forEach(([c])=>{if(c!=from){const i=$(`#fx-${c}`);if(i)i.value=""}});fxLock=0;return}
  const v=parseFloat(raw);if(!isFinite(v))return;
  const usd=v/FX[from];
  fxLock=1;
  FX_CUR.forEach(([c])=>{if(c==from)return;const i=$(`#fx-${c}`);if(i)i.value=fxFmt(usd*FX[c])});
  fxLock=0;
}
async function fxInit(){
  if(!$("#fxbox"))return;
  let cached=null;try{cached=JSON.parse(localStorage["london-fx"]||"null")}catch(e){}
  if(cached&&cached.rates&&cached.rates.GBP&&cached.rates.ILS)fxApply(cached.rates,cached.when,"cache");
  else fxApply(FX_FALLBACK,"13.12.2026","fallback");
  FX_CUR.forEach(([c])=>{const i=$(`#fx-${c}`);if(!i)return;i.oninput=()=>fxRecalc(c);i.onfocus=()=>i.select()});
  try{
    const d=await(await fetch(FXURL,{cache:"no-store"})).json();
    if(d&&d.result=="success"&&d.rates&&d.rates.GBP&&d.rates.ILS&&d.rates.EUR){
      const rates={USD:1,EUR:d.rates.EUR,GBP:d.rates.GBP,ILS:d.rates.ILS};
      const when=fxWhen(new Date((d.time_last_update_unix||0)*1000));
      localStorage["london-fx"]=JSON.stringify({rates,when});
      fxApply(rates,when,"live");
      const filled=FX_CUR.find(([c])=>{const i=$(`#fx-${c}`);return i&&i.value});
      if(filled)fxRecalc(filled[0]);
    }
  }catch(e){}
}

// ---------- photo spots ----------
const PHOTO_SPOTS=()=>PLACES.map((p,i)=>({p,i})).filter(x=>x.p.k=="photo");
const SPOT_AREAS=[["city","🏙️ הסיטי"],["westm","🕰️ ווסטמינסטר"],["south","🌊 הגדה הדרומית"],["west","🎨 ווסט אנד ומערב לונדון"],["north","🎸 צפון לונדון"],["east","🧱 מזרח לונדון וגריניץ׳"]];
let SPOT_AREA=localStorage.getItem("lon-spot-area")||"all";
// deleted spots (per phone), stored by spot id
const spotDelLoad=()=>{try{const a=JSON.parse(localStorage.getItem("lon-spots-del")||"[]");return Array.isArray(a)?a.filter(x=>typeof x=="string"):[]}catch(e){return[]}};
const spotDelSave=a=>{try{localStorage.setItem("lon-spots-del",JSON.stringify([...new Set(a)]))}catch(e){}};
const spotIsDeleted=p=>!!p&&p.k=="photo"&&spotDelLoad().includes(p.sid);
// remaining spots in display order (by area), with stable global running numbers
function spotOrdered(){const S=PHOTO_SPOTS(),del=spotDelLoad(),out=[];
  for(const [k] of SPOT_AREAS)for(const x of S)if(x.p.area==k&&!del.includes(x.p.sid))out.push({...x,num:out.length+1});
  for(const x of S)if(!SPOT_AREAS.some(([k])=>k==x.p.area)&&!del.includes(x.p.sid))out.push({...x,num:out.length+1});
  return out}
function spotDeletedList(){const del=spotDelLoad();return PHOTO_SPOTS().filter(x=>del.includes(x.p.sid))}
function spotCard(p,i,k){const ph=photosOf(i)[0];
  return `<article class="spot" data-sid="${esc(p.sid)}"><img class="spotimg" src="${p.img}" loading="lazy" decoding="async" alt="${esc(p.n)}" data-i="${i}">
<div class="spotb"><h3><span class="num">${k}</span> ${p.n.replace("📸 ","")}</h3><p class="spote" dir="ltr">${esc(p.e)}</p><p class="spottip">💡 ${esc(p.tip)}</p>
<div class="spotbtns"><a class="btn" href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=walking" target="_blank" rel="noopener">🧭 נווט</a><button type="button" class="btn alt spotdel" data-sid="${esc(p.sid)}">🗑️ מחק</button></div>
${ph?`<p class="spotcr">📷 <a href="${ph[2]}" target="_blank" rel="noopener">${esc(ph[1])}</a></p>`:""}</div></article>`}
function spotRestoreBox(){const D=spotDeletedList();if(!D.length)return"";
  return `<details class="more spotrestore"${localStorage.getItem("lon-spots-restore-open")=="1"?" open":""}><summary>🔄 שחזר ספוטים שנמחקו (${D.length})</summary>
${D.map(({p})=>`<div class="sdelrow"><span>📸 ${esc(p.n.replace("📸 ",""))}</span><button type="button" class="btn alt spotres" data-sid="${esc(p.sid)}">↩️ שחזר</button></div>`).join("")}
<button type="button" class="btn" id="spotresall">🔄 שחזר את כל הספוטים שנמחקו</button></details>`}
function spotsView(){const O=spotOrdered();
  const chips=`<div class="rchips spotchips"><button data-a="all" class="${SPOT_AREA=="all"?"on":""}">הכול (${O.length})</button>`+SPOT_AREAS.map(([k,l])=>`<button data-a="${k}" class="${SPOT_AREA==k?"on":""}">${l} (${O.filter(x=>x.p.area==k).length})</button>`).join("")+"</div>";
  let body="";
  for(const [k,l] of SPOT_AREAS){if(SPOT_AREA!="all"&&SPOT_AREA!=k)continue;const L=O.filter(x=>x.p.area==k);if(!L.length)continue;
    body+=`<h2 class="spotarea">${l}</h2>`+L.map(({p,i,num})=>spotCard(p,i,num)).join("")}
  if(!O.length)body=`<div class="box"><p>כל הספוטים נמחקו. אפשר לשחזר אותם למטה.</p></div>`;
  else if(SPOT_AREA!="all"&&!O.some(x=>x.p.area==SPOT_AREA))body=`<div class="box"><p>כל הספוטים באזור הזה נמחקו.</p></div>`;
  return `<div class="box spotshead"><h2>📸 ספוטים לצילום בלונדון</h2><p class="sub">${O.length} נקודות צילום, מסודרות לפי אזור כדי לתכנן מסלול. בכל נקודה – תמונה שמראה איך הצילום מהמקום הזה יוצא, טיפ איפה לעמוד ומתי, וכפתור ניווט.</p>
<p class="sub">אפשר למחוק ספוט שלא מעניין אתכם (🗑️ מחק) – המספור של שאר הספוטים מתעדכן אוטומטית, ואפשר לשחזר ספוטים שנמחקו. הבחירה נשמרת בטלפון הזה.</p>
<p class="sub">כולל 5 הספוטים ממדריך הטיקטוק של thevisuallife. הספוטים שנשארו מופיעים גם במפה של "איפה כולם" (בלשונית "לונדון") עם סימון 📸.</p></div>`+chips+body+spotRestoreBox()}
function spotsRerender(){const y=scrollY,d=document.querySelector(".spotrestore");if(d)localStorage.setItem("lon-spots-restore-open",d.open?"1":"0");$("#main").innerHTML=spotsView();spotsInit();scrollTo(0,y)}
let SPOT_TOAST_T=null;
function spotToast(msg,undoSid){let t=$("#spottoast");if(t)t.remove();clearTimeout(SPOT_TOAST_T);
  t=document.createElement("div");t.id="spottoast";t.innerHTML=`<span>${esc(msg)}</span>`+(undoSid?`<button type="button" data-sid="${esc(undoSid)}">↩️ בטל</button>`:"");
  document.body.appendChild(t);
  const u=t.querySelector("button");if(u)u.onclick=()=>{spotDelSave(spotDelLoad().filter(x=>x!=undoSid));t.remove();if(location.hash=="#spots")spotsRerender()};
  SPOT_TOAST_T=setTimeout(()=>{const x=$("#spottoast");if(x)x.remove()},6000)}
function spotsInit(){
  document.querySelectorAll(".spotchips button").forEach(b=>b.onclick=()=>{SPOT_AREA=b.dataset.a;localStorage.setItem("lon-spot-area",SPOT_AREA);$("#main").innerHTML=spotsView();spotsInit();scrollTo(0,0)});
  document.querySelectorAll(".spotimg").forEach(im=>{im.onclick=()=>openLB(+im.dataset.i,0);im.onerror=()=>{im.style.display="none"}});
  document.querySelectorAll(".spotdel").forEach(b=>b.onclick=()=>{const sid=b.dataset.sid,p=PLACES.find(x=>x.sid==sid);if(!p)return;
    spotDelSave([...spotDelLoad(),sid]);spotsRerender();spotToast("נמחק: "+p.n.replace("📸 ",""),sid)});
  document.querySelectorAll(".spotres").forEach(b=>b.onclick=()=>{const sid=b.dataset.sid;spotDelSave(spotDelLoad().filter(x=>x!=sid));localStorage.setItem("lon-spots-restore-open","1");spotsRerender()});
  const all=$("#spotresall");if(all)all.onclick=()=>{spotDelSave([]);localStorage.setItem("lon-spots-restore-open","0");spotsRerender();spotToast("כל הספוטים שוחזרו")};
  const d=document.querySelector(".spotrestore");if(d)d.ontoggle=()=>localStorage.setItem("lon-spots-restore-open",d.open?"1":"0")}
function famCard(){return `<div class="box famcard"><h2>👨‍👩‍👦‍👦 איפה כולם · מפה ושיתוף מיקום</h2><p class="sub">מפת לונדון עם כל המקומות וספוטי הצילום 📸, ומיקום המשפחה בזמן אמת.</p><button type="button" class="btn" onclick="go('fam')">🗺️ פתיחת המפה ו"איפה כולם"</button></div>`}
// ---------- router ----------
const ALIAS={},TABK=["info","trip","spots","fam","fly","routes","ins","pack"];
function go(t){t=ALIAS[t]||t;if(!TABK.includes(t))t="info";if(typeof fsearchClose==="function")fsearchClose(true);if(typeof famToggleFull==="function")famToggleFull(false);document.body.classList.remove("fmap-on");location.hash=t;$("#main").innerHTML=V[t]();$("#tabs").innerHTML=TABS.map(([k,i,l])=>`<button class="${k==t||(t=="fam"&&k=="info")?'on':''}" data-t="${k}">${i}<br>${l}</button>`).join("");$("#tabs").querySelectorAll("button").forEach(b=>b.onclick=()=>go(b.dataset.t));scrollTo(0,0);
if(t=="info"){wx();fxInit()}
if(t=="spots")spotsInit()
if(t=="trip"){const ms=TRIP_START-new Date(),n=Math.ceil(ms/864e5);$("#cd").textContent=ms>0?`⏳ עוד ${n} ימים לטיסה`:""}
if(t=="fly"){vault();bpInit()}
if(t=="routes")routesInit()
if(t=="fam")famInit()
if(t=="pack")packInit()}
const _info=V.info;V.info=()=>V.aptBox()+fxView()+_info()+V.skateSec()+famCard()+`<div class="box"><h2>🛡️ ביטוח נסיעות</h2><button class="btn alt" onclick="go('ins')">מה צריך להסדיר</button></div>`;
V.pack=packView;
const JOINED=famJoinFromHash();
go(JOINED?"fam":location.hash.slice(1)||"info");
famPill();if(!fs.me)famPicker();famStart();
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>r.update());
