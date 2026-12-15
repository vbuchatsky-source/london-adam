// London trip places. Coordinates verified against OpenStreetMap/Nominatim; descriptions are summaries. Distances are approximate.
const APT={n:"Bloomsbury Apartment",e:"70 Guilford St, London WC1N 1DF",q:"70 Guilford St, London WC1N 1DF, UK",lat:51.52279,lng:-0.12343};
const APT_NAV="https://www.google.com/maps/dir/?api=1&destination=70+Guilford+St,+London+WC1N+1DF,+UK";
const SKATE={n:"Adrenaline Alley · סקייטפארק",e:"Adrenaline Alley · Priors Haw Road, Corby NN17 5JG",q:"Adrenaline Alley, Priors Haw Road, Corby NN17 5JG",lat:52.50181,lng:-0.64464};
const GBP_ILS=4.30;
const PLACES=[
{"n":"כיכר ראסל","e":"Russell Square","k":"a","ico":"🌳","d":"גן גדול ושקט בלב בלומסברי, כמה דקות הליכה מהדירה. תחנת הטיוב Russell Square (קו Piccadilly) נמצאת ממש לידו.","lat":51.52305,"lng":-0.12425,"q":"Russell Square, London"},
{"n":"המוזיאון הבריטי","e":"British Museum","k":"a","ico":"🏛️","d":"אחד המוזיאונים הגדולים בעולם – מומיות, אבן הרוזטה ופסלי הפרתנון. כניסה חינם (כ-10 דק׳ הליכה מהדירה). כדאי להגיע בבוקר ולהגביל ל־1.5–2 שעות עם הילדים.","lat":51.51931,"lng":-0.12671,"q":"British Museum, Great Russell St, London"},
{"n":"קינגס קרוס · רציף 9¾","e":"King's Cross · Platform 9¾","k":"a","ico":"🪄","d":"תחנת קינגס קרוס עם רציף 9¾ מהארי פוטר (עגלה תקועה בקיר) וחנות הארי פוטר צמודה. כ-15 דק׳ הליכה מהדירה. תור לצילום בחינם בדרך כלל, צילום מקצועי בתשלום.","lat":51.5306,"lng":-0.1229,"q":"King's Cross Station, London"},
{"n":"סנט פנקרס אינטרנשיונל","e":"St Pancras International","k":"a","ico":"🚆","d":"תחנת הרכבת היפה של לונדון, ממנה יוצאות הרכבות ל־Corby (East Midlands Railway), ל־Gatwick ולוטון (Thameslink). כ-15 דק׳ הליכה מהדירה.","lat":51.53221,"lng":-0.12762,"q":"St Pancras International, London"},
{"n":"תחנת יוסטון","e":"Euston Station","k":"a","ico":"🚉","d":"התחנה שממנה יוצאים לווטפורד ג׳נקשן ולאולפני הארי פוטר. כ-15 דק׳ הליכה מהדירה.","lat":51.52917,"lng":-0.13478,"q":"Euston Station, London"},
{"n":"קובנט גארדן","e":"Covent Garden","k":"a","ico":"🎭","d":"שוק היסטורי עם אומני רחוב, חנויות וקפה – אווירה מעולה לערב.","lat":51.51198,"lng":-0.12274,"q":"Covent Garden Market, London"},
{"n":"לסטר סקוור","e":"Leicester Square","k":"a","ico":"🎬","d":"כיכר הקולנוע של לונדון, עם חנות הלגו הגדולה, חנות M&M's ומבחר מסעדות. מרוחקת כ-5 דק׳ הליכה מקובנט גארדן.","lat":51.51053,"lng":-0.1296,"q":"Leicester Square, London"},
{"n":"סוהו ורחוב אוקספורד","e":"Soho & Oxford Street","k":"a","ico":"🛍️","d":"רחוב הקניות המרכזי של לונדון (Oxford Circus), ובסמוך סוהו עם מסעדות ופינות קטנות.","lat":51.51544,"lng":-0.14196,"q":"Oxford Circus, London"},
{"n":"ביג בן · ווסטמינסטר","e":"Big Ben · Westminster","k":"a","ico":"🕰️","d":"מגדל השעון (Elizabeth Tower), בניין הפרלמנט וגשר ווסטמינסטר – הצילום הקלאסי של לונדון.","lat":51.50069,"lng":-0.12457,"q":"Elizabeth Tower Big Ben, London"},
{"n":"לונדון איי","e":"London Eye","k":"a","ico":"🎡","d":"גלגל ענק על גדת התמזה. כדאי להזמין כרטיסים מראש באתר הרשמי.","lat":51.50334,"lng":-0.11968,"q":"London Eye, London"},
{"n":"ארמון בקינגהאם","e":"Buckingham Palace","k":"a","ico":"👑","d":"מעון המלך בלונדון. אפשר לראות את החזית והשער, ולבדוק באתר אם יש חילוף משמרות ביום הביקור.","lat":51.50083,"lng":-0.143,"q":"Buckingham Palace, London"},
{"n":"טאואר ברידג׳","e":"Tower Bridge","k":"a","ico":"🌉","d":"הגשר המפורסם ליד מצודת הטאואר. נעים לטייל לידו לאורך התמזה.","lat":51.50552,"lng":-0.07537,"q":"Tower Bridge, London"},
{"n":"בורו מרקט","e":"Borough Market","k":"a","ico":"🍴","d":"שוק האוכל הגדול והוותיק של לונדון – מקום מצוין לארוחת צהריים בדוכנים. כדאי לבדוק שעות פתיחה (בדרך כלל סגור בימי שני).","lat":51.50558,"lng":-0.0902,"q":"Borough Market, London"},
{"n":"סקיי גארדן","e":"Sky Garden","k":"a","ico":"🌇","d":"גן ותצפית בקומות העליונות של 20 Fenchurch Street. הכניסה חינם בהזמנה מראש באתר (מתפנים מקומות בשבועות הקרובים לתאריך).","lat":51.51127,"lng":-0.08354,"q":"Sky Garden, 20 Fenchurch St, London"},
{"n":"אדרנלין אלי · קורבי","e":"Adrenaline Alley · Corby","k":"a","ico":"🛹","d":"הסקייטפארק המקורה הגדול באירופה, בקורבי. בתקופת הלימודים פתוח חמישי–ראשון בלבד (ביום ראשון 23.5 פתוח). מומלץ להזמין סשן והשכרת ציוד מראש.","lat":52.50181,"lng":-0.64464,"q":"Adrenaline Alley, Priors Haw Road, Corby NN17 5JG"},
{"n":"BaySixty6","e":"BaySixty6 Skatepark","k":"a","ico":"🛴","d":"סקייטפארק מקורה מתחת לגשר Westway, ליד Ladbroke Grove. גיבוי בתוך לונדון לאדרנלין אלי – בדקו מראש שעות סשנים לקורקינטים והשכרת ציוד.","lat":51.5212,"lng":-0.2072,"q":"BaySixty6 Skatepark, 1 Acklam Road, London W10 5QZ"},
{"n":"אולפני הארי פוטר","e":"Warner Bros. Studio Tour London","k":"a","ico":"⚡","d":"סיור באולפני Warner Bros. בליבסדן (Watford) – תפאורות, חפצים ותלבושות מסרטי הארי פוטר. חובה להזמין כרטיס מראש לשעה מסוימת.","lat":51.69098,"lng":-0.41829,"q":"Warner Bros. Studio Tour London, Studio Tour Drive, Leavesden WD25 7LS"},
{"n":"נמל התעופה גטוויק","e":"Gatwick Airport","k":"a","ico":"✈️","d":"נחיתה בלילה בין שבת לראשון. רכבת Thameslink / Southern ללונדון כשיש שירות, או מונית/הסעה מוזמנת מראש.","lat":51.15408,"lng":-0.18232,"q":"London Gatwick Airport"},
{"n":"נמל התעופה לוטון","e":"Luton Airport","k":"a","ico":"✈️","d":"משם טסים חזרה ביום רביעי ב-14:25. מהתחנה Luton Airport Parkway עולים על שאטל DART לטרמינל.","lat":51.8781,"lng":-0.36643,"q":"London Luton Airport"},
{"n":"שגרירות ישראל","e":"Embassy of Israel","k":"a","ico":"🇮🇱","d":"2 Palace Green, Kensington. לשעת חירום או אובדן דרכון.","lat":51.5032,"lng":-0.18964,"q":"Embassy of Israel, 2 Palace Green, London W8 4QB"},
{"n":"📸 ווטלינג סטריט · מבט לסנט פול","e":"Watling Street – view of St Paul's","k":"photo","ico":"📸","want":1,"d":"ספוט צילום: הכיפה של סנט פול ממורכזת בין הבניינים של Watling Street. עומדים באמצע רחוב Watling Street (ליד Mansion House), נמוך, ומכוונים את המצלמה מערבה לאורך הרחוב – הכיפה של סנט פול ממורכזת בין הבניינים, והקווים הצהובים הכפולים מובילים אליה. הכי טוב מוקדם בבוקר או בסוף השבוע, כשהרחוב ריק ממכוניות.","tip":"עומדים באמצע רחוב Watling Street (ליד Mansion House), נמוך, ומכוונים את המצלמה מערבה לאורך הרחוב – הכיפה של סנט פול ממורכזת בין הבניינים, והקווים הצהובים הכפולים מובילים אליה. הכי טוב מוקדם בבוקר או בסוף השבוע, כשהרחוב ריק ממכוניות.","lat":51.512944,"lng":-0.093222,"q":"51.512944,-0.093222","img":"img/spots/watling.jpg"},
{"n":"📸 מסעדת HIDE · המדרגות הלולייניות","e":"Hide Restaurant – spiral staircase","k":"photo","ico":"📸","want":1,"d":"ספוט צילום: מבט מלמעלה על גרם המדרגות הלולייני מעץ במסעדת HIDE. בתוך מסעדת HIDE ב־85–87 Piccadilly (מול Green Park). עולים לראש גרם המדרגות הלולייני מעץ ומצלמים ישר למטה, כך שהספירלה ממורכזת סביב הנברשת. זו מסעדה – כדאי לבקש רשות מהצוות, ועדיף להגיע בשעות שקטות.","tip":"בתוך מסעדת HIDE ב־85–87 Piccadilly (מול Green Park). עולים לראש גרם המדרגות הלולייני מעץ ומצלמים ישר למטה, כך שהספירלה ממורכזת סביב הנברשת. זו מסעדה – כדאי לבקש רשות מהצוות, ועדיף להגיע בשעות שקטות.","lat":51.505524,"lng":-0.145334,"q":"51.505524,-0.145334","img":"img/spots/hide.jpg"},
{"n":"📸 סנט הלנס פלייס · מבט על הגרקין","e":"St Helen's Place – Gherkin view","k":"photo","ico":"📸","want":1,"d":"ספוט צילום: הגרקין (30 St Mary Axe) מעל הבניינים ההיסטוריים של St Helen's Place. רחוב פרטי, פתוח בימי חול. עומדים בקצה המערבי של St Helen's Place (מצד Bishopsgate), נמוך באמצע הרחוב, ומסתכלים מזרחה – הבניינים הקלאסיים משני הצדדים ממסגרים את הגרקין. הרחוב פרטי ופתוח בדרך כלל רק בימי חול (בערך 07:00–18:00) וסגור בסופי שבוע – מתאים ליום שני או שלישי.","tip":"עומדים בקצה המערבי של St Helen's Place (מצד Bishopsgate), נמוך באמצע הרחוב, ומסתכלים מזרחה – הבניינים הקלאסיים משני הצדדים ממסגרים את הגרקין. הרחוב פרטי ופתוח בדרך כלל רק בימי חול (בערך 07:00–18:00) וסגור בסופי שבוע – מתאים ליום שני או שלישי.","lat":51.51516,"lng":-0.081768,"q":"51.51516,-0.081768","img":"img/spots/sthelens.jpg"},
{"n":"📸 אנדרשפט · מבט למעלה","e":"Undershaft – look up shot","k":"photo","ico":"📸","want":1,"d":"ספוט צילום: מבט ישר למעלה בין גורדי השחקים של Undershaft / Leadenhall. בכיכר/רחוב Undershaft ליד The Leadenhall Building (ה־Cheesegrater) ומגדל 22 Bishopsgate. מניחים את המצלמה/טלפון נמוך או מכוונים ישר למעלה – גורדי השחקים והשתקפויות הזכוכית מתכנסים לשמיים. יפה במיוחד בשעת בין־ערביים כשהאורות נדלקים.","tip":"בכיכר/רחוב Undershaft ליד The Leadenhall Building (ה־Cheesegrater) ומגדל 22 Bishopsgate. מניחים את המצלמה/טלפון נמוך או מכוונים ישר למעלה – גורדי השחקים והשתקפויות הזכוכית מתכנסים לשמיים. יפה במיוחד בשעת בין־ערביים כשהאורות נדלקים.","lat":51.514145,"lng":-0.081953,"q":"51.514145,-0.081953","img":"img/spots/undershaft.jpg"},
{"n":"📸 ביג בן · דרך הקשת","e":"Big Ben – arch view","k":"photo","ico":"📸","want":1,"d":"ספוט צילום: ביג בן ובניין הפרלמנט ממסוגרים בקשת אבן בגדה הדרומית. בגדה הדרומית של התמזה, ליד הקצה הדרומי של גשר ווסטמינסטר וגני St Thomas. עומדים מתחת לקשת האבן וממסגרים דרכה את ביג בן ובניין הפרלמנט שמעבר לנהר. יפה בבוקר מוקדם או בשעת הזהב, כשהשמש מאירה את המגדל.","tip":"בגדה הדרומית של התמזה, ליד הקצה הדרומי של גשר ווסטמינסטר וגני St Thomas. עומדים מתחת לקשת האבן וממסגרים דרכה את ביג בן ובניין הפרלמנט שמעבר לנהר. יפה בבוקר מוקדם או בשעת הזהב, כשהשמש מאירה את המגדל.","lat":51.501549,"lng":-0.117853,"q":"51.501549,-0.117853","img":"img/spots/bigben.jpg"}
];
const hav=(a,b,c,d)=>{const R=6371,r=x=>x*Math.PI/180,x=Math.sin(r(c-a)/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(r(d-b)/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
function navMode(p){return isFinite(p.lat)&&hav(APT.lat,APT.lng,p.lat,p.lng)>2.5?"transit":"walking"}
const nav=(p,mode)=>"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(p.q)+"&travelmode="+(mode||navMode(p));
const ROUTES=[
{"id":"arr","n":"שבת 22.5 · נחיתה והגעה לדירה","icon":"🌙","mode":"transit","modeHe":"רכבת / מונית","start":"01:05","far":1,"meta":"נחיתה 01:05 · כ-45 דק׳ ברכבת ל־St Pancras (אם יש שירות לילה)","km":0,"min":0,"fromH":null,"tip":"הטיסה נוחתת בגטוויק ב-01:05 (לפנות בוקר של ראשון 23.5). Thameslink ישירה ל־St Pancras אורכת כ-45 דק׳, אבל בלילה לוחות הזמנים דלילים – בדקו את הלוח העדכני ב־National Rail / Trainline בזמן ההמתנה בבקרת הגבולות. חלופה נוחה ל־5 נוסעים: מונית או הסעה מוזמנת מראש, והיא עוקפת את הצורך בחילופי קווים בשעה מאוחרת.","stops":[{"i":17,"note":"אחרי נחיתה ובקרת דרכונים: הכניסה לרכבת מתחת לטרמינל. בלילה אפשר להזמין מונית/הסעה מראש.","nx":"~45 דק׳ ברכבת Thameslink"},
{"i":3,"note":"יורדים בסנט פנקרס, ומשם הליכה קצרה (~17 דק׳) או מונית קצרה לדירה ב-70 Guilford St.","nx":"~17 דק׳ הליכה / מונית קצרה לדירה"}]},
{"id":"sun","n":"ראשון 23.5 · Adrenaline Alley בקורבי","icon":"🛹","mode":"transit","modeHe":"רכבת","start":"11:00","far":1,"meta":"~1 שע׳ 10 דק׳ ברכבת מכל כיוון","km":0,"min":0,"fromH":"1.2 ק\"מ · 17 דק׳ הליכה","tip":"בוקר רגוע אחרי הטיסה, ויוצאים מסנט פנקרס ברכבת East Midlands Railway ישירה לקורבי (~1 שע׳ 10 דק׳). סשן ערב 16:00–20:30 (£21.95 ≈ 94 ₪ לילד). שכירת קורקינט £9 + קסדה £5 + מגנים £4 = £18 ≈ 77 ₪; צופה £2.95 ≈ 13 ₪. פתוח חמישי–ראשון בתקופת לימודים, ולכן ראשון מתאים. מזמינים מראש באתר.","stops":[{"i":3,"note":"עולים על רכבת ישירה לקורבי. בדקו את לוח הזמנים והחזרה בערב באתר East Midlands Railway / National Rail.","nx":"~1 שע׳ 10 דק׳ ברכבת"},
{"i":14,"note":"סשן ערב 16:00–20:30. הסקייטפארק המקורה הגדול באירופה. אפשר להזמין סשן והשכרת ציוד מראש, ולוודא שלא חוזרים באיחור – בדקו רכבת חזרה לפני הסשן.","nx":"~1 שע׳ 10 דק׳ ברכבת חזרה ללונדון"}]},
{"id":"mon","n":"שני 24.5 · הארי פוטר (Warner Bros. Studio Tour)","icon":"⚡","mode":"transit","modeHe":"רכבת + שאטל","start":"09:30","far":1,"meta":"~20 דק׳ ברכבת + שאטל חינם","km":0,"min":0,"fromH":"1.3 ק\"מ · 17 דק׳ הליכה","tip":"רכבת מיוסטון ל־Watford Junction (~20 דק׳) ושם שאטל חינם לאולפנים. כרטיס משפחתי (2 מבוגרים + 2 ילדים + מבוגר נוסף) ≈ 1,090 ₪ – בדקו מחיר סופי לתאריך באתר, והזמינו מראש לשעה מסוימת (כרטיסים אזלים). הסיור לוקח כ-3.5–4 שעות.","stops":[{"i":4,"note":"רכבת ל־Watford Junction (~20 דק׳). בדקו את השעה לפי כרטיס הכניסה שלכם.","nx":"~20 דק׳ ברכבת + שאטל חינם"},
{"i":16,"note":"סיור באולפנים. אפשר לאכול שם, והחנות הרשמית יקרה – כדאי לקבוע תקציב מראש.","nx":"שאטל חינם ורכבת חזרה ללונדון"}]},
{"id":"monpm","n":"שני אחה״צ · קובנט גארדן, לסטר סקוור וסוהו","icon":"🎭","mode":"walking","modeHe":"הליכה","start":"17:30","km":5.4,"min":73,"fromH":"1.6 ק\"מ · 21 דק׳ הליכה","tip":"אחרי האולפנים חוזרים למרכז העיר. המסלול הרגלי הזה מתחיל בדירה, אבל אפשר להתחיל בקובנט גארדן ישירות ולחזור בטיוב.","stops":[{"i":5,"note":"שוק, אומני רחוב וחנויות. מתאים לארוחת ערב.","nx":"0.6 ק\"מ · 8 דק׳"},
{"i":6,"note":"חנות הלגו הגדולה וחנות M&M's – ממש קרוב לקובנט גארדן.","nx":"1.3 ק\"מ · 18 דק׳"},
{"i":7,"note":"סוהו ורחוב אוקספורד. אפשר לחזור לדירה בטיוב או ברגל.","nx":"1.9 ק\"מ · 26 דק׳ · או כ-15 דק׳ במטרו"}]},
{"id":"tue","n":"שלישי 25.5 · לונדון הקלאסית","icon":"🏛️","mode":"walking","modeHe":"הליכה + מטרו","start":"09:30","km":7.5,"min":101,"meta":"הליכה ~7.5 ק\"מ · ~1 שע׳ 41 דק׳ + מטרו","fromH":"0.8 ק\"מ · 11 דק׳ הליכה","tip":"יום לונדון קלאסי וגדוש. אם הילדים עייפים, מדלגים על Sky Garden או על הלונדון איי. הקו על המפה הוא מסלול הליכה; בקטעים הארוכים נוסעים במטרו. גיבוי סקייטפארק בתוך לונדון: BaySixty6.","stops":[{"i":1,"note":"כניסה חינם, כ-10 דק׳ הליכה מהדירה. 1.5–2 שעות בבוקר.","nx":"~12 דק׳ במטרו (קו Piccadilly מ־Russell Square ל־Green Park) + 7 דק׳ הליכה"},
{"i":10,"note":"חזית הארמון והשער. אפשר לבדוק חילוף משמרות באתר.","nx":"1.3 ק\"מ · 17 דק׳"},
{"i":8,"note":"הליכה דרך סנט ג׳יימס פארק עד ווסטמינסטר וביג בן.","nx":"0.6 ק\"מ · 8 דק׳"},
{"i":9,"note":"חוצים את גשר ווסטמינסטר. אפשר לעלות על הגלגל (הזמנה מראש).","nx":"2.5 ק\"מ · 33 דק׳"},
{"i":12,"note":"הליכה נעימה על גדת התמזה (South Bank). ארוחת צהריים בשוק.","nx":"1.3 ק\"מ · 17 דק׳"},
{"i":11,"note":"הליכה לאורך התמזה, ואפשר לצלם את הגשר.","nx":"1.1 ק\"מ · 15 דק׳"},
{"i":13,"note":"תצפית חינם בהזמנה מראש. חזרה לדירה בטיוב מ־Monument/Bank.","nx":"~25 דק׳ במטרו לבלומסברי"}]},
{"id":"wed","n":"רביעי 26.5 · חזרה לטיסה מלוטון","icon":"✈️","mode":"transit","modeHe":"רכבת + DART","start":"10:00","far":1,"meta":"~45 דק׳ מסנט פנקרס עד הטרמינל","km":0,"min":0,"fromH":"1.2 ק\"מ · 17 דק׳ הליכה","tip":"ארוחת בוקר בבלומסברי, צ׳ק־אאוט ויציאה בסביבות 10:00. Thameslink מ־St Pancras ל־Luton Airport Parkway ואז שאטל DART לטרמינל (~45 דק׳ סך הכול). הטיסה ב-14:25, והצ׳ק־אין החינמי נפתח 24 שעות לפני.","stops":[{"i":3,"note":"עולים על Thameslink לכיוון Luton / Bedford (בדקו שהרכבת עוצרת ב־Luton Airport Parkway).","nx":"~35 דק׳ ברכבת + 4 דק׳ DART"},
{"i":18,"note":"בתחנת Luton Airport Parkway עולים על ה־DART עד הטרמינל. הטיסה W9 5303 ב-14:25."}]},
{"id":"bloom","n":"בלומסברי · כיכר ראסל והמוזיאון הבריטי","icon":"🌳","mode":"walking","modeHe":"הליכה","start":"10:00","short":1,"km":1.8,"min":24,"fromH":"0.2 ק\"מ · 3 דק׳ הליכה","tip":"סיבוב קצר ליד הדירה. מתחילים בכיכר ראסל, ומסיימים במוזיאון הבריטי.","stops":[{"i":0,"note":"גן ושקט, קפה קטן בקרבת מקום.","nx":"0.8 ק\"מ · 11 דק׳"},
{"i":1,"note":"כניסה חינם. מספיקה שעה–שעתיים.","nx":"0.8 ק\"מ · 10 דק׳"}]},
{"id":"kxr","n":"קינגס קרוס וסנט פנקרס","icon":"🪄","mode":"walking","modeHe":"הליכה","start":"10:00","short":1,"km":2.9,"min":39,"fromH":"1.2 ק\"מ · 15 דק׳ הליכה","tip":"טיול קצר לצילומי הארי פוטר ולתחנה היפה. מומלץ בבוקר, לפני שיוצאים למקום אחר.","stops":[{"i":2,"note":"רציף 9¾ וחנות הארי פוטר. כדאי להגיע מוקדם כדי לעקוף את התור.","nx":"0.5 ק\"מ · 7 דק׳"},
{"i":3,"note":"התחנה הוויקטוריאנית המפוארת, ממש ליד קינגס קרוס.","nx":"1.2 ק\"מ · 17 דק׳"}]}
];
function routeMaps(r){
  const o=APT.lat+","+APT.lng;
  if(r.far){const last=PLACES[r.stops[r.stops.length-1].i];return "https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(o)+"&destination="+encodeURIComponent(last.q)+"&travelmode=transit"}
  const w=r.stops.map(s=>PLACES[s.i].lat+","+PLACES[s.i].lng).join("|");
  return "https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(o)+"&destination="+encodeURIComponent(o)+"&waypoints="+encodeURIComponent(w)+"&travelmode=walking";
}
function fmtDur(m){const h=Math.floor(m/60),x=m%60;return h?h+" שע׳ "+x+" דק׳":x+" דק׳"}
let RT=+(localStorage.getItem("lon-rt")||0);
function rtChip(i){const x=ROUTES[i],col=typeof RTCOL!=="undefined"&&RTCOL[x.id];
  return `<button data-r="${i}" class="${i==RT?"on":""}">${col?`<i class="rcdot" style="background:${col}"></i>`:""}${RSHORT[x.id]||x.n}</button>`}
const RSHORT={arr:"שבת · גטוויק",sun:"ראשון · קורבי",mon:"שני · הארי פוטר",monpm:"שני · ערב",tue:"שלישי · קלאסי",wed:"רביעי · לוטון",bloom:"בלומסברי",kxr:"קינגס קרוס"};
function routesView(){const r=ROUTES[RT]||ROUTES[0];
  const lead=r.fromH?'<li class="tlend">🏠 יציאה מהדירה</li><li class="leg">↓ '+legTxt(r.fromH)+'</li>':'<li class="tlend">✈️ נחיתה בגטוויק</li>';
  const foot=r.far?'<li class="tlend">🏠 בסוף היום חוזרים לדירה</li>':'<li class="tlend">🏠 חזרה לדירה</li>';
  const days=ROUTES.map((x,i)=>i).filter(i=>!ROUTES[i].short),shorts=ROUTES.map((x,i)=>i).filter(i=>ROUTES[i].short);
  const col=typeof RTCOL!=="undefined"&&RTCOL[r.id];
  const meta=r.meta||(r.km+' ק"מ · '+fmtDur(r.min));
  return '<div class="rchips">'+days.map(rtChip).join("")+'</div>'+
'<div class="box shortsbox"><h2>🚶 טיולים קצרים מהדירה</h2><p class="sub">שתי יציאות קצרות מהדירה בבלומסברי.</p><div class="rchips">'+shorts.map(rtChip).join("")+'</div></div>'+
'<section class="rhead"><h2>'+(col?'<i class="rcdot" style="background:'+col+'"></i>':'')+r.n+'</h2><p class="rmeta">'+r.icon+' '+r.modeHe+' · '+meta+(r.short?"":" · יציאה "+r.start)+'</p><p class="rtip">'+r.tip+'</p>'+
'<a class="btn" href="'+routeMaps(r)+'" target="_blank" rel="noopener">🧭 נווט במסלול</a></section>'+
'<ol class="tl">'+lead+r.stops.map((s,idx)=>stopCard(r,s,idx)).join("")+foot+'</ol>'+
'<details class="more"><summary>ℹ️ על המסלולים</summary><p>המסלולים הרגליים מבוססים על ניתוב הליכה אמיתי (OSRM) בלי זמן הביקור עצמו. מסלולי הרכבת מבוססים על זמנים משוערים – בדקו לוחות זמנים עדכניים ב־National Rail / TfL Go לפני היציאה.</p><p>📅 22–26.05.2027 · ב־22.5 עדיין בישראל (הטיסה ב־21:45). ב־Adrenaline Alley אפשר ביום ראשון 23.5, והוא סגור בימי שני ושלישי (24–25.5) – לכן יש גיבוי BaySixty6 בתוך לונדון.</p></details>'}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const STOPEMO=PLACES.map(p=>p.ico||'📍');
function gallery(i){const L=photosOf(i);
  if(!L.length)return `<div class="gal none">${STOPEMO[i]||"📍"} <span>אין תמונות</span></div>`;
  return `<div class="gal" data-p="${i}"><div class="gtrack">${L.map((p,k)=>`<img src="${p[0]}" ${k?'loading="lazy"':''} decoding="async" alt="${esc(PLACES[i].n)} ${k+1}" data-k="${k}">`).join("")}</div>${L.length>1?`<div class="dots">${L.map((_,k)=>`<i class="${k?"":"on"}"></i>`).join("")}</div>`:""}</div>`}
function legTxt(nx){const m=nx.match(/^([\d.]+) ק"מ · (\d+) דק׳(.*)$/);return m?m[2]+' דק׳ · '+m[1]+' ק"מ'+m[3]:nx}
function stopCard(r,s,idx){const p=PLACES[s.i],last=idx==r.stops.length-1;
  return `<li class="tls">${gallery(s.i)}<div class="srow"><span class="num">${idx+1}</span><h3>${p.n}</h3>
<a class="ib" href="${nav(p).replace("walking",r.mode)}" target="_blank" rel="noopener" aria-label="נווט">🧭</a>${(p.s||[]).map(u=>`<a class="ib" href="${u}" target="_blank" rel="noopener" aria-label="מקור">🎬</a>`).join("")}</div>
<p class="snote">${s.note}</p></li>${s.nx?`<li class="leg">↓ ${legTxt(s.nx)}${last?" (חזרה)":""}</li>`:""}`}
function routesInit(){
  document.querySelectorAll(".rchips button").forEach(b=>b.onclick=()=>{RT=+b.dataset.r;localStorage.setItem("lon-rt",RT);$("#main").innerHTML=routesView();routesInit();scrollTo(0,0)});
  document.querySelectorAll(".gal[data-p]").forEach(g=>{const tr=g.querySelector(".gtrack"),dots=[...g.querySelectorAll(".dots i")],imgs=[...tr.children];
    if(dots.length&&"IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>.6){const k=+e.target.dataset.k;dots.forEach((d,j)=>d.classList.toggle("on",j==k))}}),{root:tr,threshold:[.6]});imgs.forEach(im=>io.observe(im))}
    imgs.forEach(im=>{im.onclick=()=>openLB(+g.dataset.p,+im.dataset.k);im.onerror=()=>{im.remove()}})})}
function openLB(i,k){const L=photosOf(i),p=PLACES[i];let cur=k;
  const lb=document.createElement("div");lb.id="lb";lb.innerHTML=`<div class="lbtop"><button class="lbx" aria-label="סגירה">✕</button><b>${p.n}</b><span class="lbc"></span></div>
<div class="lbtrack">${L.map((ph,j)=>`<figure data-k="${j}"><img src="${ph[0]}" alt="" decoding="async"></figure>`).join("")}</div>
<button class="lbn lbprev" dir="ltr" aria-label="הקודם">›</button><button class="lbn lbnext" dir="ltr" aria-label="הבא">‹</button>
<div class="lbcap"></div>`;document.body.appendChild(lb);document.body.style.overflow="hidden";
  const tr=lb.querySelector(".lbtrack"),figs=[...tr.children];
  const upd=()=>{lb.querySelector(".lbc").textContent=(cur+1)+" / "+L.length;const ph=L[cur];lb.querySelector(".lbcap").innerHTML=`צילום: <a href="${ph[2]}" target="_blank" rel="noopener">${esc(ph[1])}</a>`;lb.querySelector(".lbprev").style.visibility=cur?"visible":"hidden";lb.querySelector(".lbnext").style.visibility=cur<L.length-1?"visible":"hidden"};
  const to=(j,sm)=>{cur=Math.max(0,Math.min(L.length-1,j));figs[cur].scrollIntoView({behavior:sm?"smooth":"auto",inline:"center",block:"nearest"});upd()};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>.6){cur=+e.target.dataset.k;upd()}}),{root:tr,threshold:[.6]});figs.forEach(f=>io.observe(f));
  const close=()=>{io.disconnect();lb.remove();document.body.style.overflow="";document.removeEventListener("keydown",key)};
  const key=e=>{if(e.key=="Escape")close();if(e.key=="ArrowLeft")to(cur+1,1);if(e.key=="ArrowRight")to(cur-1,1)};document.addEventListener("keydown",key);
  lb.querySelector(".lbx").onclick=close;lb.querySelector(".lbprev").onclick=()=>to(cur-1,1);lb.querySelector(".lbnext").onclick=()=>to(cur+1,1);
  requestAnimationFrame(()=>to(k,0))}
