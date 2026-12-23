// Shared by every page in the kids corner: language, sounds, stars, and the animals.
// Nothing here collects or sends anything. Stars and settings stay on this device.
const store={get(k){try{return localStorage['zk_'+k]}catch{return}},set(k,v){try{localStorage['zk_'+k]=v}catch{}}};
const Q=new URLSearchParams(location.search);
let LANG=/^(he|en)$/.test(Q.get('lang')||'')?Q.get('lang'):store.get('lang')||(navigator.language?.startsWith('he')?'he':'en');store.set('lang',LANG);
const T=(en,he)=>LANG==='he'?he:en;
document.documentElement.lang=LANG;document.documentElement.dir=LANG==='he'?'rtl':'ltr';
// Inside the app or the site, moving between pages leaves no history, so the back button always reaches the page that holds the lock.
const inside=window.parent!==window,nav=u=>inside?location.replace(u):location.href=u;
if(inside){window.parent.postMessage({zk:/(pairs|sparks|puzzle)\.html$/.test(location.pathname)?'game':'hub'},'*');document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a){e.preventDefault();nav(a.href)}})}
const $=(s,r=document)=>r.querySelector(s);
const el=(tag,props={},...kids)=>{const e=document.createElement(tag);for(const[k,v]of Object.entries(props))k in e&&k!=='style'?e[k]=v:e.setAttribute(k,v);e.append(...kids);return e};
const ICON={back:'M15 5l-7 7 7 7',on:'M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11',off:'M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4',x:'M6 6l12 12M18 6L6 18',play:'M8 5l11 7-11 7z'};
const icon=(n,c='')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
let muted=store.get('mute')==='1',ac;
function tone(f,t=0,d=.18,type='sine',v=.13,to){if(muted)return;try{ac??=new(window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.015);g.gain.exponentialRampToValueAtTime(.0008,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d+.03)}catch{}}
const SND={tap(){tone(520,0,.09,'triangle')},good(){[523,659,784].forEach((f,i)=>tone(f,i*.08,.24,'triangle'))},no(){tone(240,0,.18,'triangle',.1,190)},win(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.12,.34,'triangle',.14))},spark(n=0){tone(700+n%8*70,0,.14,'sine',.1)},honk(){tone(330,0,.16,'sawtooth',.07,250);tone(300,.18,.24,'sawtooth',.07,210)}};
const stars=()=>+(store.get('stars')||0);const addStars=n=>store.set('stars',stars()+n);
function topBar(title,home=true){const b=$('.top');b.innerHTML=(home?`<a class="rb" href="./index.html" aria-label="${T('Back to the kids corner','חזרה לפינת הילדים')}">${icon('back','flip')}</a>`:`<span class="rb" aria-label="${T('Stars you won','הכוכבים שלך')}">⭐ ${stars()}</span>`)+`<h1></h1><button class="rb" id="mute"></button><button class="rb" id="lang">${LANG==='he'?'EN':'עב'}</button>`;
  $('h1',b).textContent=title;document.title=title+' · Zion Today';const m=$('#mute'),show=()=>{m.innerHTML=icon(muted?'off':'on');m.setAttribute('aria-label',muted?T('Turn sound on','להפעיל צלילים'):T('Turn sound off','להשתיק'))};show();m.onclick=()=>{muted=!muted;store.set('mute',muted?'1':'0');show();SND.tap()};
  $('#lang').onclick=()=>{store.set('lang',LANG==='he'?'en':'he');const u=new URL(location);u.searchParams.delete('lang');location.replace(u)}}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// name, Hebrew name, what to know, in Hebrew, where it is written, in Hebrew
