var WA="77750959699",S=SND,game="Zombie";
window.ambient=function(A,out){/* horror drone + heartbeat + whispers */
 [41.2,43.6,61.7].forEach(function(f){var o=A.createOscillator(),g=A.createGain();o.type="sawtooth";o.frequency.value=f;g.gain.value=.018;var lp=A.createBiquadFilter();lp.type="lowpass";lp.frequency.value=260;o.connect(lp);lp.connect(g);g.connect(out);o.start()});
 var n=A.createBufferSource();n.buffer=S.noiseBuf(5);n.loop=true;var bp=A.createBiquadFilter();bp.type="bandpass";bp.frequency.value=2400;bp.Q.value=6;var lfo=A.createOscillator(),lg=A.createGain();lfo.frequency.value=.13;lg.gain.value=900;lfo.connect(lg);lg.connect(bp.frequency);var ng=A.createGain();ng.gain.value=.025;n.connect(bp);bp.connect(ng);ng.connect(out);n.start();lfo.start();
 setInterval(function(){if(!S.on)return;S.tone(55,.18,"sine",.25);S.tone(52,.22,"sine",.2,.25)},1300)};
/* flashlight */
var d=$(".dark"),m=$("#mask");function fl(x,y){var r=d.getBoundingClientRect();m.style.setProperty("--mx",(x-r.left)+"px");m.style.setProperty("--my",(y-r.top)+"px")}
d.addEventListener("pointermove",function(e){fl(e.clientX,e.clientY)});d.addEventListener("touchmove",function(e){fl(e.touches[0].clientX,e.touches[0].clientY)},{passive:true});
var lastScare=0;d.addEventListener("pointermove",function(){var t=performance.now();if(S.on&&t-lastScare>6000&&Math.random()<.01){lastScare=t;S.noise(.5,"bandpass",600,.3,1);S.tone(220,.6,"sawtooth",.06,0,90)}});
/* auto wander on mobile before touch */
var wt=0,wan=true;d.addEventListener("touchstart",function(){wan=false},{passive:true});(function w(){if(wan&&matchMedia("(hover:none)").matches){wt+=.01;var r=d.getBoundingClientRect();fl(r.left+r.width*(.5+.35*Math.sin(wt)),r.top+r.height*(.4+.2*Math.sin(wt*1.7)))}requestAnimationFrame(w)})();
/* game cards */
$$(".c").forEach(function(c){c.onclick=function(){$$(".c").forEach(function(x){x.classList.remove("on")});c.classList.add("on");game=c.dataset.g;$("#gsel").textContent=game;
 if(S.on){if(c.classList.contains("z")){S.tone(110,.8,"sawtooth",.08,0,70);S.noise(.6,"lowpass",500,.15)}else if(c.classList.contains("h")){S.noise(.7,"bandpass",1800,.2,3);S.tone(900,.5,"sine",.05,0,300)}else if(c.classList.contains("s")){S.noise(.15,"lowpass",2200,.4);S.tone(140,.1,"square",.1,0,50)}else{[0,4,7].forEach(function(n,i){S.tone(523*Math.pow(2,n/12),.2,"square",.06,i*.08)})}}
 setTimeout(function(){$("#book").scrollIntoView({behavior:"smooth",block:"center"})},350)}});
/* tuesday */
function tue(){var dd=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Almaty"})),is=dd.getDay()==2,days=(9-dd.getDay())%7;$("#today").textContent=is?T("🔥 Сегодня вторник — скидка действует!","🔥 Бүгін сейсенбі — жеңілдік жүріп тұр!"):T("До вторника: ","Сейсенбіге дейін: ")+days+T(" дн."," күн")}tue();window.onLang=tue;
$("#d").valueAsDate=new Date();
$("#go").onclick=function(){book(WA,["Сәлеметсіз бе! GAME VR ZONE-ға жазылғым келеді / Хочу записаться 🎮","Ойын / Игра: "+game,"Адам / Человек: "+$("#n").value,"Күні / Дата: "+($("#d").value||"—")+" "+$("#t").value]);toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді — WhatsApp ашылуда"))};
