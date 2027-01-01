// Đóng gói các đoạn nhắn tin, trò chơi nhỏ của bản web thành plugin AstraMini.js
const fs=require('fs'),path=require('path');const SRC=path.resolve(__dirname,process.env.WEB||'../index.html'),OUT=path.resolve(__dirname,'../out/js/plugins');
let h=fs.readFileSync(SRC,'utf8');const r=(a,b)=>{if(h.split(a).length!=2)throw 'không thấy: '+a.slice(0,60);h=h.replace(a,()=>b)};
r("if(!room)return;const d=KEYS[e.key]||","if(!room&&!window.__on)return;const d=KEYS[e.key]||");
r("if(!room||e.target.closest('button'))return;if(adv)","if(!room&&!window.__on||e.target.closest('button'))return;if(adv)");
r("const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};","const save=()=>{};");
const i=h.indexOf("{const l=document.createElement('link')"),j=h.indexOf('\n',i);if(i<0)throw 'link';h=h.slice(0,i)+h.slice(j);
r("size();home();requestAnimationFrame(frame);",`size();mode('play');requestAnimationFrame(frame);
const MINI={
 chat1:()=>CHAT[S.f.told[0]](0),
 async chat2(){const a=S.f.told[0],b=await phone.list('cậu còn thức không',[a]);S.f.told=[a,b];await CHAT[b](1)},
 async bagio(){phone.open('jarvis','3:00');await phone.typing(1500);const c=mk(360,360),g=c.getContext('2d');g.scale(1.8,1.8);G=g;seed=1;cnt=0;blackhole(g,0);bubble('them pic',c);blip(76,.07,.04);await pause(2200)},
 moi:()=>CHAT.moi(told('harris')),
 qua:w=>inspect(GIFT[w].make()),thu:()=>inspect(letterItem()),giaybac:()=>inspect(foilItem()),
 domu:()=>suitUp(),
 async sotay(){const g={draw:(c,t)=>glimpse(c,g),cut:1,t0:tick};iv=g;icvSize();$('item').hidden=false;$('item').classList.add('cut');$('itxt').textContent='';await sleep(1500);blip(45,.08,.14);await sleep(700)},
 async mayTakeru(){const q={draw:shotCorner,cut:1,t0:tick};iv=q;icvSize();$('item').hidden=false;$('item').classList.add('cut');$('itxt').textContent='';await sleep(2000);blip(45,.07,.1);await sleep(900)},
 cat:()=>work(pushWork()),lay:()=>work(pullWork()),len:()=>work(tuneWork(1)),son:()=>work(paintWork(!told('jarvis'))),ve:()=>work(ticketWork(told('molly'))),bang:()=>work(wrapWork()),
 async ten(){const w=await work(tagWork());S.f.canh=Math.abs(w.at.indexOf('Astra')-w.at.indexOf('Takeru'))==1?1:0}
},CANH_={bay:'fly',solo:'c3show',dochoi:'c3toys'};
window.__mini=(name,arg,f,quiet)=>new Promise(res=>{window.__on=1;token++;initAudio();mute=!!quiet;S={scene:CANH_[name]||'c3mini',f};song=null;room=null;busy=false;mode('play');goal('');$('fade').style.transition='none';$('fade').classList.toggle('on',!!CANH_[name]);void $('fade').offsetWidth;$('fade').style.transition='';
 const het=()=>{token++;const dark=!!CANH_[name];window.__on=0;song=null;marker=null;room=null;clean();goal('');noPicture();$('phone').hidden=true;res(S.f)};
 if(CANH_[name]){go=()=>het();scenes[CANH_[name]]().then(()=>{busy=false})}else MINI[name](arg).then(het)});
window.__ev=s=>eval(s);window.__ready=1;`);
const css=`<style>@font-face{font-family:"Patrick Hand";src:url("fonts/PatrickHand-Regular.ttf")}html,body{background:transparent!important}#pad,#snd,#home,#title,#warn,#end{display:none!important}#game{background:transparent!important;max-width:none!important;width:100%!important;height:100%!important}#hud{inset:8px 8px auto}#phone{padding-top:12px}#item{padding-top:16px}#item.cut{padding-top:14px}#stage{width:816px!important;height:624px!important}#pframe{width:400px}#item #icv,#item.cut #icv{width:411px;height:411px}#item #icv.wide,#item.cut #icv.wide{position:absolute;left:0;top:0;width:816px;height:624px;border:0;border-radius:0}#opts,#popt{grid-gap:0}#plog,#item,#iopt,#hud,#phead{gap:0!important}#plog>*+*{margin-top:7px}#item>*+*{margin-top:10px}#hud>*+*{margin-left:8px}#phead>*+*{margin-left:10px}#pclock{margin-left:auto!important}#iopt button+button{margin-left:6px}</style>`;
r('</body>',css+'</body>');h=h.replace(/<!--[\s\S]*?-->/g,'');
// RPG Maker MV 1.6 chạy trên Chromium 65: hạ cú pháp mới xuống bản đó hiểu được
const esb=require(process.env.ESBUILD||'esbuild'),ha=(c,l)=>esb.transformSync(c,{loader:l,target:'chrome65',charset:'utf8',minifyWhitespace:true}).code;
h=h.replace(/(<style>)([\s\S]*?)(<\/style>)/g,(m,a,c,b)=>a+ha(c,'css')+b).replace(/(<script>)([\s\S]*?)(<\/script>)/g,(m,a,c,b)=>a+ha(c,'js')+b);
const head=fs.readFileSync(path.resolve(__dirname,'../src/AstraMini.js'),'utf8');
fs.mkdirSync(OUT,{recursive:true});fs.writeFileSync(OUT+'/AstraMini.js',head.replace('/*HTML*/""',()=>JSON.stringify(h).replace(/\u2028|\u2029/g,'')));console.log('AstraMini.js',(fs.statSync(OUT+'/AstraMini.js').size/1024|0)+'KB');