const ANIMALS={
dove:['Dove','יונה','The dove came back to Noach with an olive leaf.','היונה חזרה אל נח עם עלה של זית.','Bereishit 8:11','בראשית ח, יא'],
raven:['Raven','עורב','Ravens brought Eliyahu bread and meat, morning and evening.','העורבים הביאו לאליהו לחם ובשר, בבוקר ובערב.','Melachim I 17:6','מלכים א יז, ו'],
ant:['Ant','נמלה','Go to the ant, watch her ways and grow wise.','לך אל הנמלה, ראה דרכיה וחכם.','Mishlei 6:6','משלי ו, ו'],
lion:['Lion','אריה','Be strong as a lion.','הווי גיבור כארי.','Pirkei Avot 5:20','פרקי אבות ה, כ'],
eagle:['Eagle','נשר','Be light as an eagle.','הווי קל כנשר.','Pirkei Avot 5:20','פרקי אבות ה, כ'],
deer:['Deer','צבי','Be swift as a deer.','הווי רץ כצבי.','Pirkei Avot 5:20','פרקי אבות ה, כ'],
stork:['Stork','חסידה','Her name means kind, because she shares food with her friends.','קוראים לה חסידה כי היא עושה חסד עם חברותיה.','Chullin 63a','חולין סג ע״א'],
hoopoe:['Hoopoe','דוכיפת','The hoopoe brought the shamir, which cut the stones for the Temple.','הדוכיפת הביאה את השמיר לבית המקדש.','Chullin 63a','חולין סג ע״א'],
ox:['Ox','שור','A big harvest comes from the strength of an ox.','רב תבואות בכוח שור.','Mishlei 14:4','משלי יד, ד'],
sheep:['Sheep','כבש','God is my shepherd, I have everything I need.','ה׳ רועי, לא אחסר.','Tehillim 23:1','תהילים כג, א'],
camel:['Camel','גמל','Rivka gave water to all the camels, until they finished drinking.','רבקה השקתה את כל הגמלים, עד שגמרו לשתות.','Bereishit 24:19','בראשית כד, יט'],
hyrax:['Rock hyrax','שפן סלע','Small and not strong, and still they build a home in the rock.','עם קטן ולא חזק, ובכל זאת ביתם בסלע.','Mishlei 30:26','משלי ל, כו'],
locust:['Locust','ארבה','Locusts have no king, and still they all go out together.','מלך אין לארבה, ובכל זאת כולם יוצאים יחד.','Mishlei 30:27','משלי ל, כז'],
frog:['Frog','צפרדע','The frog came up and covered all of Egypt.','ותעל הצפרדע ותכס את ארץ מצרים.','Shemot 8:2','שמות ח, ב'],
whale:['Leviathan','לווייתן','God made the leviathan to play in the sea.','לווייתן זה יצרת לשחק בו.','Tehillim 104:26','תהילים קד, כו'],
fish:['Fish','דג','God blessed the fish to fill the seas.','ה׳ בירך את הדגים למלא את הימים.','Bereishit 1:22','בראשית א, כב'],
bee:['Bee','דבורה','God’s words are sweeter than honey.','דברי ה׳ מתוקים מדבש.','Tehillim 19:11','תהילים יט, יא'],
monkey:['Monkey','קוף','Ships brought monkeys all the way to King Shlomo.','אוניות הביאו קופים עד לשלמה המלך.','Melachim I 10:22','מלכים א י, כב'],
peacock:['Peacock','טווס','King Shlomo’s ships came home with peacocks.','האוניות של שלמה המלך חזרו עם טווסים.','Melachim I 10:22','מלכים א י, כב'],
bear:['Bear','דוב','Young David saved a lamb from a bear.','דוד הציל שה מהדוב.','Shmuel I 17:34-35','שמואל א יז, לד-לה'],
fox:['Fox','שועל','Rabbi Akiva saw a fox in the ruins and laughed. He knew the good part was coming.','רבי עקיבא ראה שועל בחורבות וצחק. הוא ידע שהחלק הטוב עוד יבוא.','Makkot 24b','מכות כד ע״ב'],
quail:['Quail','שליו','In the desert, quail came at evening and covered the camp.','במדבר עלה השליו בערב וכיסה את המחנה.','Shemot 16:13','שמות טז, יג'],
swallow:['Swallow','דרור','Even the swallow found a nest, close to God’s altars.','גם הדרור מצאה קן, ליד המזבחות של ה׳.','Tehillim 84:4','תהילים פד, ד']};
const A=k=>{const a=ANIMALS[k];return{k,name:a[LANG==='he'?1:0],other:a[LANG==='he'?0:1],say:a[LANG==='he'?3:2],src:a[LANG==='he'?5:4],img:`art/${k}.webp`}};
const card=a=>[el('img',{src:a.img,alt:a.name}),el('h2',{},a.name+' · ',el('bdi',{},a.other)),el('p',{},a.say),el('p',{className:'src'},a.src)];
function popup(kids,buttons){const o=el('div',{className:'ov'}),b=el('div',{className:'box',role:'dialog'});b.setAttribute('aria-modal','true');b.append(...kids);const r=el('div',{className:'row'});for(const[label,fn,alt]of buttons)r.append(el('button',{className:'big'+(alt?' alt':''),onclick(){o.remove();fn?.()}},label));b.append(r);o.append(b);document.body.append(o);$('button',r)?.focus();return o}
