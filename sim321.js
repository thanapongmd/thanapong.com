/* sim321 (17 Dec 2026): "Personal eye simulation" offer, same text as iolatlas.com/patients/ (bk321).
   Off switch: /sim321.json {"on":false}. Preview while off: add ?bk=1 to the address.
   Wording must stay the hospital-approved text (Thai Health Facilities Act s.38); switch on together with the atlas. */
(function(){
var Q={en:'\u201c',th:'\u201c',zh:'\u201c',de:'\u201e',ja:'\u300c'},E={en:'\u201d',th:'\u201d',zh:'\u201d',de:'\u201c',ja:'\u300d'};
var T={
en:{note:"A free page from the IOL Optics Atlas, in English and Thai. General education only, not medical advice: the pictures simulate an average eye, not your own. It shows no brand names or prices, and nothing you choose is recorded. Which lens suits you depends on your eye examination and a talk with your eye doctor.",
h:"Personal eye simulation",p:"At the Samitivej Chinatown Eye Institute, Dr. Thanapong Somkijrungroj (medical licence no. 31382) can build a simulation from <b>your own eye measurements</b>, to help you compare lens types before cataract surgery.",
call:"Call 02-118-7893",sw:"02-118-7888 (hospital switchboard)",mail:"Email the Eye Institute",subj:"Appointment: personal eye simulation with Dr. Thanapong",
q:"A simulation is a guide, not a promise. Your real vision also depends on the health of your eye, how it heals and how your brain adapts. You and your surgeon decide together.",
badge:"Personal eye simulation available",mailL:"Eye Institute email",
sb:"For a personal eye simulation",sp:"Ask for the personal eye simulation when you book at Samitivej Chinatown, and bring any earlier eye measurement printouts."},
th:{note:"หน้าความรู้ฟรีจาก IOL Optics Atlas มีทั้งภาษาไทยและภาษาอังกฤษ เพื่อให้ความรู้ทั่วไปเท่านั้น ไม่ใช่คำแนะนำทางการแพทย์ ภาพเป็นการจำลองการมองเห็นของดวงตาโดยเฉลี่ย ไม่ใช่ดวงตาของคุณ ในหน้านั้นไม่มีชื่อยี่ห้อหรือราคา และไม่มีการบันทึกสิ่งที่คุณเลือก เลนส์ที่เหมาะกับคุณขึ้นกับผลการตรวจตาและการปรึกษากับจักษุแพทย์",
h:"บริการจำลองการมองเห็นจากดวงตาของคุณเอง",p:"ที่สถาบันจักษุ โรงพยาบาลสมิติเวช ไชน่าทาวน์ นพ. ธนาพงษ์ สมกิจรุ่งโรจน์ (ว.31382) สามารถจำลองภาพการมองเห็นจาก<b>ค่าวัดดวงตาของคุณเอง</b> เพื่อช่วยเปรียบเทียบเลนส์แต่ละชนิดก่อนผ่าตัดต้อกระจก",
call:"โทร 02-118-7893",sw:"02-118-7888 (หมายเลขกลางโรงพยาบาล)",mail:"อีเมลถึงสถาบันจักษุ",subj:"นัดหมาย: บริการจำลองการมองเห็น กับ นพ. ธนาพงษ์",
q:"ภาพจำลองเป็นเพียงแนวทาง ไม่ใช่การรับประกันผล การมองเห็นจริงขึ้นกับสุขภาพตา การหายของแผล และการปรับตัวของสมองด้วย คุณและแพทย์ผู้ผ่าตัดจะร่วมกันตัดสินใจ",
badge:"มีบริการจำลองการมองเห็นจากดวงตาของคุณเอง",mailL:"อีเมลสถาบันจักษุ",
sb:"หากต้องการบริการจำลองการมองเห็น",sp:"แจ้งขอรับบริการจำลองการมองเห็นจากดวงตาของคุณเองเมื่อนัดหมายที่สมิติเวช ไชน่าทาวน์ และนำผลการวัดตาครั้งก่อน (ถ้ามี) มาด้วย"},
zh:{note:"这是 IOL Optics Atlas 的免费页面，提供英语和泰语版本。仅供一般健康教育，不构成医疗建议：图片模拟的是普通眼睛，而不是您自己的眼睛。页面不显示品牌名称或价格，您的选择也不会被记录。哪种人工晶状体适合您，取决于眼科检查以及与眼科医生的讨论。",
h:"个性化眼部模拟",p:"在 Samitivej Chinatown 眼科中心（Samitivej Chinatown Eye Institute），Thanapong Somkijrungroj 医生（泰国医师执照号 31382）可以根据<b>您自己眼睛的测量数据</b>进行模拟，帮助您在白内障手术前比较不同类型的人工晶状体。",
call:"致电 02-118-7893",sw:"02-118-7888（医院总机）",mail:"发送电子邮件至眼科中心",subj:"Appointment: personal eye simulation with Dr. Thanapong",
q:"模拟只是参考，不是承诺。您术后的实际视力还取决于眼睛的健康状况、恢复情况以及大脑的适应。最终由您和您的手术医生共同决定。",
badge:"提供个性化眼部模拟",mailL:"眼科中心电子邮件",
sb:"如需个性化眼部模拟",sp:"在 Samitivej Chinatown 预约时请说明需要个性化眼部模拟，并带上以前的眼睛测量报告（如有）。"},
de:{note:"Eine kostenlose Seite des IOL Optics Atlas, auf Englisch und Thai. Nur zur allgemeinen Information, keine medizinische Beratung: Die Bilder simulieren ein durchschnittliches Auge, nicht Ihr eigenes. Die Seite zeigt keine Markennamen oder Preise, und Ihre Auswahl wird nicht gespeichert. Welche Linse zu Ihnen passt, hängt von Ihrer Augenuntersuchung und dem Gespräch mit Ihrer Augenärztin oder Ihrem Augenarzt ab.",
h:"Persönliche Augensimulation",p:"Am Samitivej Chinatown Eye Institute kann Dr. Thanapong Somkijrungroj (thailändische ärztliche Lizenznummer 31382) eine Simulation aus <b>den Messwerten Ihres eigenen Auges</b> erstellen, um Ihnen vor der Operation des Grauen Stars (Katarakt) den Vergleich der Linsentypen zu erleichtern.",
call:"Anrufen: 02-118-7893",sw:"02-118-7888 (Zentrale des Krankenhauses)",mail:"E-Mail an das Eye Institute",subj:"Appointment: personal eye simulation with Dr. Thanapong",
q:"Eine Simulation ist eine Orientierung, kein Versprechen. Wie Sie tatsächlich sehen werden, hängt auch von der Gesundheit Ihres Auges, der Heilung und der Anpassung Ihres Gehirns ab. Sie und Ihr Operateur oder Ihre Operateurin entscheiden gemeinsam.",
badge:"Persönliche Augensimulation verfügbar",mailL:"E-Mail des Eye Institute",
sb:"Für eine persönliche Augensimulation",sp:"Fragen Sie bei der Terminvereinbarung im Samitivej Chinatown nach der persönlichen Augensimulation und bringen Sie frühere Augenmessungen mit, falls vorhanden."},
ja:{note:"IOL Optics Atlas の無料ページで、英語とタイ語で利用できます。一般的な健康教育を目的としたもので、医学的助言ではありません。画像は平均的な目のシミュレーションであり、あなた自身の目ではありません。ブランド名や価格は表示されず、選んだ内容が記録されることもありません。どのレンズが合うかは、目の検査と眼科医との相談によって決まります。",
h:"ご自身の目のシミュレーション",p:"Samitivej Chinatown Eye Institute（眼科センター）では、Thanapong Somkijrungroj 医師（タイ医師免許番号 31382）が<b>ご自身の目の測定値</b>からシミュレーションを作成し、白内障手術の前にレンズの種類を比べるお手伝いをすることができます。",
call:"電話 02-118-7893",sw:"02-118-7888（病院代表番号）",mail:"眼科センターにメール",subj:"Appointment: personal eye simulation with Dr. Thanapong",
q:"シミュレーションは目安であり、約束ではありません。実際の見え方は、目の健康状態、術後の回復、そして脳の慣れにも左右されます。患者さまと執刀医が一緒に決めます。",
badge:"ご自身の目のシミュレーションを実施しています",mailL:"眼科センターのメール",
sb:"目のシミュレーションを希望する場合",sp:"Samitivej Chinatown で予約する際にシミュレーションを希望するとお伝えください。以前の目の測定結果があればお持ちください。"}};
var MAIL='SCT.EyeInstitute@samitivej.co.th';
var css=".sim321{margin:16px 0 4px;padding:16px 18px;border-radius:14px;border:2px solid #2fb8a6;background:rgba(47,184,166,.08)}"+
".sim321 h3{margin:0 0 .3em;font-size:1.2em}.sim321 p{margin:0 0 .8em}"+
".sim321 .bkb{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.sim321 .bkb a{padding:8px 14px;border-radius:999px;border:1px solid #2fb8a6;text-decoration:none;font-weight:600}"+
".sim321 .bkb a:first-child{background:#2fb8a6;color:#001614}"+
".sim321 blockquote{margin:0;padding:8px 12px;border-left:4px solid #e6b450;font-style:normal}"+
".sim321b{display:inline-block;margin:6px 0 4px;padding:4px 10px;border-radius:999px;background:#2fb8a6;color:#001614;font-weight:700;font-size:.9em;text-decoration:none}"+
".sim321m{font-size:.9em;margin:2px 0 6px}";
function L(){var l=(document.documentElement.lang||'en').slice(0,2);return T[l]?l:'en';}
function draw(){var l=L(),t=T[l];
 var n=document.querySelector('.ptry-note');if(n)n.textContent=t.note;
 var box=document.getElementById('sim321');
 if(!box&&n){box=document.createElement('div');box.id='sim321';box.className='sim321';n.parentNode.insertBefore(box,n);}
 if(box)box.innerHTML='<h3>'+t.h+'</h3><p>'+t.p+'</p><div class="bkb"><a href="tel:+6621187893" data-bk="call">'+t.call+'</a><a href="tel:+6621187888" data-bk="call-sw">'+t.sw+'</a><a href="https://line.me/ti/p/@samitivejchinatown" target="_blank" rel="noopener" data-bk="line">LINE @samitivejchinatown</a><a href="mailto:'+MAIL+'?subject='+encodeURIComponent(t.subj)+'" data-bk="mail">'+t.mail+'</a></div><blockquote>'+Q[l]+t.q+E[l]+'</blockquote>';
 var c=document.querySelector('[data-sim321="clinic"]');
 if(c){var b=c.querySelector('.sim321w');if(!b){b=document.createElement('div');b.className='sim321w';var h=c.querySelector('h3');h.parentNode.insertBefore(b,h.nextSibling);}
  b.innerHTML='<a class="sim321b" href="#lens-try">'+t.badge+' \u2191</a><p class="sim321m">'+t.mailL+': <a href="mailto:'+MAIL+'" data-bk="mail-clinic">'+MAIL+'</a></p>';}
 var s=document.querySelector('[data-sim321="step"]');
 if(s){var li=document.getElementById('sim321s');if(!li){li=document.createElement('li');li.id='sim321s';s.parentNode.insertBefore(li,s.nextSibling);}
  li.innerHTML='<div><b>'+t.sb+'</b><p>'+t.sp+'</p></div>';}}
function start(){var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);draw();
 new MutationObserver(function(){setTimeout(draw,0);}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-bk]');if(a&&window.gtag)try{gtag('event','booking_click',{method:a.dataset.bk,page_language:L()});}catch(x){}},true);}
var pv=false;try{pv=new URLSearchParams(location.search).get('bk')==='1';}catch(e){}
function go(){if(pv){start();return;}fetch('/sim321.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():{};}).then(function(c){if(c&&c.on===true)start();}).catch(function(){});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
