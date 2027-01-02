/* Máy chạy game: lưu, âm thanh, nét vẽ, phòng, hội thoại, điện thoại, đồ vật */

const $=i=>document.getElementById(i), T=16, calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const INK='#2a1f35',PAPER='#f3ecdf',PINK='#ff5c8a',VISOR='#ff9b4a';
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const hash=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};

/* ---------- SAVE ---------- */
const KEY='astra-demo-2';
const load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));if(s)s.scene={fly:'c2moon','het-2':'c3morn','het-3':'c4morn',c3out:'c3show'}[s.scene]||s.scene;return s}catch(e){return null}};
let S={scene:'morning',f:{}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---------- SOUND: every tune is notes in an array, easy to swap for real music ---------- */
let ac,master,mute=false,song=null,step=0,nextT=0;
const SONGS={
 title:{bpm:66,w:'triangle',v:.10,a:[57,64,69,71,72,71,69,64,53,60,65,69,72,69,65,60,48,55,64,67,71,67,64,55,52,59,64,68,71,68,64,59],pad:[[45,57],[41,53],[48,55],[40,52]]},
 morning:{bpm:84,w:'triangle',v:.09,a:[60,0,67,0,71,0,67,64,57,0,64,0,67,0,64,60,53,0,60,0,64,0,69,67,55,0,62,0,65,0,62,59],pad:[[48],[45],[41],[43]]},
 school:{bpm:104,w:'square',v:.035,a:[64,0,67,71,0,67,64,0,62,0,65,69,0,65,62,0,60,0,64,67,0,71,67,0,59,0,62,65,67,0,65,62],pad:[[52],[50],[48],[43]]},
 panic:{bpm:150,w:'sine',v:.2,a:[33,33,0,0,33,33,0,0,33,33,0,0,34,34,0,0],pad:[[69,70]]},
 night:{bpm:52,w:'sine',v:.11,a:[69,0,0,0,64,0,0,0,65,0,0,0,60,0,0,0,62,0,0,0,57,0,0,0,59,0,0,0,56,0,0,0],pad:[[33,45],[29,41],[38,45],[28,40]]},
 run:{bpm:126,w:'triangle',v:.1,a:[57,64,69,64,60,64,69,72,53,60,65,60,57,60,65,69,48,55,60,64,67,64,60,55,55,62,67,71,74,71,67,62],pad:[[45,57],[41,53],[36,48],[43,55]]},
 papa:{bpm:76,w:'sine',v:.13,a:[67,0,72,0,76,0,74,72,69,0,72,0,77,0,76,72,65,0,69,0,74,0,72,69,67,0,71,0,74,0,71,0],pad:[[48,55],[45,52],[41,48],[43,50]]},
 sea:{bpm:72,w:'sine',v:.13,a:[62,69,74,76,78,76,74,69,59,66,71,74,78,74,71,66,55,62,67,71,74,71,67,62,57,64,69,73,76,73,69,64],pad:[[50,57],[47,54],[43,55],[45,52]]}
};
function initAudio(){if(ac){ac.resume();return}try{ac=new (window.AudioContext||webkitAudioContext)();const f=ac.createBiquadFilter(),d=ac.createDelay(),g=ac.createGain();master=ac.createGain();f.type='lowpass';f.frequency.value=2200;d.delayTime.value=.31;g.gain.value=.3;master.connect(f);f.connect(ac.destination);f.connect(d);d.connect(g);g.connect(d);g.connect(ac.destination)}catch(e){ac=null}}
let amp_;const amp=()=>{if(amp_)return amp_;const i=ac.createGain(),w=ac.createWaveShaper(),f=ac.createBiquadFilter(),h=ac.createBiquadFilter(),o=ac.createGain(),c=new Float32Array(1024);for(let k=0;k<1024;k++){const x=k/511.5-1;c[k]=Math.tanh(x*3.2)}w.curve=c;w.oversample='2x';i.gain.value=3.4;h.type='highpass';h.frequency.value=90;f.type='lowpass';f.frequency.value=3400;o.gain.value=.12;i.connect(w);w.connect(h);h.connect(f);f.connect(o);o.connect(ac.destination);return amp_=i}; // tiếng guitar méo
function tone(m,t,len,v,w,out){const o=ac.createOscillator(),g=ac.createGain();o.type=w;o.frequency.value=440*2**((m-69)/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0005,t+len);o.connect(g);g.connect(out||master);o.start(t);o.stop(t+len+.05)}
const play=n=>{if(song!==n){song=n;step=0;if(ac)nextT=ac.currentTime+.1}};
const blip=(m,len=.06,v=.05,w='square')=>{if(ac&&!mute)tone(m,ac.currentTime,len,v,w)};
setInterval(()=>{if(!ac||mute||!song||document.hidden)return;const s=SONGS[song],q=30/s.bpm;if(nextT<ac.currentTime)nextT=ac.currentTime+.05;while(nextT<ac.currentTime+.25){const n=s.a[step%s.a.length];if(n){if(s.heavy){tone(n,nextT,q*1.8,.13,'sawtooth',amp());tone(n+.07,nextT,q*1.8,.07,'sawtooth',amp())}else tone(n,nextT,q*(s.len||2.4),s.v,s.w)}if(s.heavy){const P=s.pad[(step/16|0)%s.pad.length];if(step%2==0&&step%16!=6)for(const p of P)tone(p-12,nextT,q*1.5,.05,'sawtooth',amp());if(step%4==0)tone(26,nextT,.12,.32,'triangle');if(step%8==4)hit(nextT,.16,.12);if(step%2==1)hit(nextT,.03,.03)}else if(step%8==0)for(const p of s.pad[(step/8|0)%s.pad.length])tone(p,nextT,q*8,s.v*.6,'triangle');step++;nextT+=q}},80);
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});

/* ---------- SPRITES (16x24 people, outline added automatically) ---------- */
const LOOK={
 astra:{skin:'#faf1ea',hair:'#433a58',top:'#5b5860',arm:'#f1eee8',leg:'#80645c',style:'wolf'},
 harris:{skin:'#e3ae8b',hair:'#7a3f2a',top:'#2a2730',arm:'#2a2730',leg:'#34303d',style:'mess'},
 takeru:{skin:'#f3d7bd',hair:'#24222e',top:'#6f93b8',arm:'#6f93b8',leg:'#59543f',style:'bowl'},
 jarvis:{skin:'#c99a7b',hair:'#2b2320',top:'#5f7a66',arm:'#5f7a66',leg:'#33363d',style:'hood'},
 molly:{skin:'#f0cbb0',hair:'#9a7350',top:'#d8b978',arm:'#d8b978',leg:'#6d5a5a',style:'bob'},
 girlA:{skin:'#cfc3c0',hair:'#8f8590',top:'#aba2ac',arm:'#aba2ac',leg:'#7f7682',style:'long'},
 girlB:{skin:'#c9bdb9',hair:'#756b78',top:'#aba2ac',arm:'#aba2ac',leg:'#7f7682',style:'pony'},
 astro:{style:'astro'},suit:{style:'astro',mat:1},
 teacher:{skin:'#e9c3a6',hair:'#3b2b2b',top:'#7c5a78',arm:'#7c5a78',leg:'#3a3340',style:'bun'},
 dad:{skin:'#e0b394',hair:'#3a3048',top:'#b8893f',arm:'#b8893f',leg:'#4a4458',style:'short'},
 kid:{skin:'#f2cdb8',hair:'#3a3048',top:'#ffd98a',arm:'#ffd98a',leg:'#8a7c9c',style:'kid'},
 stA:{skin:'#cfc3c0',hair:'#6f6672',top:'#9c94a3',arm:'#9c94a3',leg:'#77707f',style:'long'},stB:{skin:'#cfc3c0',hair:'#857a86',top:'#8f8796',arm:'#8f8796',leg:'#6c6573',style:'mess'},stC:{skin:'#cfc3c0',hair:'#5f5763',top:'#a39ba8',arm:'#a39ba8',leg:'#77707f',style:'mess'},stD:{skin:'#cfc3c0',hair:'#93878f',top:'#b3abb5',arm:'#b3abb5',leg:'#7f7682',style:'bob'},
 stE:{skin:'#cfc3c0',hair:'#6b6170',top:'#9c94a3',arm:'#9c94a3',leg:'#77707f',style:'pony'},stF:{skin:'#cfc3c0',hair:'#786d7a',top:'#aba2ac',arm:'#aba2ac',leg:'#6c6573',style:'mess'},girlC:{skin:'#cfc3c0',hair:'#6f6672',top:'#aba2ac',arm:'#aba2ac',leg:'#7f7682',style:'bob'}
};
LOOK.astraL={...LOOK.astra,arm:'#5b5860'};LOOK.stA2=LOOK.stF;LOOK.stB2=LOOK.stB;LOOK.stD2=LOOK.stD;
const cache={};
const rgb=c=>c=='#fff'?[255,255,255]:[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),tint=(c,f)=>'#'+rgb(c).map(v=>Math.max(0,Math.min(255,Math.round(f<1?v*f:v+(255-v)*(f-1)))).toString(16).padStart(2,'0')).join('');
/* người pixel kiểu chibi, ô 32x48, chấm từng điểm nên không bị nhoè; viền và bóng tự thêm */
/* Molly từ Chapter 6: tóc tự cắt, đuôi nhuộm hồng không đều */
let boToc=0;const TOCM=[[37,20],[47,9],[58,26],[142,8],[153,28],[163,14]];
/* một lọn tóc ở chân tóc: viền mực, màu nâu, chót hồng */
const lonToc=(x,l)=>{const q=x<100?-1:1,y=150,P=[[x-q*2,y-26],[x,y],[x+q*2.5,y+14+l]];ink(P,12,{a:.9,b:.12});ink(P,8.2,{col:'#b08a66',a:.9,b:.12});ink([[x+q*.4,y+4+l*.4],[x+q*2.5,y+13+l]],6.6,{col:'#d0649c',a:.9,b:.1});ink([[x-q,y-16],[x+q,y+4]],1.2,{col:'#e2c39a'})};
const tocCat=k=>{for(const[x,l]of TOCM)lonToc(x,k>1?6:l)};
function nhuomDuoi(s){const c=mk(44,60),g=c.getContext('2d');g.drawImage(s,0,0);const d=g.getImageData(0,0,44,60),a=d.data;for(let x=0;x<44;x++){let y=-1;for(let j=14;j<46;j++){const i=(j*44+x)*4,r=a[i],q=a[i+1],b=a[i+2];if(a[i+3]&&r>90&&r>q*1.12&&q>b*1.18&&r<190)y=j}if(y<24)continue;const n=3+(x*7%4);for(let j=y-n;j<=y;j++){const i=(j*44+x)*4;if(a[i+3]&&a[i]>90&&a[i]>a[i+1]*1.12&&a[i]<190){a[i]=208;a[i+1]=92;a[i+2]=150}}}g.putImageData(d,0,0);return c}
const sprite0=(w,d,f)=>{const t=S.f.tocmoi;S.f.tocmoi=0;const r=sprite(w,d,f);S.f.tocmoi=t;return r};
function sprite(who,dir,fr){
 if(who=='molly'&&S.f.tocmoi)who='mollyC';const key=who+dir+fr;if(cache[key])return cache[key];if(who=='mollyC')return cache[key]=nhuomDuoi(sprite0('molly',dir,fr));
 const L=LOOK[who],flip=dir=='left',d=flip?'right':dir,W=44,H=60,B=new Array(W*H).fill(null);
 const set=(x,y,c)=>{x+=6;y+=6;if(flip)x=W-1-x;if(x>=0&&y>=0&&x<W&&y<H)B[y*W+x]=c},get=(x,y)=>{x+=6;y+=6;if(flip)x=W-1-x;return x>=0&&y>=0&&x<W&&y<H?B[y*W+x]:null};
 const P=(c,x,y,w=1,h=1)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(x+i,y+j,c)};
 const E=(c,cx,cy,rx,ry,f)=>{for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1&&(!f||f(x,y)))set(x,y,typeof c=='function'?c(x,y):c)};
 const F=(c,p)=>{let a=99,b=-99;for(const q of p){a=Math.min(a,q[1]);b=Math.max(b,q[1])}for(let y=a;y<=b;y++)for(let x=-6;x<38;x++){let n=0;for(let i=0,j=p.length-1;i<p.length;j=i++){const[xi,yi]=p[i],[xj,yj]=p[j];if((yi>y+.01)!=(yj>y+.01)&&x<(xj-xi)*(y+.01-yi)/(yj-yi)+xi)n^=1}if(n)set(x,y,c)}},M=(c,p)=>{F(c,p);F(c,p.map(([x,y])=>[32-x,y]))};
 const EYE='#2a1f35',up=d=='up',dn=d=='down',sd=d=='right';
 if(L.style=='astro'){ /* L.mat: bộ đồ của Astra, kính trong nên thấy mặt và tóc */
  const A='#f8f7fb',S='#c9c8dd',S2='#a3a4c6',G2='#8587ab',G3='#5f5d80',HG='#b83c8a',o=fr?1:0;
  if(up)P(G2,5,26+o,22,15);if(sd){P(G2,2,26+o,9,15);P(G3,2,39+o,9,2);P(S,4,29+o,4,4)}
  P(A,9,39,6,fr==1?4:7);P(A,17,39,6,fr==2?4:7);for(const[x,f]of[[9,1],[17,2]]){P(S2,x,fr==f?40:43,6,3);P(G3,x-(sd?0:x<12?1:0),fr==f?42:45,sd?8:7,1);P(S,x+5,39,1,3)}
  P(A,8,28+o,16,11);P(S,8,28+o,2,11);P(G2,8,37+o,16,2);P('#efeef6',14,37+o,4,2);
  if(sd){const a=fr==1?-3:fr==2?3:0;P(A,13+a,30+o,6,7);P(S,13+a,30+o,1,7);P(S2,13+a,36+o,6,1);P(G2,13+a,37+o,6,3)}else{P(A,4,29+o,4,8);P(A,24,29+o,4,8);P(S,4,30+o,1,6);P(S,27,30+o,1,6);P(S2,4,36+o,4,1);P(S2,24,36+o,4,1);P(G2,4,37+o,4,3);P(G2,24,37+o,4,3);P(L.mat?HG:'#f3c65a',25,31+o,2,2)}
  if(up){P('#a9abc8',7,27+o,18,13);P('#dcdcec',10,29+o,12,4);P(G3,12,30+o,8,1);P(G2,9,35+o,4,4);P(G2,19,35+o,4,4);P('#f08a3c',15,35+o,2,2)}
  if(dn){P(G3,10,28+o,2,7);P(G3,20,28+o,2,7);P('#dcdcec',12,31+o,8,5);P(HG,13,32+o,2,2);P('#f08a3c',16,32+o,2,2);P(G3,13,35+o,5,1)}
  P(G2,8,26+o,16,3);P(S,10,27+o,12,1);
  if(!L.mat){const ax=sd?9:27;P(G3,ax,-2+o,1,7);P(HG,ax-1,-4+o,3,3);P('#e58bc0',ax-1,-4+o)}
  if(!sd){E(S2,1.5,15+o,2.6,6);E(S2,29.5,15+o,2.6,6)}
  E(A,15.5,14+o,14.5,13.5);E(S,15.5,14+o,14.5,13.5,(x,y)=>((x-13)/14)**2+((y-o-12)/13)**2>1);E(S2,15.5,14+o,14.5,13.5,(x,y)=>((x-11.6)/14.6)**2+((y-o-10.6)/13.8)**2>1);
  for(const[x,y]of[[22,24],[24,22],[19,25],[26,19]])P('#8f97c4',x,y+o,2,1);if(L.mat){if(up)P(HG,15,1+o,2,25);if(dn)P(HG,15,1+o,2,5);if(sd)P(HG,6,3+o,2,20)}
  const vis=(x,y)=>{y-=o;const n=(x*7+y*13)%5;return y<9?'#3a2a66':y<11?(n?'#7a3f92':'#3a2a66'):y<14?(n>1?'#b8468f':'#7a3f92'):y<16?'#e8774f':y<18?'#fbc868':(x+y)%4?'#2b3c66':'#e98a5c'},kg='#4a3f78';
  if(dn){E(EYE,15.5,15+o,11.5,9.5);E(L.mat?kg:vis,15.5,15+o,10.5,8.5)}
  if(sd){E(EYE,20.5,15+o,9.5,9.5,x=>x>12);E(L.mat?kg:vis,21,15+o,8.5,8.5,x=>x>14&&x<29)}
  if(who=='suit'&&!up){const sk='#faf1ec',hr='#433a58',cx=dn?15.5:21.5;E(sk,cx,16+o,dn?9.5:7.5,7.5);if(dn){F(hr,[[5,13],[7,20],[9,13],[12,16],[14,12],[17,16],[19,12],[22,16],[24,13],[26,20],[27,13],[22,6],[10,6]].map(([x,y])=>[x,y+o]));P(EYE,11,15+o,2,4);P(EYE,19,15+o,2,4);P('#fff',11,15+o);P('#fff',19,15+o);P('#f39aa4',8,20+o,3,1);P('#f39aa4',21,20+o,3,1);P('#b83c8a',18,8+o,1,4);P('#b83c8a',8,10+o,1,5)}else{F(hr,[[13,9],[13,21],[16,23],[17,14],[20,17],[22,12],[25,15],[28,12],[24,6],[17,6]].map(([x,y])=>[x,y+o]));P(EYE,23,15+o,2,4);P('#fff',23,15+o);P('#f39aa4',21,20+o,3,1);P(PINK,13,20+o,2,3)}}
  if(dn){P('#fff',8,9+o,3,2);P('#fff',7,11+o,1,3)}if(sd){P('#fff',24,8+o,3,1);P('#fff',26,9+o,1,3)}
 }else{
  const st=L.style,kid=st=='kid'||st=='be'?4:0,o=(fr?1:0)+kid,hr=L.hair,hl=tint(hr,1.22),sk=L.skin,q=p=>p.map(([x,y])=>[x,y+o]),h=p=>F(hr,q(p)),m=p=>M(hr,q(p)),hood=st=='hood'?'#4f6b58':0;
  // tóc sau lưng
  if(dn){if(st=='wolf')m([[6,9],[2,18],[-3,27],[3,26],[-1,33],[5,31],[4,38],[9,33],[12,27],[12,9]]);if(st=='bob')m([[5,10],[2,18],[2,28],[8,30],[10,26],[10,10]]);if(st=='kid')m([[5,10],[2,18],[2,25],[8,27],[10,24],[10,10]]);if(st=='long')m([[5,10],[2,18],[1,33],[6,35],[10,30],[10,10]]);if(hood)E(hood,15.5,15+o,14.5,14)}
  // thân
  const ly=39,sh_='#2d2638';
  if(sd){const a=fr==1?10:fr==2?17:13,b=fr==1?17:fr==2?10:14;P(tint(L.leg,.82),b,ly,5,fr?6:7);P(L.leg,a,ly,5,7);P(sh_,a,44,6,2);if(fr)P(sh_,b,43,6,2)}else{P(L.leg,10,ly,5,fr==1?4:7);P(L.leg,17,ly,5,fr==2?4:7);P(sh_,10,fr==1?41:44,5,2);P(sh_,17,fr==2?41:44,5,2)}
  const ty=27+o,th=12-kid;
  if(sd){P(L.top,11,ty,10,th);const a=fr==1?-3:fr==2?3:0;P(tint(L.arm,.9),14+a,ty+3,4,7-kid/2);P(sk,14+a,ty+9-kid,4,2)}else{P(L.top,10,ty,12,th);P(L.top,9,ty+1,14,th-2);P(L.arm,6,ty+2,3,7-kid/2);P(L.arm,23,ty+2,3,7-kid/2);P(tint(L.top,.8),9,ty+4,1,th-5);P(tint(L.top,.8),22,ty+4,1,th-5);P(sk,6,ty+9-kid/2,3,2);P(sk,23,ty+9-kid/2,3,2)}
  if(st=='wolf'){const x0=sd?11:9,w_=sd?10:14;if(dn){P('#2f2b33',13,ty,6,8);P('#d9d6dc',15,ty+3,2,1);P('#d9d6dc',16,ty+2,1,3)}P('#d9d6dc',x0+1,ty+8,w_-2,1);P('#5f5d70',x0,ty+9,w_,4);P('#5f5d70',x0-1,ty+11,w_+2,2);for(let i=0;i<w_;i+=3)P('#8c8a9e',x0+i,ty+9,1,4);P('#3c3a48',x0-1,ty+11,w_+2,1);if(who=='astra')for(const y of[2,4,6])if(!sd)P(EYE,6,ty+y,3,1);else P(EYE,14+(fr==1?-3:fr==2?3:0),ty+1+y,4,1);if(!sd)P('#5b5860',23,ty+2,3,7);if(!fr&&!sd){P('#f4ece4',11,41,2,1);P('#f4ece4',19,42,2,1)}}
  if(who=='molly'&&dn){P('#fffaf0',13,ty+2,6,9);P('#fffaf0',11,ty+1,10,2)}if(who=='takeru'&&dn){P('#fff',11,ty+1,4,3);P('#fff',17,ty+1,4,3)}if(who=='harris'&&dn){P('#4a4355',11,ty+1,3,6);P('#4a4355',18,ty+1,3,6);P('#e6e1ec',15,ty+4,2,2)}if(hood&&dn){P('#efe9dc',13,ty+3,1,5);P('#efe9dc',18,ty+3,1,5);P(tint(L.top,.82),11,ty+8,10,1)}if(st=='bun')P(tint(L.top,.9),7,ty+10,18,4);if(kid&&!sd)P(tint(L.top,1.3),9,ty+6,14,1);
  // đầu
  E(sk,15.5,17+o,12,10.5);if(!up)P(tint(sk,.8),12,27+o,8,1);
  if(!up){if(dn){for(const x of[10,20]){P(EYE,x,18+o,2,5);P('#fff',x,18+o)}P('#f3a0a4',6,23+o,3,1);P('#f3a0a4',23,23+o,3,1);P(tint(sk,.72),15,25+o,2,1)}else{P(EYE,22,18+o,2,5);P('#fff',22,18+o);P('#f3a0a4',20,23+o,3,1)}}
  // tóc trước
  const soc=(x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++){const x=Math.round(x0+(x1-x0)*(y-y0)/(y1-y0));if(get(x,y+o)==hr)set(x,y+o,'#b83c8a')}};const cap=(y,rx=13.5,ry=12)=>E(hr,15.5,13+o,rx,ry,(a,b)=>b<=y+o),back=(y,rx=13.5,ry=13)=>E(hr,15.5,15+o,rx,ry,(a,b)=>b<=y+o);
  if(st=='wolf'){if(dn){cap(13);h([[2,9],[-1,16],[-3,21],[2,21],[6,19],[9,16],[11,12],[12,7]]);h([[30,9],[32,15],[36,19],[30,20],[26,19],[23,16],[20,12],[19,7]]);h([[9,10],[8,18],[12,13]]);h([[11,8],[13,15],[14,21],[18,15],[20,8]]);h([[20,10],[24,17],[23,11]]);soc(17,7,14,20);soc(8,7,4,19);soc(23,6,26,18);P(AE.end,-3,20+o,3,1);P(AE.end,32,19+o,3,1)}if(up){back(28);soc(9,9,6,28);soc(21,8,24,28);h([[2,14],[1,26],[0,32],[5,30],[6,36],[10,33],[13,37],[16,33],[19,37],[22,33],[26,36],[27,30],[32,32],[31,26],[30,14]])}if(sd){cap(13);h([[2,12],[0,21],[-5,28],[1,27],[-3,34],[4,32],[4,38],[9,33],[11,27],[12,17],[13,10]]);h([[11,11],[13,19],[16,15],[18,18],[21,14],[25,18],[29,12]]);soc(21,6,18,17);soc(13,9,13,18)}
   for(let y=(up?27:24)+o;y<42+o;y++)for(let x=-6;x<38;x++)if(get(x,y)==hr){const d=y-o-(up?27:24),j=[0,2,1,3,1,0,2][(x+14)%7];if(d>j)set(x,y,d>j+6?'#d77fb6':d>j+1?'#c4448f':'#843068')}if(dn){P(EYE,8,17+o,3,1);P(EYE,21,17+o,3,1);P('#8a5560',14,25+o,3,1)}if(sd)P(EYE,23,17+o,4,1);if(!up){P('#fff',sd?13:4,24+o);if(dn)P('#fff',27,24+o);P('#fff',sd?13:5,26+o)}if(dn)P(EYE,12,28+o,8,1)}
  if(st=='mess'){for(const p of[[[5,8],[3,1],[10,4]],[[9,4],[13,-4],[17,3]],[[15,3],[22,-2],[23,5]],[[21,4],[30,1],[28,11]],[[3,15],[-1,10],[5,7]],[[27,8],[33,11],[28,16]]])h(p);if(dn){cap(13);h([[2,12],[4,21],[7,15],[10,19],[13,14],[17,18],[20,14],[24,19],[27,21],[30,12]])}if(up){back(25);h([[3,20],[6,29],[10,26],[14,30],[18,26],[22,30],[26,27],[29,20]])}if(sd){cap(13);h([[2,12],[2,22],[5,27],[7,23],[10,25],[11,16],[12,10]]);h([[11,11],[13,18],[16,14],[19,18],[22,13],[26,17],[29,12]])}}
  if(st=='bowl'){const gl=(x)=>{P(EYE,x,17+o,7,7);P('#eef4ff',x+1,18+o,5,5);P(EYE,x+3,18+o,2,5);P('#fff',x+3,18+o)};if(dn){cap(15);h([[2,14],[2,25],[6,25],[6,14]]);h([[26,14],[26,25],[30,25],[30,14]]);P(hr,4,14+o,24,2);for(const x of[7,13,19,25])P(hr,x,16+o,3,1);gl(7);gl(18);P(EYE,14,19+o,4,1)}if(up){back(27,14,13);P(hr,2,15+o,28,11)}if(sd){cap(15);h([[2,13],[2,25],[10,26],[11,20],[12,12]]);P(hr,11,14+o,18,2);P(EYE,13,19+o,7,1);gl(20)}}
  if(hood){if(dn){E(tint(hood,.72),15.5,15.5+o,12.5,12);E(sk,15.5,17.5+o,11,10);for(const x of[10,20]){P(EYE,x,18+o,2,5);P('#fff',x,18+o)}P('#d58a80',6,23+o,3,1);h([[4,12],[5,20],[8,15],[11,19],[13,15],[17,22],[19,18],[22,25],[25,19],[27,22],[28,12],[22,5],[10,5]]);P(tint(sk,.72),14,25+o,2,1)}if(up){E(hood,15.5,15+o,14.5,14);P(tint(hood,.82),15,2+o,2,24);F(tint(hood,.82),q([[6,27],[26,27],[20,34],[12,34]]))}if(sd){E(hood,14,15+o,14.5,14);E(tint(hood,.72),19,16+o,10,11,x=>x>13);E(sk,19.5,17+o,9,10,x=>x>15);P(EYE,23,18+o,2,5);P('#fff',23,18+o);h([[14,8],[15,19],[18,15],[21,20],[24,16],[27,20],[28,12],[22,6]])}}
  if(st=='bob'){if(dn){cap(10);h([[2,10],[3,23],[6,19],[13,15],[17,8],[21,13],[26,18],[29,23],[30,10]])}if(up){back(28);P(hr,2,14+o,28,15);h([[2,27],[4,31],[28,31],[30,27]])}if(sd){cap(11);h([[2,11],[1,28],[9,30],[11,21],[13,9]]);h([[13,9],[15,15],[21,16],[27,18],[29,11]])}}
  if(st=='long'){if(dn){cap(13);h([[2,12],[4,21],[6,17],[11,18],[16,16],[21,18],[26,17],[28,21],[30,12]])}if(up){back(27);P(hr,2,14+o,28,20)}if(sd){cap(13);h([[2,12],[1,33],[8,35],[10,22],[13,10]]);h([[13,10],[16,18],[22,17],[28,18],[29,11]])}}
  if(st=='bun'){E(hr,15.5,1+o,5.5,4.5);if(dn){cap(12);h([[2,12],[4,20],[9,15],[16,14],[23,15],[28,20],[30,12]])}if(up)back(25);if(sd){cap(12);h([[2,12],[4,24],[9,24],[12,12]]);h([[13,10],[16,16],[27,17],[29,11]])}}
  if(st=='short'||st=='be'){if(dn){cap(12);h([[2,12],[3,19],[8,15],[15,17],[20,13],[28,19],[30,12]])}if(up)back(23);if(sd){cap(12);h([[2,12],[4,22],[10,22],[13,12]]);h([[13,10],[17,16],[22,14],[28,17],[29,11]])}}
  if(st=='kid'){if(dn){cap(14);h([[2,12],[3,22],[6,17],[11,18],[16,17],[21,18],[26,17],[29,22],[30,12]])}if(up){back(25);P(hr,2,14+o,28,12)}if(sd){cap(14);h([[2,12],[1,25],[9,27],[11,20],[13,10]]);h([[13,10],[16,18],[22,17],[28,18],[29,11]])}if(!up){P(PINK,21,7+o,6,4);P('#ffc0d2',23,8+o,2,2)}}
  if(st=='pony'){if(dn){cap(13);h([[2,12],[4,21],[7,16],[16,17],[25,16],[28,21],[30,12]]);h([[26,6],[32,9],[33,24],[28,20]])}if(up){back(25);h([[12,8],[20,8],[21,34],[16,37],[11,34]])}if(sd){cap(13);h([[2,12],[4,22],[10,22],[14,12]]);h([[5,5],[-2,9],[-4,25],[1,23],[5,15]]);h([[13,10],[16,17],[28,17],[29,11]])}}
  // vệt sáng trên tóc
  if(!hood&&!up)for(const[x,y,w]of[[8,6,5],[6,7,4],[5,8,3],[16,5,3]])for(let i=0;i<w;i++)if(get(x+i,y+o)==hr)set(x+i,y+o,hl);
 }
 const c=mk(W,H),g=c.getContext('2d'),im=g.createImageData(W,H),at=(x,y)=>x>=0&&y>=0&&x<W&&y<H?B[y*W+x]:null;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let v=at(x,y),i=(y*W+x)*4,a;if(v){a=rgb(v);if(v!=EYE&&v!='#fff'&&(!at(x,y+1)||!at(x+1,y)||!at(x,y+2)))a=a.map((n,k)=>n*[.82,.78,.88][k])}else if(at(x-1,y)||at(x+1,y)||at(x,y-1)||at(x,y+1))a=[42,31,53];if(a){im.data.set([a[0],a[1],a[2],255],i)}}
 g.putImageData(im,0,0);return cache[key]=c;
}

/* ---------- PORTRAITS & HÌNH VẼ (khung 200x200, nét bút rung nhẹ như lật giấy) ---------- */
let G,seed=0,cnt=0;
const LINE='#1f1a24';
const jit=(v,a=1.5)=>v+(hash(++cnt*3.3+seed*91)-.5)*a;
/* đường cong qua mọi điểm; điểm có số thứ ba = 1 là góc nhọn (đuôi tóc, cổ áo) */
function curve(P,close,a=1){const q=P.map(p=>[jit(p[0],a),jit(p[1],a),p[2]]),n=q.length,at=i=>close?q[(i+n)%n]:q[Math.max(0,Math.min(n-1,i))];G.beginPath();G.moveTo(q[0][0],q[0][1]);
 for(let i=0;i<(close?n:n-1);i++){const p0=at(i-1),p1=at(i),p2=at(i+1),p3=at(i+2),c1=p1[2]?[p1[0]+(p2[0]-p1[0])/3,p1[1]+(p2[1]-p1[1])/3]:[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=p2[2]?[p2[0]-(p2[0]-p1[0])/3,p2[1]-(p2[1]-p1[1])/3]:[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];G.bezierCurveTo(...c1,...c2,p2[0],p2[1])}if(close)G.closePath()}
/* mảng màu: tô, đổ bóng trong lòng, gạch chì, rồi viền hai lượt nét */
function blob(P,fill,o={}){const s0=cnt;curve(P,1,o.a);if(fill){G.fillStyle=fill;G.fill()}if(o.in){G.save();G.clip();o.in();G.restore();const s1=cnt;cnt=s0;curve(P,1,o.a);cnt=s1}
 if(o.lw!==0){G.lineJoin='round';G.lineCap='round';G.strokeStyle=o.col||LINE;G.lineWidth=o.lw||2.6;G.stroke();if(!o.clean){curve(P,1,2.6);G.globalAlpha=.45;G.lineWidth=.9;G.stroke();G.globalAlpha=1}}}
/* nét cọ: dày ở giữa, nhọn hai đầu */
function ink(P,w=3,o={}){const q=P.map(p=>[jit(p[0],.9),jit(p[1],.9)]),n=q.length,S=[];for(let i=0;i<n-1;i++){const p0=q[Math.max(0,i-1)],p1=q[i],p2=q[i+1],p3=q[Math.min(n-1,i+2)];for(let k=0;k<8;k++){const t=k/8,t2=t*t,t3=t2*t;S.push([0,1].map(j=>.5*(2*p1[j]+(p2[j]-p0[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*t3)))}}S.push(q[n-1]);
 const m=S.length,A=[],B=[],a=o.a??.35,b=o.b??.35;for(let i=0;i<m;i++){const u=i/(m-1),p=S[Math.max(0,i-1)],r=S[Math.min(m-1,i+1)],L=Math.hypot(r[0]-p[0],r[1]-p[1])||1,h=w/2*Math.min(1,a?u/a*.88+.12:1,b?(1-u)/b*.88+.12:1),nx=-(r[1]-p[1])/L*h,ny=(r[0]-p[0])/L*h;A.push([S[i][0]+nx,S[i][1]+ny]);B.unshift([S[i][0]-nx,S[i][1]-ny])}
 G.beginPath();A.concat(B).forEach((p,i)=>i?G.lineTo(...p):G.moveTo(...p));G.closePath();G.fillStyle=o.col||LINE;G.fill()}
/* gạch chì chéo trong một vùng */
function hatch(x,y,w,h,col='rgba(42,31,53,.22)',gap=5,lw=1.1,sl=.7){G.strokeStyle=col;G.lineWidth=lw;G.lineCap='round';G.beginPath();for(let i=-h*sl;i<w;i+=gap){const a=jit(x+i,2.4),e=hash(i*7+seed)*.18;G.moveTo(a+h*sl*(1-e),y+h*e);G.lineTo(a+h*sl*e,y+h*(1-e))}G.stroke()}
/* ba hàm cũ, dùng cho đồ vật và tranh trong truyện */
function shape(pts,fill,smooth=1,lw=4,close=1){
 const q=pts.map(p=>[jit(p[0]),jit(p[1])]),n=q.length,path=d=>{G.beginPath();const z=d?q.map(p=>[jit(p[0],2.8),jit(p[1],2.8)]):q;
  if(smooth&&close){const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];G.moveTo(...m(z[n-1],z[0]));for(let i=0;i<n;i++)G.quadraticCurveTo(...z[i],...m(z[i],z[(i+1)%n]))}
  else if(smooth&&n==3){G.moveTo(...z[0]);G.quadraticCurveTo(...z[1],...z[2])}else{G.moveTo(...z[0]);for(let i=1;i<n;i++)G.lineTo(...z[i])}if(close)G.closePath()};
 path();if(fill){G.fillStyle=fill;G.fill();if(lw&&close){let a=1e4,b=1e4,c=-1e4,d=-1e4;for(const p of q){a=Math.min(a,p[0]);b=Math.min(b,p[1]);c=Math.max(c,p[0]);d=Math.max(d,p[1])}if(c-a>26&&d-b>20){G.save();G.clip();const k=cnt;hatch(a+(c-a)*.45,b+(d-b)*.5,c-a,d-b,'rgba(42,31,53,.13)',6.5,1.2);cnt=k;G.restore();cnt-=n*2;path()}}}
 if(lw){G.lineWidth=lw*.78;G.strokeStyle=LINE;G.lineJoin=G.lineCap='round';G.stroke();if(lw>2.6){path(1);G.globalAlpha*=.4;G.lineWidth=.9;G.stroke();G.globalAlpha=Math.min(1,G.globalAlpha/.4)}}
}
const line=(a,b,c,lw=4)=>shape([a,b,c],0,1,lw,0);
const oval=(x,y,r,s,fill,lw=0)=>{G.beginPath();G.ellipse(jit(x),jit(y),r,s,0,0,7);if(fill){G.fillStyle=fill;G.fill()}if(lw){G.lineWidth=lw*.8;G.strokeStyle=LINE;G.stroke()}};

const rgba=(c,a)=>`rgba(${rgb(c).join()},${a})`;
const BG={astra:['#c9b6dc','#a892c4'],harris:['#eeb093','#dc8f74'],takeru:['#b4cfe4','#92b3d0'],jarvis:['#b4c9b0','#93ad90'],molly:['#f0dca6','#dfc27e'],astro:['#1b2350','#3a2a6b'],dad:['#eeb673','#d9955a'],kid:['#f7d9a0','#eec07a']};
const ASK='#faf7f2';
const poly=(c,P)=>{G.fillStyle=c;G.beginPath();P.forEach((p,i)=>i?G.lineTo(...p):G.moveTo(...p));G.fill()};
let hk=0;const hr_=()=>hash(++hk*1.731+4.2);
const spline=(P,n=18)=>{const S=[],L=P.length;for(let i=0;i<L-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(L-1,i+2)];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;S.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}S.push(P[L-1]);return S};
/* ==================== NÉT CHÌ VÀ SÁP MÀU TRÊN GIẤY ==================== */
const GIAY='#f8f7f2',MUC='#1d1a20';
/* thớ giấy: hạt lấm tấm lộ ra chỗ tô đậm, trên nền sáng thì không thấy */
let thoGiay;function tho(g,w,h,k=1,z=1){if(!thoGiay){const c=thoGiay=mk(360,360),q=c.getContext('2d'),d=q.createImageData(360,360),n=new Float32Array(129600);for(let i=0;i<129600;i++)n[i]=hash(i*.731+1.7);for(let y=0;y<360;y++)for(let x=0;x<360;x++){const a=(i,j)=>n[((y+j+360)%360)*360+(x+i+360)%360],v=(a(0,0)*1.3+a(1,0)+a(0,1)+a(-1,0)*.6+a(0,-1)*.6+a(1,-1)*.5)/5,e=Math.max(0,v-.49)*2.1;d.data.set([250,248,242,Math.min(150,e*255)],(y*360+x)*4)}q.putImageData(d,0,0)}
 g.save();g.globalAlpha*=k;g.scale(z,z);g.fillStyle=g.createPattern(thoGiay,'repeat');g.fillRect(0,0,w/z,h/z);g.restore()}
const rnd=(a,b)=>a+(b-a)*hr_();
/* tô sáp: nhiều nét xiên chồng nhau, f(x,y) trả về độ đậm 0..1 */
function sap(x0,y0,w,h,cs,n,a,f,l=34,lw=1.5,al=.42){G.save();G.lineCap='round';const ca=Math.cos(a),sa=Math.sin(a);for(let i=0;i<n;i++){const x=x0+hr_()*w,y=y0+hr_()*h,d=f?f(x,y):1;if(hr_()>d)continue;const L=l*rnd(.5,1.1),b=rnd(-.08,.08),c=cs[hr_()*cs.length|0];ink([[x-ca*L/2,y-sa*L/2],[x+b*L,y+b*L],[x+ca*L/2,y+sa*L/2]],lw*rnd(.6,1.3),{col:rgba(c,al*rnd(.6,1.2)),a:.15,b:.3})}G.restore()}
const khungMuc=(w,h,k=1)=>{hk=40;for(let i=0;i<3;i++){const e=()=>rnd(.6,3.2)*k;for(const P of[[[-3,e()],[w/2,e()],[w+3,e()]],[[-3,h-e()],[w/2,h-e()],[w+3,h-e()]],[[e(),-3],[e(),h/2],[e(),h+3]],[[w-e(),-3],[w-e(),h/2],[w-e(),h+3]]])ink(P,2.6*k,{col:rgba(MUC,.85),a:0,b:0})}};
const AE={end:'#b83c8a'};
/* ---- chân dung: hình chì màu đã vẽ sẵn, mỗi người một lớp nền và một ô cho từng nét mặt ---- */
const FIG={},napHinh=Promise.all(Object.keys(HINH).map(k=>new Promise(r=>{const i=FIG[k]=new Image;i.onload=i.onerror=r;i.src='data:image/webp;base64,'+HINH[k]}))),O_MAT={astra:[172,212,262,252],_:[150,215,300,255]};
function nenGiay(who,m){const A=who=='astra',k=A?(m=='shut'?'ok':m):who!='astro'&&m=='panic'||(who!='astro'&&m=='down'&&!['sep','mej','me'].includes(who))?m+'2':who;G.drawImage(FIG['nen_'+k]||FIG['nen_'+({sep:'takeru',mej:'harris',me:'takeru'}[who]||who)],0,0,200,200)}
function face_(who,m){if(FIG[who]){const o=O_MAT[who]||O_MAT._,p=FIG[who+'_'+m]||FIG[who+'_ok'];G.save();const k=seed%3;if(k){G.translate(100,110);G.rotate(k==1?.0022:-.0018);G.translate(-100+(k==1?.22:-.2),-110)}G.drawImage(FIG[who],0,0,200,200);if(p)G.drawImage(p,o[0]/3,o[1]/3,o[2]/3,o[3]/3);if(who=='molly'&&S.f.tocmoi&&!boToc)tocCat(S.f.tocmoi);G.restore();return}
 if(who=='astro'){G.save();const k=seed%3;if(k){G.translate(100,110);G.rotate(k==1?.0022:-.0018);G.translate(-100+(k==1?.22:-.2),-110)}muPG();G.restore()}
}
/* ---- phi hành gia: cùng nét chì với mọi người. Trong kính chỉ có bóng biển, không bao giờ thấy mặt ---- */
const anh_=(k,x,y,w,h)=>G.drawImage(FIG[k],x,y,w,h);
/* mặt Astra sau lớp kính, theo khung 200x160 của chiếc mũ */
const trongMu=m=>{G.save();G.beginPath();G.ellipse(100,87,61,53,0,0,7);G.clip();G.translate(27.5,17.6);G.scale(.725,.725);face_('astra',m);G.restore()};
/* mũ và vai cỡ chân dung 200x200; có m thì kính trong, thấy mặt Astra */
function muPG(m){if(m){anh_('pg_day',0,0,200,200);G.save();G.translate(9,4);G.scale(.91,.91);trongMu(m);G.restore();anh_('pg_kinh2',0,0,200,200)}else anh_('pg_kinh',0,0,200,200);anh_('pg_mu',0,0,200,200)}
/* chỉ chiếc mũ, khung 200x160, tâm kính ở (100,87) */
function muRoi(m){const q=[-9.9,-4.4,219.8,219.8];anh_('pg_day',...q);if(m)trongMu(m);anh_('pg_kinh2',...q);anh_('pg_dau2',0,0,200,160)}
const tayPG=(k,goc,rong=48)=>{if(goc==null)return;G.save();G.translate(100+k*rong,142);G.scale(k,1);G.rotate(goc);anh_('pg_tay',-40,-20,80,140);anh_('pg_gang',-40,-20,80,140);G.restore()};
/* đứng hoặc lơ lửng, khung 200 x 430; c < 1 thì chân ngắn lại */
function thanPG(a=-.12,b=-.12,c=1){const q=FIG.pg_ao,z=q.width/200,e=126*(1-c);anh_('pg_balo',0,0,200,250);tayPG(-1,a);tayPG(1,b);G.drawImage(q,0,264*z,q.width,166*z,0,264,200,166*c);G.drawImage(q,0,0,q.width,266*z,0,0,200,266);anh_('pg_ung',0,-e,200,430);anh_('pg_dau',16,-6,168,134)}
const dungPic={};function dungPG(a,b,c,mono){const k=[a,b,c,mono]+'';if(dungPic[k])return dungPic[k];const o=dungPic[k]=mk(660,720),g0=G;G=o.getContext('2d');G.scale(1.5,1.5);G.translate(120,40);thanPG(a,b,c);if(mono){const g=G,d=mk(660,720);d.getContext('2d').drawImage(o,0,0);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,660,720);g.globalCompositeOperation='multiply';g.fillStyle='#efe4cf';g.fillRect(0,0,660,720);g.globalCompositeOperation='destination-in';g.drawImage(d,0,0)}G=g0;return o}
const facePic={};
function portrait(g,who,m='ok',t=0){ // mỗi nét mặt có 3 tấm, vẽ một lần rồi giữ lại
 const s=calm?0:Math.floor(t*3.4)%3,bl=!calm&&t&&m=='ok'&&who!='dad'&&who!='astro'&&(t+who.length)%4.3<.13,k=who+m+s+bl+(who=='molly'?S.f.tocmoi||'':'');
 if(!facePic[k]){const c=facePic[k]=mk(400,400),o=G;G=c.getContext('2d');G.scale(2,2);seed=s;cnt=0;const b={panic:['#7a3350','#4a1f3c'],blank:['#4a4560','#28233a'],down:BG[who].map(c=>tint(c,.78)),worry:BG[who].map(c=>tint(c,.9))}[who=='astro'||who=='dad'?'':m]||BG[who],q=G.createLinearGradient(0,0,0,200);q.addColorStop(0,b[0]);q.addColorStop(1,b[1]);{nenGiay(who,m);face_(who,bl?'shut':m);if(who!='astra'||['ok','worry','shut'].includes(m))G.drawImage(FIG.vien,0,0,200,200)}G=o}
 g.drawImage(facePic[k],0,0,200,200);
}

/* ---------- ROOMS ---------- */
const R=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const box=(g,c,x,y,w,h)=>{R(g,INK,x-.5,y,w+1,h);R(g,INK,x,y-.5,w,h+1);R(g,c,x,y,w,h);if(h>3&&w>3){R(g,'rgba(255,255,255,.2)',x,y,w,.5);R(g,'rgba(255,255,255,.12)',x,y,.5,h);R(g,'rgba(50,24,70,.16)',x,y+h-1,w,1);R(g,'rgba(50,24,70,.12)',x+w-.5,y,.5,h)}};
/* vẽ phòng ở độ nét 32px một ô, rồi pha màu: bớt gắt, ngả tím, lấm tấm như chì màu */
function paintRoom(){const w=room.w*T*2,h=room.h*T*2,g=bgc.getContext('2d');g.setTransform(2,0,0,2,0,0);room.art(g);{const W=room.w*T,y=room.wall*T;if(room.name!='road'){R(g,'rgba(40,20,60,.2)',0,y,W,2);R(g,'rgba(40,20,60,.12)',0,y+2,W,2.5);R(g,'#2b2238',0,0,W,1.5);R(g,'rgba(40,20,60,.28)',0,0,1.5,room.h*T);R(g,'rgba(40,20,60,.28)',W-1.5,0,1.5,room.h*T)}}const im=g.getImageData(0,0,w,h),a=im.data;for(let i=0,p=0;i<a.length;i+=4,p++){const l=a[i]*.3+a[i+1]*.55+a[i+2]*.15,n=((p*7919^(p>>5)*104729)&31),k=n==0?.93:n==1?1.05:1;for(let c=0;c<3;c++){const v=(l+(a[i+c]-l)*.84)*.93+[18,13,24][c];a[i+c]=v*k}}g.putImageData(im,0,0)}
const shadow=(g,x,y,w,h)=>R(g,'rgba(23,19,28,.22)',x,y,w,h);
let marks=7; // số vạch bút bạc trên lịch
function windowArt(g,x,y,w,h,night){box(g,'#f3ecdf',x,y,w,h);const s=g.createLinearGradient(0,y,0,y+h);s.addColorStop(0,night?'#0e1230':'#9cc6d6');s.addColorStop(1,night?'#2b2f5c':'#f6d9c4');R(g,s,x+2,y+2,w-4,h-4);if(night)for(let i=0;i<9;i++)R(g,'#fff',x+3+hash(i)*(w-6)|0,y+3+hash(i+9)*(h-6)|0,1,1);else{for(const[a,b,c]of[[.08,8,.36],[.14,6.5,.24],[.2,5.5,.1],[.6,14,.3],[.66,12.5,.16]]){R(g,'#fff',x+w*a,y+b,w*c,2);R(g,'rgba(160,170,210,.5)',x+w*a,y+b+1.5,w*c,.5)}}if(night){R(g,'#fff3cf',x+w-11,y+5,4,5);R(g,'#fff3cf',x+w-11.5,y+5.5,5,4);R(g,'#1a1f45',x+w-10,y+4.5,4,4)}R(g,'rgba(255,255,255,.28)',x+w*.6,y+3,1,h-6);R(g,'rgba(255,255,255,.18)',x+w*.66,y+3,2.5,h-6);R(g,'#f3ecdf',x+w/2-1|0,y,2,h);R(g,'rgba(50,24,70,.2)',x+w/2+1|0,y+2,.5,h-4);R(g,INK,x-2,y+h,w+4,2.5);R(g,'#e6dccf',x-1.5,y+h+.5,w+3,1.5)}
function bedroom(g,night){
 const W=160,H=176;R(g,'#6f5a80',0,0,W,48);for(let x=0;x<W;x+=8)R(g,'#79648b',x,0,3,44);R(g,'#4b3b58',0,44,W,4);
 for(let y=48;y<H;y+=8){R(g,(y/8)%2?'#a88a8f':'#a08288',0,y,W,8);R(g,'#8d7179',0,y+7,W,1);for(let i=0;i<4;i++)R(g,'#8d7179',(i*44+(y/8%3)*15)%W,y,1,7)}
 windowArt(g,62,8,36,28,night);R(g,'#26202e',56,5,48,3);R(g,PINK,57,8,6,31);R(g,'#d84472',61,8,2,31);R(g,PINK,97,8,6,31);R(g,'#d84472',97,8,2,31);
 for(let i=0;i<9;i++)R(g,['#ffd98a','#ff9fb8','#a6e3dc'][i%3],4+i*6,4+(i%4==0?0:i%2?2:3),2,2);
 box(g,'#17131c',8,13,18,24);R(g,PINK,10,15,14,12);R(g,'#fff',13,18,2,3);R(g,'#fff',19,18,2,3);R(g,'#fff',14,24,6,1);R(g,'#f3ecdf',11,30,12,1);R(g,'#f3ecdf',11,33,8,1);
 box(g,'#a6e3dc',32,16,14,18);R(g,INK,36,20,6,6);R(g,'#f3ecdf',37,21,1,1);R(g,'#f3ecdf',40,21,1,1);
 box(g,PAPER,114,14,16,20);R(g,PINK,114,14,16,4);for(let i=0;i<marks;i++)marks<9?R(g,'#8892a4',116+(i%4)*3+(i>3?1:0),21+(i>3?6:0),1,4):R(g,'#8892a4',116+(i%5)*2.5+(i/5&1)*.5,19+(i/5|0)*3.8,1,2.8);
 box(g,'#c9b7a0',138,8,16,36);R(g,'#bcd6dc',140,10,12,31);R(g,'#eaf5f5',141,12,3,14);
 shadow(g,4,107,50,4);box(g,'#5b4458',4,54,46,52);box(g,'#f3ecdf',6,56,42,46);R(g,'#fff',10,58,34,11);R(g,'#d9d0dc',10,67,34,2);for(let i=0;i<6;i++)R(g,i%2?'#f3ecdf':'#26202e',6,72+i*5,42,5);R(g,'#17131c',35,60,7,7);R(g,'#17131c',35,57,2,3);R(g,'#17131c',40,57,2,3);R(g,PINK,37,63,1,1);R(g,PINK,40,63,1,1);
 shadow(g,98,82,58,4);box(g,'#7d5a4e',98,58,58,14);box(g,'#5f4239',98,72,58,10);box(g,'#26202e',106,46,22,16);R(g,night?'#5d7fe0':'#ff9fb8',108,48,18,11);R(g,'#fff',110,50,8,1);R(g,'#fff',110,53,12,1);box(g,'#e7dfd2',108,65,18,4);box(g,'#a6e3dc',136,60,7,9);R(g,'#26202e',146,60,6,3);R(g,PINK,146,64,6,3);
 g.fillStyle='#26202e';g.beginPath();g.ellipse(80,130,34,17,0,0,7);g.fill();g.fillStyle='#584269';g.beginPath();g.ellipse(80,130,31,14,0,0,7);g.fill();g.fillStyle=PINK;g.beginPath();g.moveTo(80,140);g.lineTo(69,129);g.quadraticCurveTo(68,121,75,122);g.lineTo(80,126);g.lineTo(85,122);g.quadraticCurveTo(92,121,91,129);g.fill();
 box(g,'#e6d5b8',2,140,22,30);for(let i=0;i<3;i++){R(g,'#b99d7a',3,149+i*10,20,1);for(let j=0;j<6;j++)R(g,['#ff5c8a','#26202e','#6f93b8','#a6e3dc'][(i+j)%4],4+j*3,142+i*10,2,7)}
 box(g,'#3a2d3f',72,170,18,6);R(g,VISOR,86,172,2,2);bedMore(g,night);
}
function bedMore(g,night){ // những thứ nhỏ trong phòng Astra
 for(const[x,n]of[[57,6],[97,6]])for(let i=0;i<n;i+=1.5){R(g,'rgba(110,20,70,.28)',x+i+1,8,.5,31);R(g,'rgba(255,255,255,.22)',x+i,8,.5,31)}R(g,'rgba(110,20,70,.35)',57,37,6,2);R(g,'rgba(110,20,70,.35)',97,37,6,2);R(g,'#4a3f5c',56,5.5,48,.5);R(g,INK,55,4.5,2,4);R(g,INK,103,4.5,2,4);
 g.strokeStyle='#3b2d48';g.lineWidth=.5;g.beginPath();g.moveTo(2,3);for(let i=0;i<9;i++)g.quadraticCurveTo(2+i*6,5.5,5+i*6,4);g.stroke();
 for(let y=49;y<176;y+=8)for(let i=0;i<7;i++){const x=hash(y*3+i)*150|0;R(g,'rgba(70,40,70,.16)',x,y+1+(hash(i+y)*5|0),5+hash(i*y)*9|0,.5)}
 if(!night){g.fillStyle='rgba(255,236,214,.2)';g.beginPath();g.moveTo(64,48);g.lineTo(96,48);g.lineTo(122,120);g.lineTo(78,120);g.fill();g.fillStyle='rgba(120,70,110,.1)';g.fillRect(79,48,2,72)}
 box(g,'#6e5470',3,50,48,7);R(g,'#87698a',4,51,46,1);R(g,INK,2.5,49,3,9);R(g,'#87698a',3,49.5,2,8);R(g,INK,48.5,49,3,9);R(g,'#87698a',49,49.5,2,8);
 R(g,'rgba(50,24,70,.2)',6,70,42,1.5);R(g,'#fff',6,69,42,1);for(const[x,y,w]of[[12,80,9],[28,88,12],[9,95,7],[34,77,8]])R(g,'rgba(120,100,140,.3)',x,y,w,.5);R(g,'rgba(50,24,70,.16)',44,71,4,31);R(g,'#d9d0dc',11,65,9,.5);R(g,'#d9d0dc',22,62,7,.5);
 box(g,'#6a4a40',100,74,18,7);box(g,'#6a4a40',121,74,32,7);R(g,'#d9c27a',108,77,2,1);R(g,'#d9c27a',136,77,2,1);R(g,'#e9e0c8',124,73.5,3,5);R(g,'#e9e0c8',147,73.5,3,5);R(g,'rgba(120,100,70,.4)',124,76,3,.5);
 for(let i=0;i<9;i++)for(let j=0;j<2;j++)R(g,'#9a8f9c',109+i*1.9,65.7+j*1.6,1.2,.8);R(g,'#3f5fb0',108,56,18,3);R(g,'rgba(255,255,255,.25)',108,48,6,11);
 box(g,'#4d3c5c',149,50,3,10);box(g,'#ffd98a',146,46,9,5);R(g,INK,138,62,3,.5);R(g,INK,138,64,2,.5);
 for(let i=0;i<22;i++){const a=i/22*6.283;R(g,'#8a6f9c',80+Math.cos(a)*33.5-.5,130+Math.sin(a)*16.5-.5,1,1.5)}g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=.5;g.beginPath();g.ellipse(80,130,28,12,0,0,7);g.stroke();
 R(g,'#fff',132,126,7,5);R(g,'#b7a9c6',133,127.5,5,.5);R(g,'#b7a9c6',133,129,3,.5);R(g,'#fff',142,140,5,4);R(g,'#b7a9c6',143,141.5,3,.5);
 R(g,'#8d6f8f',2,139,22,1.5);R(g,'#7fa886',16,135,4,4);R(g,'#9cc4a2',15,132.5,2,4);R(g,'#9cc4a2',19,133,2,3);R(g,'#c77f5a',15.5,137,5,3)}
function kidroom(g){ // vẫn căn phòng đó, nhiều năm trước
 const W=160,H=176;R(g,'#d9a66c',0,0,W,48);for(let x=0;x<W;x+=12)for(let y=4;y<42;y+=10)R(g,'#e6bb84',x+(y%20?6:0),y,2,2);R(g,'#8a5a3e',0,44,W,4);
 for(let y=48;y<H;y+=8){R(g,(y/8)%2?'#c7946a':'#bf8b62',0,y,W,8);R(g,'#a87650',0,y+7,W,1);for(let i=0;i<4;i++)R(g,'#a87650',(i*44+(y/8%3)*15)%W,y,1,7)}
 windowArt(g,62,8,36,28,1);R(g,'#8a5a3e',56,5,48,3);R(g,'#a6e3dc',57,8,6,31);R(g,'#a6e3dc',97,8,6,31);
 for(let i=0;i<6;i++){const x=12+i*26,y=6+i%3*4;R(g,'#8a5a3e',x+2,0,1,y);R(g,'#fff1a8',x,y+1,5,3);R(g,'#fff1a8',x+1,y,3,5)}
 box(g,PAPER,8,18,20,16);R(g,'#ff5c8a',16,21,4,8);R(g,VISOR,16,29,4,3);R(g,'#6f93b8',12,23,2,2);R(g,'#6f93b8',23,25,2,2);box(g,PAPER,34,20,14,14);R(g,'#6b3a26',36,28,10,4);R(g,'#8f5436',38,25,6,3);
 shadow(g,4,107,50,4);box(g,'#8a5a3e',4,54,46,52);box(g,'#f3ecdf',6,56,42,46);R(g,'#fff',10,58,34,11);R(g,'#e6d5b8',10,67,34,2);for(let i=0;i<6;i++)R(g,i%2?'#ffe3a3':'#6f93b8',6,72+i*5,42,5);for(let i=0;i<4;i++)R(g,'#fff',10+i*10,75+i%2*12,2,2);
 box(g,'#a5764f',62,62,12,10);R(g,'#7d5a4e',62,72,12,5);box(g,'#fff1a8',64,52,8,8);R(g,'#8a5a3e',67,60,2,3);
 box(g,'#8a5a3e',104,58,44,18);R(g,'#a5764f',106,60,40,6);box(g,'#a6e3dc',110,50,9,8);box(g,'#ff9fb8',122,46,8,12);R(g,INK,124,49,1,1);R(g,INK,127,49,1,1);box(g,VISOR,135,52,10,6);
 g.fillStyle='#7d5a4e';g.beginPath();g.ellipse(84,128,36,17,0,0,7);g.fill();g.fillStyle='#e6bb84';g.beginPath();g.ellipse(84,128,33,14,0,0,7);g.fill();g.fillStyle='#6f93b8';g.beginPath();g.arc(84,128,9,0,7);g.fill();R(g,'#fff1a8',68,127,32,2);
 box(g,'#8a5a3e',66,168,28,10)}
function hallway(g,night){
 const W=352,H=128;R(g,'#cfc4c0',0,0,W,48);R(g,'#f2eae6',0,3,W,1);for(let x=10;x<W;x+=58)R(g,'#bcb0b8',x,0,1,33);R(g,'#a9a0a8',0,34,W,14);R(g,'#e8dfe2',0,33.5,W,.5);R(g,'#7f7682',0,46,W,2);
 for(let y=48;y<H;y+=16)for(let x=0;x<W;x+=16)R(g,(x+y)/16%2?'#dcd3c9':'#cbc0ba',x,y,16,16);
 for(let i=0;i<4;i++){const x=i==3?254:20+i*82;if(i!=2){windowArt(g,x,6,40,26,night);g.fillStyle=night?'rgba(160,190,255,.16)':'rgba(255,244,214,.35)';g.beginPath();g.moveTo(x,50);g.lineTo(x+40,50);g.lineTo(x+22,118);g.lineTo(x-20,118);g.fill()}}
 for(let i=0;i<5;i++){const x=66+i*7;if(i<4){box(g,i==2?'#8f8590':'#988fa0',x,14,6,32);R(g,INK,x+1,18,4,1);R(g,INK,x+1,20,4,1);R(g,PAPER,x+4,30,1,3)}}
 box(g,'#b98f66',178,9,44,26);box(g,PAPER,181,12,11,14);R(g,INK,184,15,2,7);R(g,INK,186,20,4,3);box(g,'#ff9fb8',197,13,9,9);box(g,'#a6e3dc',210,11,9,13);R(g,'#7f7682',198,27,18,1);
 box(g,'#5f4a4a',312,8,22,40);R(g,'#7c6262',314,10,18,36);box(g,'#bcd6dc',318,13,10,10);R(g,VISOR,329,28,2,3);box(g,PAPER,300,14,9,6);R(g,INK,302,16,5,2);
 box(g,'#b0705a',150,57,10,7);R(g,'#c98a70',150,57,10,1.5);for(const[a,b,w,h,c]of[[147,49,6,3,1],[149,45,4,7,0],[153,42,4,12,1],[157,45,4,7,0],[158,50,6,3,1],[151,50,9,6,0]]){R(g,INK,a-.5,b-.5,w+1,h+1);R(g,c?'#6f9a78':'#56806a',a,b,w,h);R(g,'rgba(255,255,255,.22)',a+.5,b+.5,w*.4,.5)}
box(g,'#fff',142,10,10,10);R(g,INK,146.5,12,.8,4);R(g,INK,147,15,3,.8);R(g,'#c8313f',147,15,1,1);
 for(let i=0;i<4;i++){const x=66+i*7;R(g,'rgba(255,255,255,.18)',x+.5,15,.5,30);R(g,'rgba(50,24,70,.16)',x+1,39,4,.5);R(g,'rgba(50,24,70,.16)',x+1,41,4,.5)}R(g,PINK,68,25,2,2);R(g,'#ffd98a',81,23,3,2);
 for(let i=0;i<5;i++)R(g,['#c8313f','#3f5fb0','#ffd34a'][i%3],[186,201,214,183,206][i],[12,13,11,28,26][i],1,1);for(let i=0;i<4;i++)R(g,'#8a7f8c',211,15+i*2,6-i%2*2,.5);R(g,'rgba(50,24,70,.25)',60,46,32,1.5);
 shadow(g,236,62,32,3);box(g,'#a5764f',236,54,32,7);R(g,'#7d5a4e',238,61,3,3);R(g,'#7d5a4e',263,61,3,3);
}
function classroom(g){
 const W=208,H=192;R(g,'#d8cdbf',0,0,W,48);R(g,'#eee4d8',0,3,W,1);R(g,'#b7a99c',0,36,W,12);R(g,'#f0e8dc',0,35.5,W,.5);R(g,'#7d6c66',0,46,W,2);
 for(let y=48;y<H;y+=8){R(g,(y/8)%2?'#c79f78':'#c1976f',0,y,W,8);R(g,'#a98260',0,y+7,W,1);for(let i=0;i<5;i++)R(g,'#a98260',(i*48+(y/8%4)*13)%W,y,1,7)}
 box(g,'#7d5a4e',50,5,108,32);R(g,'#3e5a4e',53,8,102,26);R(g,'#c9d6cc',58,13,40,1);R(g,'#c9d6cc',58,18,28,1);R(g,'#c9d6cc',58,23,34,1);R(g,'#ff9fb8',118,13,1,12);R(g,'#ff9fb8',118,25,24,1);R(g,'#ff9fb8',122,19,5,1);R(g,'#ff9fb8',127,16,5,1);R(g,'#ff9fb8',132,14,8,1);R(g,'#fff',100,35,8,2);
 windowArt(g,6,6,34,28);windowArt(g,168,6,34,28);
 g.fillStyle='rgba(255,244,214,.28)';g.beginPath();g.moveTo(6,48);g.lineTo(40,48);g.lineTo(78,150);g.lineTo(40,150);g.fill();
 for(const x of[2,39,164,201]){box(g,'#dfe6ee',x,4,5,33);for(let i=0;i<5;i+=1.5)R(g,'rgba(90,110,150,.25)',x+i,4,.5,33)}R(g,'rgba(255,255,255,.07)',56,10,30,20);R(g,'rgba(255,255,255,.06)',110,12,36,17);for(let i=0;i<8;i++)R(g,'#c9d6cc',58+i*4.5,28,3,.5);R(g,'#ffd98a',108,35.5,4,1);R(g,'#ff9fb8',114,35.5,3,1);
 for(let y=49;y<H;y+=8)for(let i=0;i<6;i++)R(g,'rgba(100,60,40,.16)',hash(y*5+i)*200|0,y+1+(hash(i*y)*5|0),5+hash(i+y)*9|0,.5);box(g,'#8a6248',84,54,40,12);R(g,'#6f4d38',84,62,40,4);box(g,PAPER,90,55,9,6);box(g,PINK,112,55,5,5);
}
const deskArt=(g,x,y,k)=>{shadow(g,x,y+16,17,3);box(g,'#e0bd8c',x,y+3,16,8);R(g,'#b98f66',x,y+11,16,3);R(g,'#6d6472',x+1,y+14,2,4);R(g,'#6d6472',x+13,y+14,2,4);if(k==1){box(g,PAPER,x+3,y+4,8,5);R(g,INK,x+5,y+6,4,1)}if(k==2){box(g,'#8d4b5a',x+3,y+4,5,4);box(g,'#6f93b8',x+9,y+4,4,4)}if(k==3){R(g,'#7fa886',x+5,y+2,4,6);R(g,PAPER,x+5,y+4,4,2)}};

const ROOM={
 bed:{w:10,h:11,wall:3,art:g=>bedroom(g,false)},
 night:{w:10,h:11,wall:3,art:g=>bedroom(g,true),dark:.42},
 hall:{w:22,h:8,wall:3,art:g=>hallway(g)},
 klass:{w:13,h:12,wall:3,art:classroom},
 kid:{w:10,h:11,wall:3,art:kidroom,warm:1},
 sea:{w:17,h:28,wall:8,sea:1}
};
let room=null,bgc=null,things=[],folk=[],hero={x:5,y:6,dir:'down',px:0,py:0,t:1,fx:0,fy:0},path=null,want=null,busy=true,cam={x:0,y:0,set:0},marker=null,ripples=[];
const CH2=['recap','chat','day2','hall2','klass2','lesson','home2','suit','dawn','dawn2']; // từ Chapter 2 Astra mặc áo dài tay
function enter(name,x,y,dir='down'){
 room=ROOM[name];room.name=name;things=[];folk=[];ripples=[];path=want=null;held.length=0;
 if(room.art){bgc=mk(room.w*T*2,room.h*T*2);paintRoom()}else bgc=null;
 room.dim=0;ghost=0;hush=pal=null;hero.solid=0;Object.assign(hero,{x,y,fx:x,fy:y,dir,t:1,hide:false,lie:0,who:CH2.includes(S.scene)||/^(c[3-9]|recap[3-9])/.test(S.scene)?'astraL':undefined,carry:name=='klass'?hero.carry:null});cam.set=0;size();
}
const thing=(x,y,w,h,act,o={})=>{const t={x,y,w,h,act,solid:1,...o};things.push(t);return t};
const person=(who,x,y,dir,act,o={})=>{const p={who,x,y,w:1,h:1,fx:x,fy:y,t:1,dir,act,solid:1,...o};folk.push(p);return p};
const inside=(o,x,y)=>x>=o.x&&y>=o.y&&x<o.x+o.w&&y<o.y+o.h;
const at=(x,y)=>folk.find(o=>!o.hide&&inside(o,x,y))||things.find(o=>!o.gone&&inside(o,x,y));
const free=(x,y)=>x>=0&&y>=room.wall&&x<room.w&&y<room.h&&!folk.some(o=>!o.hide&&o.solid&&inside(o,x,y))&&!things.some(o=>!o.gone&&o.solid&&inside(o,x,y));
const D={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
function moveTo(o,x,y,run=1){o.fx=o.x;o.fy=o.y;o.x=x;o.y=y;o.t=0;o.sp=run}
function tryStep(d){hero.dir=d;const[x,y]=D[d],nx=hero.x+x,ny=hero.y+y;if(free(nx,ny)){moveTo(hero,nx,ny,hush?.6:1);if(pal){const p=pal.o;if(pal.gap){pal.q.push([hero.fx,hero.fy]);const[a,b]=pal.q.shift();if(a!=p.x||b!=p.y){p.dir=a>p.x?'right':a<p.x?'left':b>p.y?'down':'up';moveTo(p,a,b)}}else{p.dir=d;moveTo(p,nx,ny+1)}}if(room.sea)ripples.push({x:hero.fx*T+8,y:hero.fy*T+14,t:0});return true}return false}
function arrived(){const o=things.find(o=>!o.gone&&o.step&&inside(o,hero.x,hero.y));if(o){path=null;run(o.step)}}
function findPath(goal,o=hero){const clear=(x,y)=>free(x,y)&&!things.some(t=>t.noisy&&inside(t,x,y))&&(o==hero||hero.hide||x!=hero.x||y!=hero.y);
 const k=(x,y)=>y*100+x,from={[k(o.x,o.y)]:null},q=[[o.x,o.y]];
 while(q.length){const[x,y]=q.shift();if(goal(x,y)){const r=[];let c=k(x,y);while(from[c]){r.unshift(from[c][1]);c=from[c][0]}return r}
  for(const d in D){const nx=x+D[d][0],ny=y+D[d][1];if(!(k(nx,ny)in from)&&clear(nx,ny)){from[k(nx,ny)]=[k(x,y),d];q.push([nx,ny])}}}
 return null}
function near(o,a,b){for(const d in D)if(inside(o,a+D[d][0],b+D[d][1]))return d;return o.top&&b==5&&a>=o.x&&a<o.x+o.w?'up':null} // o.top: đồ treo sau bàn, với qua bàn từ hàng 5
const reach=o=>near(o,hero.x,hero.y);
function interact(){if(busy)return;const[x,y]=D[hero.dir],o=at(hero.x+x,hero.y+y);if(o&&o.desktop){const L=[...things.filter(t=>t.top&&hero.y==5&&hero.x>=t.x&&hero.x<t.x+t.w),o];for(const t of things)if(t.top&&!L.includes(t))L.push(t);run(async()=>{const i=await ask(null,'','Xem gì đây?',L.map(t=>t.top||t.desktop));await L[i].act()})}else if(o&&o.act)use(o)}
function use(o){if(o.who&&o.stay)0;else if(o.who){const op={up:'down',down:'up',left:'right',right:'left'};o.was=o.dir;o.dir=op[hero.dir]}blip(76,.08);run(o.act)}
async function run(fn){if(busy)return;const k=token;busy=true;path=want=null;await fn();if(k==token)busy=false}
async function walk(o,dirs,sp=1){for(const d of dirs.split(' ')){o.dir=d;const[x,y]=D[d];moveTo(o,o.x+x,o.y+y,sp);if(room.sea)ripples.push({x:o.fx*T+8,y:o.fy*T+14,t:0});await sleep(190/sp)}}

/* ---------- STORY ENGINE ---------- */
let token=0,adv=null,face=null,typing=null,optI=0;
const sleep=ms=>{const k=token;return new Promise(r=>setTimeout(()=>k==token&&r(),ms))};
const goal=t=>{$('goal').innerHTML='';if(t){const s=document.createElement('span');s.textContent=t;$('goal').append(s)}};
const NAME={astra:'Astra',harris:'Harris',takeru:'Takeru',jarvis:'Jarvis',molly:'Molly',astro:'Phi hành gia',girlA:'Bạn cùng khối',girlB:'Bạn cùng khối',teacher:'Cô giáo',dad:'Ba',kid:'Astra'};
for(const k of['girlC','stA','stB','stC','stD','stE','stF','stA2','stB2','stD2'])NAME[k]='Bạn cùng khối';
const FACES=['astra','harris','takeru','jarvis','molly','astro','dad','kid']; // những người có chân dung
const VOICE={astra:74,harris:64,takeru:69,jarvis:57,molly:72,astro:45,girlA:78,girlB:80,teacher:62,dad:50,kid:84,stA:76,stB:60,stC:58,stD:77,stE:79,stF:59};
function show(who,mood){const f=FACES.includes(who);$('dlg').hidden=false;$('face').hidden=!f;$('who').hidden=!who;$('who').textContent=who?NAME[who]:'';face=f?[who,mood]:null}
const close=()=>{$('dlg').hidden=true;$('opts').innerHTML='';face=null};
function say(who,mood,text,keep){
 const k=token;show(who,mood);$('opts').innerHTML='';$('more').hidden=true;const el=$('txt');el.textContent='';const a=document.createElement('span'),b=document.createElement('span');b.style.visibility='hidden';b.textContent=text;el.append(a,b);
 return new Promise(res=>{let i=0;const done=()=>{clearInterval(typing);typing=null;a.textContent=text;b.textContent='';if(keep){adv=null;res()}else{$('more').hidden=false;adv=()=>{adv=null;close();k==token&&res()}}};
  clearInterval(typing);typing=setInterval(()=>{i++;a.textContent=text.slice(0,i);b.textContent=text.slice(i);if(i%3==1&&/\S/.test(text[i-1]))blip((VOICE[who]||67)+(i*7%5),.05,.028,who=='astro'?'sawtooth':'square');if(i>=text.length)done()},calm?4:26);adv=done})}
async function talk(...L){for(const l of L)await say(...(typeof l=='string'?[null,'',l]:l))}
const N=t=>[null,'',t];
async function ask(who,mood,text,list,refuse){
 await say(who,mood,text,true);const k=token,o=$('opts');o.innerHTML='';optI=0;$('more').hidden=true;
 return new Promise(r=>{list.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;if(!i)b.className='on';b.onclick=e=>{e.stopPropagation();if(k!=token||b.classList.contains('fall'))return;blip(81,.1);if(refuse&&refuse.includes(i)){blip(40,.3,.08);b.classList.add('fall');optI=list.length-1;[...o.children].forEach((c,j)=>c.classList.toggle('on',j==optI));return}close();r(i)};o.append(b)})})}
async function black(...lines){$('fade').classList.add('on');await sleep(700);for(const l of lines){$('line').textContent=l;$('line').classList.add('on');await sleep(900);await new Promise(r=>{const k=token,go=()=>{clearTimeout(tm);adv=null;k==token&&r()};adv=go;const tm=setTimeout(go,1400+l.length*45)});$('line').classList.remove('on');await sleep(calm?60:650)}}
const light=async()=>{$('fade').classList.remove('on');await sleep(500)};
function eyes(){ // người chơi "nhắm" từng con mắt bằng một câu nói dối
 const E=$('eyes'),say=['Đùa thôi mà!','Tớ thiếu ngủ ấy.','Không có gì đâu.','Ai đói không?','Thật, tớ ổn.','Nhìn gì ghê vậy.','Quên đi nha.','Haha.'],P=[[24,16],[74,20],[48,33],[18,46],[80,48],[40,60],[72,72],[22,78]];
 E.innerHTML='<p>Mọi người đang nhìn. Chạm vào từng ánh mắt để lảng đi.</p>';E.hidden=false;let left=P.length;
 return new Promise(r=>P.forEach(([x,y],i)=>{const b=document.createElement('button');b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label','Ánh mắt');b.innerHTML=`<svg viewBox="0 0 92 64"><path d="M4 34Q46-6 88 34Q46 66 4 34Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><circle cx="46" cy="33" r="15" fill="${['#5b3b78','#7a3f2a','#3e5a4e','#6f93b8'][i%4]}"/><circle cx="46" cy="33" r="7" fill="${INK}"/><circle cx="41" cy="27" r="4" fill="#fff"/></svg>`;
  b.onclick=async e=>{e.stopPropagation();const t=document.createElement('b');t.textContent=say[i];t.style.left=Math.min(70,Math.max(30,x))+'%';t.style.top=y+'%';b.replaceWith(t);blip(60+i*2,.15,.07);if(!--left){await sleep(1000);E.hidden=true;E.innerHTML='';r()}else{await sleep(1100);t.remove()}};E.append(b)}))}

let ghost=0;
/* ---------- PHONE: cửa sổ nhắn tin ---------- */
const pause=ms=>{const k=token;return new Promise(r=>{const go=()=>{clearTimeout(tm);adv=null;k==token&&r()};const tm=setTimeout(go,ms);adv=go})};
const avatar=(who,c)=>{const g=c.getContext('2d');g.setTransform(c.width/200,0,0,c.height/200,0,0);portrait(g,who,'ok',0)};
const bubble=(cls,t)=>{const b=document.createElement('div');b.className=cls;if(t instanceof Node)b.append(t);else b.textContent=t;$('plog').append(b);$('plog').scrollTop=1e6;return b};
const phone={
 open(who,clock){close();$('phone').hidden=false;$('plog').innerHTML=$('popt').innerHTML='';$('pav').hidden=!who;if(who)avatar(who,$('pav'));$('pname').textContent=who?NAME[who]:'Tin nhắn';$('pclock').textContent=clock||''},
 shut(){$('phone').hidden=true;$('plog').innerHTML=$('popt').innerHTML=''},
 async them(...L){for(const t of L){const b=bubble('them wait','');b.append(...[0,0,0].map(()=>document.createElement('i')));await pause(Math.min(1900,520+t.length*20));b.className='them';b.textContent=t;$('plog').scrollTop=1e6;blip(76,.07,.04);await pause(380+t.length*20)}},
 async me(...L){for(const t of L){bubble('me',t);blip(83,.06,.04);await pause(380+t.length*14)}},
 async sys(t,ms=1100){bubble('sys',t);await pause(ms)},
 /* nhóm chat: câu có tên người gửi */
 group(name,clock){this.open(null,clock);$('pname').textContent=name},
 async say(w,...L){let f=1;for(const t of L){const b=bubble('them wait','');b.append(...[0,0,0].map(()=>document.createElement('i')));await pause(Math.min(1500,420+t.length*18));b.className='them';b.textContent=t;if(f){const s=document.createElement('span');s.className='ai';s.textContent=NAME[w];b.prepend(s);f=0}$('plog').scrollTop=1e6;blip({harris:79,takeru:84,molly:81,jarvis:72}[w],.07,.04);await pause(340+t.length*20)}},
 async typing(ms){const b=bubble('them wait','');b.append(...[0,0,0].map(()=>document.createElement('i')));await sleep(ms);b.remove();await sleep(500)},
 // list: [câu Astra gửi, ...câu bạn đáp lại]
 async pick(...list){const i=await menu($('popt'),list.map(l=>l[0]));await this.me(list[i][0]);await this.them(...list[i].slice(1));return i},
 async list(draft,skip=[]){
  this.open(null);bubble('draft',draft);const W=['harris','takeru','jarvis','molly'].filter(w=>!skip.includes(w)),last={harris:'“ai làm toán chưa cho xin tinh thần”',takeru:'“Cậu về tới chưa?”',jarvis:'Đã xem',molly:'“Ừm, mai nhé.”'};
  return W[await menu($('popt'),W.map(w=>{const s=document.createElement('span'),c=mk(80,80),t=document.createElement('span'),m=document.createElement('small');avatar(w,c);t.textContent=NAME[w];m.textContent=last[w];t.append(m);s.className='row';s.append(c,t);return s}))]}
};
function menu(box,list){const k=token;box.innerHTML='';optI=0;return new Promise(r=>{list.forEach((t,i)=>{const b=document.createElement('button');b.append(t);if(!i)b.className='on';b.onclick=e=>{e.stopPropagation();if(k!=token)return;blip(81,.1);box.innerHTML='';r(i)};box.append(b)});$('plog').scrollTop=1e6})}

/* ---------- ITEM: cầm một món đồ lên xem kỹ. Hình vẽ trong khung 200x200 ---------- */
let iv=null;
const icvSize=w=>{const c=$('icv');if((c.width==1088)!=!!w){c.width=w?1088:640;c.height=w?832:640}c.classList.toggle('wide',!!w)};
/* tranh minh hoạ khổ ngang 272x208 */
const canhWide=(n,o)=>{const d=canh(n,o);picture((g,t)=>d(g,t,1),1)};
function inspect(o){
 const k=token;iv=o;icvSize();o.n=0;o.t0=tick;$('item').hidden=false;$('item').classList.toggle('cut',!!o.cut);$('item').classList.remove('lightsout');$('itxt').textContent=o.text||'';$('iopt').innerHTML='';
 return new Promise(r=>{
  o.shut=()=>{if(iv==o){iv=null;$('item').hidden=true;$('iopt').innerHTML=''}if(k==token)r()};
  o.did=async w=>{o.n+=w;if(o.after&&o.n>=3&&!o.lock){o.lock=1;$('iopt').innerHTML='';await o.after(o);o.shut()}};
  const row=()=>{$('iopt').innerHTML='';[...(o.btns||[]),['Cất đi',null]].forEach(([l,f],i)=>{const b=document.createElement('button');b.textContent=typeof l=='function'?l():l;if(i==optI)b.className='on';b.onclick=async e=>{e.stopPropagation();if(k!=token||iv!=o||o.lock)return;optI=i;blip(78,.07);if(!f){if(o.after){o.n=3;o.did(0)}else o.shut();return}o.lock=1;await f();o.lock=0;if(iv!=o||k!=token)return;row();o.did(1)};$('iopt').append(b)})};
  optI=0;if(!o.cut)row()})}
/* ==================== TRANH MINH HOẠ (khung 272x208) ==================== */
const grad=(x0,y0,x1,y1,...S)=>{const q=G.createLinearGradient(x0,y0,x1,y1);S.forEach((c,i)=>q.addColorStop(i/(S.length-1),c));return q};
const glow=(x,y,r,c,op='screen')=>{G.save();G.globalCompositeOperation=op;const q=G.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,c.replace(/[\d.]+\)$/,'0)'));G.fillStyle=q;G.fillRect(x-r,y-r,r*2,r*2);G.restore()};
const wash=(c,op='multiply')=>{G.save();G.globalCompositeOperation=op;G.fillStyle=c;G.fillRect(0,0,272,208);G.restore()};
const put_=(x,y,s,r,f,flip)=>{G.save();G.translate(x,y);G.rotate(r||0);G.scale(flip?-s:s,s);G.translate(-100,-106);f();G.restore()};
const bust=m=>face_('astra',m),headOnly=bust;
const stars=(n,h=208,w=272,k=1)=>{for(let i=0;i<n;i++){const x=hash(i*3.1+k)*w,y=hash(i*7.7+k)*h,s=hash(i*1.9+k);if(s>.9){ink([[x-3.4,y],[x+3.4,y]],1.1,{col:'#fff',a:.5,b:.5});ink([[x,y-3.4],[x,y+3.4]],1.1,{col:'#fff',a:.5,b:.5})}else{G.fillStyle=s>.7?'#ffd39a':'#fff';G.globalAlpha=.4+s*.6;G.beginPath();G.arc(x,y,.5+s*.7,0,7);G.fill();G.globalAlpha=1}}};
/* tóc Astra nhìn từ sau: gốc (100,70) là giữa đầu, rộng chừng 110 */
function backHair(x,y,s,a=0){G.save();G.translate(x,y);G.rotate(a);G.scale(s,s);G.drawImage(FIG.tocsau,-100,-80,200,200);G.restore()}
/* người nhìn từ sau lưng, đứng hoặc ngồi; chân ở (0,0) */
const VAY=(x0,y0,x1,y1)=>{for(let x=x0+2;x<x1;x+=4.4)ink([[x,y0],[x+(x-(x0+x1)/2)*.1,y1]],.9,{col:'rgba(205,203,216,.55)',a:0,b:0});for(let y=y0+3;y<y1;y+=4.2)ink([[x0,y],[x1,y]],.9,{col:'rgba(20,18,26,.6)',a:0,b:0})};
const TAT=(k,y0,y1)=>{blob([[k*2.2,y0],[k*11.6,y0],[k*10.6,y1],[k*3.4,y1]],'#7d625a',{lw:1.9,clean:1,col:MUC,in(){for(let i=0;i<12;i++)ink([[k*(2+hash(i)*9),y0],[k*(3+hash(i)*7),y1]],.8,{col:'rgba(40,28,30,.5)'})}});for(const[a,b,w]of[[5,.3,2.6],[8.6,.55,2],[5.6,.78,1.8]])oval(k*a,y0+(y1-y0)*b,w,1.3,'#f6f1ec',1.2)};
const BOT=(k,y)=>{blob([[k*2,y-15],[k*12,y-15],[k*12,y-4],[k*14,y+1],[k*1.4,y+1],[k*2.4,y-5]],'#2b282d',{lw:2,clean:1,col:MUC,in(){ink([[k*4,y-12],[k*4,y-4]],1.2,{col:'rgba(220,216,224,.5)'})}});for(let i=0;i<3;i++)ink([[k*4.5,y-12+i*3],[k*9.5,y-11.4+i*3]],.8,{col:'#d9d6dc',a:0,b:0})};
const TAY=(k,soc)=>blob([[k*13,-87],[k*20,-80],[k*23,-52],[k*21,-42],[k*16,-43],[k*15,-62]],soc?'#f4f2ee':'#58555c',{lw:2.1,clean:1,col:MUC,in(){if(soc)for(let i=0;i<7;i++){G.fillStyle='#2a272d';G.fillRect(-26,-70+i*4.4,52,2.2)}else hatch(-26,-90,52,50,'rgba(20,18,24,.35)',3,1)}});
function backAstra(x,y,s,o={}){G.save();G.translate(x,y);G.scale(s,s);
 if(!o.sit){for(const k of[-1,1])TAT(k,-40,-10);for(const k of[-1,1])BOT(k,0);blob([[-14,-48],[14,-48],[19,-29,1],[-19,-29,1]],'#5d5b6b',{lw:2.1,clean:1,col:MUC,in(){VAY(-20,-50,20,-28)}});TAY(-1,1);TAY(1,0);for(const k of[-1,1])oval(k*18.5,-39,2.6,3,'#faf7f2',2);
  blob([[-15,-90],[15,-90],[21,-72],[18,-42],[-18,-42],[-21,-72]],'#58555c',{lw:2.3,col:MUC,in(){hatch(-22,-92,46,54,'rgba(20,18,24,.4)',3,1.1);ink([[-18,-46],[0,-45],[18,-46]],1.4,{col:MUC,a:0,b:0})}});blob([[-14,-88],[0,-80],[14,-88],[11,-74],[0,-69],[-11,-74]],'#6b6870',{lw:1.9,clean:1,col:MUC})}
 else{blob([[-30,-4],[-34,-16],[-18,-26],[18,-26],[34,-16],[30,-4],[0,0]],'#5d5b6b',{lw:2.2,in(){VAY(-34,-28,34,0)}});blob([[-16,-72],[16,-72],[24,-44],[22,-12],[-22,-12],[-24,-44]],'#58555c',{lw:2.3,in(){hatch(-24,-72,50,62,'rgba(20,18,24,.4)',3,1.1)}})}
 backHair(0,o.sit?-86:-106,.44);G.restore()}
function backSuit(x,y,s,o={}){G.save();G.translate(x,y);G.scale(s,s);if(o.sit)anh_('pg_ngoi',-43,-71,86,77.4);else anh_('pg_lung',-45.4,-150,90.7,150);if(o.toc)backHair(0,o.sit?-92:-122,.5);else anh_('pg_dausau',-30.5,o.sit?-120:-153,61,48.6);G.restore()}
const guitarArt=()=>{ // đàn đặt ngang, thân ở gốc toạ độ, cần chĩa sang phải
 blob([[30,-6],[150,-7],[150,7],[30,6]],'#6b4a3c',{lw:2.4});for(let i=0;i<11;i++)ink([[46+i*9.5,-6],[46+i*9.5,6]],1.2,{col:'#d9c9a8',a:0,b:0});blob([[148,-9],[176,-15,1],[178,2],[150,9]],'#26202e',{lw:2.3});
 blob([[-46,-20],[-28,-36],[-4,-24],[12,-34],[42,-38,1],[28,-14],[30,12],[40,30,1],[10,28],[-8,24],[-30,36],[-48,20],[-40,0]],'#b32a45',{lw:3,in(){G.fillStyle='#861d35';G.beginPath();G.ellipse(-4,34,58,18,0,0,7);G.fill();G.fillStyle='rgba(255,190,190,.55)';G.beginPath();G.ellipse(-26,-24,13,4,-.5,0,7);G.fill()}});blob([[-12,-10],[-6,-10],[-6,10],[-12,10]],'#17121e',{lw:1.6,clean:1});blob([[10,-10],[16,-10],[16,10],[10,10]],'#17121e',{lw:1.6,clean:1});blob([[-28,-8],[-22,-8],[-22,8],[-28,8]],'#cfd6dc',{lw:1.6,clean:1});for(let i=0;i<5;i++)ink([[-25,-4+i*2],[150,-3.6+i*1.8]],.8,{col:'#f6f0e2',a:0,b:0})};

const CANH={
 guong(){ // soi gương buổi sáng
  G.fillStyle=grad(0,0,0,208,'#8d79a8','#6a5886');G.fillRect(0,0,272,208);for(let x=0;x<272;x+=18){G.fillStyle='rgba(255,255,255,.06)';G.fillRect(x,0,9,208)}hatch(0,0,272,208,'rgba(30,14,50,.1)',9,1.4);
  ink([[0,18],[60,34],[136,22],[212,36],[272,16]],1.6,{a:0,b:0});[[18,24,'#ffd58a'],[52,33,PINK],[92,31,'#a6e3dc'],[182,31,'#ffd58a'],[222,33,PINK],[254,23,'#a6e3dc']].forEach(([x,y,c])=>{glow(x,y+5,16,'rgba(255,230,170,.45)');oval(x,y+5,3.2,4.4,c,2)});
  blob([[62,-10],[210,-10],[212,104],[206,220],[66,220],[60,104]],'#e9dcc6',{lw:3.4,in(){hatch(60,0,160,210,'rgba(120,80,60,.16)',7,1.2)}});G.save();curve([[72,-10],[200,-10],[202,104],[197,220],[75,220],[70,104]],1,0);G.clip();G.fillStyle=grad(0,0,0,208,'#dfe9f2','#b9c6de');G.fillRect(60,0,160,208);poly('#f6e3cf',[[72,0],[106,0],[106,74],[72,82]]);poly('#cfe6f4',[[76,4],[102,4],[102,66],[76,72]]);ink([[89,2],[89,70]],2,{a:0,b:0});ink([[72,80],[106,73]],2.2,{a:0,b:0});
  G.drawImage(FIG.toanthan,77,12,125,312.5);G.globalAlpha=.34;poly('#fff',[[166,0],[190,0],[130,208],[106,208]]);poly('#fff',[[196,0],[200,0],[142,208],[136,208]]);G.globalAlpha=1;glow(74,20,110,'rgba(255,236,200,.5)');G.restore();curve([[72,-10],[200,-10],[202,104],[197,220],[75,220],[70,104]],1,1);G.lineWidth=2.6;G.strokeStyle=LINE;G.stroke();
  const ph=(x,y,a,c,f)=>{G.save();G.translate(x,y);G.rotate(a);blob([[-15,-18,1],[15,-18,1],[15,18,1],[-15,18,1]],'#fffaf0',{lw:2.1});blob([[-11,-14,1],[11,-14,1],[11,8,1],[-11,8,1]],c,{lw:1.5,clean:1});f&&f();G.restore()};ph(52,66,-.14,'#7fb4d8',()=>{ink([[-8,-4],[-2,-8],[4,-5],[9,-7]],2,{col:'#fff'})});ph(50,112,.1,'#26304f',()=>{oval(0,-3,4,4,'#ffe9b0');for(const[a,b]of[[-7,-9],[7,2],[-6,4]])oval(a,b,.8,.8,'#fff')});ph(222,84,.12,'#f0b9a0',()=>{oval(-3,-2,3,3,INK);oval(4,-2,3,3,INK);ink([[-6,-6],[-5,-9]],1.4);ink([[7,-6],[6,-9]],1.4)});blob([[212,140,1],[236,136,1],[238,158,1],[215,161,1]],'#ffe07a',{lw:2});ink([[218,145],[231,143]],1.3);ink([[218,151],[228,149.5]],1.3)},

 bien(){ // biển trong mơ: hai người quay lưng, hành tinh rất to
  G.fillStyle=grad(0,0,0,132,'#2b2358','#8a4c86','#f08a8a','#ffc48a');G.fillRect(0,0,272,132);stars(46,80);
  blob([[136,14],[176,24],[200,56],[200,92],[176,124],[136,134],[96,124],[72,92],[72,56],[96,24]],'#ffcf9a',{lw:2.8,in(){G.fillStyle='#f79a86';G.beginPath();G.ellipse(178,92,60,74,.5,0,7);G.fill();for(const[y,w]of[[44,5],[58,8],[74,4],[90,9]])ink([[60,y+8],[136,y],[212,y+10]],w,{col:'rgba(224,104,124,.4)'});hatch(130,20,80,110,'rgba(150,40,90,.25)',6,1.2)}});ink([[40,98],[92,82],[146,70],[204,52],[238,34]],5,{col:'#fff0d0',a:.3,b:.3});ink([[40,98],[92,82],[146,70],[204,52],[238,34]],1.2);
  G.fillStyle=grad(0,126,0,208,'#e07a8c','#4d7f96','#1f5668');G.fillRect(0,126,272,82);ink([[0,126],[136,125.5],[272,126]],2.2,{a:0,b:0});for(let i=0;i<46;i++){const y=130+hash(i*3)**1.3*74,x=hash(i*5+seed*.3)*280-6,w=5+(y-126)*.28*(.5+hash(i));ink([[x,y],[x+w/2,y+.7],[x+w,y]],1+(y-126)*.012,{col:i%3?'rgba(255,240,215,.6)':'rgba(20,50,80,.5)'})}for(let i=0;i<9;i++){const y=131+i*8,w=52-i*3.4;ink([[136-w+jit(0,6),y],[136,y+.8],[136+w+jit(0,6),y]],2.1,{col:'rgba(255,214,160,.75)'})}
  G.save();G.globalAlpha=.34;G.translate(0,372);G.scale(1,-1);backAstra(112,186,.72);backSuit(160,186,.72);G.restore();backSuit(160,186,.72);backAstra(112,186,.72);for(const x of[112,160])for(const r of[16,24])ink([[x-r,186],[x-r*.5,188.5+r*.06],[x+r*.5,188.5+r*.06],[x+r,186]],1.5,{col:'rgba(255,250,235,.85)'})},

 nem(o){ // nằm nhắn tin, màn hình hắt sáng
  G.fillStyle=grad(0,0,272,208,'#1d1b45','#2a2456');G.fillRect(0,0,272,208);hatch(0,0,272,208,'rgba(140,140,230,.07)',9,1.6);
  blob([[-20,70],[30,42],[108,36],[178,52],[206,96],[196,160],[150,196],[40,206],[-20,190]],'#a9acd6',{lw:3,in(){G.fillStyle='#8083b8';G.beginPath();G.ellipse(60,190,150,46,0,0,7);G.fill();hatch(-10,40,210,160,'rgba(40,30,90,.18)',7,1.3)}});for(const p of[[[22,70],[38,80],[46,94]],[[168,66],[160,80],[162,92]],[[30,170],[46,162],[58,164]]])ink(p,1.6);
  put_(104,114,.96,-1.18,()=>headOnly('down'));
  blob([[96,214],[126,170],[172,150],[226,146],[290,160],[290,220]],'#5a5596',{lw:3,in(){for(let i=0;i<5;i++){G.fillStyle=i%2?'#eceaf8':'#37325f';G.save();G.translate(100+i*44,210);G.rotate(-.5);G.fillRect(0,-90,20,130);G.restore()}hatch(100,140,180,80,'rgba(20,14,60,.3)',6,1.3)}});
  G.save();G.translate(196,98);G.rotate(.2);blob([[10,30],[26,18],[38,28],[44,62],[20,70]],ASK,{lw:2.4});blob([[-15,-32],[13,-32],[15,32],[-13,32]],'#15121f',{lw:2.8});blob([[-15,-32],[-10,-33],[-9,32],[-13,32]],'#cfe0ff',{lw:1.4,clean:1});for(const[y,l]of[[10,0],[18,1],[26,3]])blob([[8,y],[17,y-3],[19,y+2],[9,y+5]],ASK,{lw:1.8,clean:1});G.restore();
  wash('#5c5fae');glow(172,98,120,'rgba(150,196,255,.85)');glow(176,98,44,'rgba(200,226,255,.4)');for(const[x,y]of[[232,26],[250,34],[240,46]])oval(x,y,1.3,1.3,'#fff')},

 mu(){ // trong mũ phi hành gia
  G.fillStyle=grad(0,0,0,208,'#12143f','#3c2a6e','#8a4c86');G.fillRect(0,0,272,208);stars(90);blob([[214,20],[240,24],[250,46],[236,66],[212,64],[200,44]],'#ffcf9a',{lw:2.4,in(){G.fillStyle='#f0867e';G.beginPath();G.ellipse(236,50,20,26,.4,0,7);G.fill()}});ink([[186,62],[222,46],[264,22]],3.4,{col:'#fff0d0'});
  G.save();G.translate(-12,-16);G.scale(1.48,1.48);muPG('ok');G.restore();glow(232,30,100,'rgba(255,190,130,.4)')},

 san(){ // ngồi dưới sàn cạnh giường, chỉ thấy lưng
  G.fillStyle=grad(0,0,0,208,'#151433','#0d0c1f');G.fillRect(0,0,272,208);poly('#1c1b42',[[0,150],[272,138],[272,208],[0,208]]);ink([[0,150],[272,138]],1.6,{col:'#070613',a:0,b:0});
  poly('rgba(140,155,245,.20)',[[176,0],[238,0],[222,208],[88,208]]);poly('rgba(140,155,245,.12)',[[150,0],[168,0],[70,208],[40,208]]);
  blob([[-20,96],[86,90],[98,104],[98,186],[-20,196]],'#25224d',{lw:3,in(){for(let i=0;i<4;i++){G.fillStyle=i%2?'#4b4a80':'#191736';G.fillRect(-20,100+i*16,130,9)}hatch(-10,90,110,100,'rgba(4,2,20,.4)',5,1.2)}});blob([[-20,80],[60,74],[88,86],[84,102],[-20,106]],'#55558c',{lw:2.7});
  // thân ngồi co gối, quay lưng ba phần tư
  blob([[168,196],[172,160],[186,138],[204,134],[218,148],[224,176],[222,198]],'#2f2c56',{lw:2.8,in(){G.fillStyle='#211e42';G.fillRect(200,130,40,80)}});blob([[106,200],[104,158],[114,128],[134,114],[160,116],[176,136],[182,168],[180,200]],'#1d1a33',{lw:3,in(){hatch(100,110,90,96,'rgba(120,130,220,.14)',5,1.2)}});
  blob([[166,136],[188,148],[206,160],[210,170],[200,174],[178,166],[164,156]],'#1d1a33',{lw:2.5});blob([[203,159],[214,163],[218,171],[210,176],[201,171]],'#a9a0c8',{lw:2.2,clean:1});
  backHair(150,78,.74,.3);G.save();G.fillStyle='rgba(24,22,64,.5)';G.globalCompositeOperation='multiply';G.restore();ink([[164,42],[180,54],[187,74]],3,{col:'rgba(178,190,255,.8)'});ink([[173,58],[179,74],[179,88]],1.8,{col:'rgba(178,190,255,.5)'});
  ink([[176,138],[188,136],[204,134]],1.8,{col:'rgba(178,190,255,.7)'});
  ink([[28,201],[46,197],[66,199]],3,{col:'#8f97c4'});G.save();G.translate(244,194);G.rotate(.2);blob([[-16,-3.5,1],[8,-3.5,1],[8,3.5,1],[-16,3.5,1]],'#b06a3a',{lw:1.9,clean:1});blob([[8,-2.5,1],[15,-2.5,1],[18,2.5,1],[8,2.5,1]],'#8890ac',{lw:1.6,clean:1});G.restore();wash('#7f84c8');glow(214,60,120,'rgba(110,130,240,.34)')},

 dien(){ // Harris solo
  G.fillStyle=grad(0,0,272,208,'#3a1c66','#a32a5a','#ff8a4a');G.fillRect(0,0,272,208);for(let i=0;i<7;i++){const a=-2.5+i*.32;G.save();G.translate(150,230);G.rotate(a+1.57);G.fillStyle=`rgba(255,${200-i%3*40},${150+i%2*60},.16)`;G.beginPath();G.moveTo(-6,0);G.lineTo(6,0);G.lineTo(40,-320);G.lineTo(-40,-320);G.fill();G.restore()}for(let i=0;i<44;i++){const x=hash(i*3+seed)*272,y=hash(i*5+seed)*208;ink([[x,y],[x+10+hash(i)*16,y-5-hash(i)*7]],1.7,{col:i%3?'rgba(255,226,170,.75)':'rgba(255,120,160,.8)'})}
  put_(128,104,1.06,-.16,()=>face_('harris','smile'));
  G.save();G.translate(112,201);G.rotate(-.34);guitarArt();G.restore();
  const arm=(P,h,r)=>{blob(P,'#26222e',{lw:2.8});G.save();G.translate(h[0],h[1]);G.rotate(r);blob([[-11,-8],[6,-11],[13,-3],[12,8],[-8,11]],'#eebd98',{lw:2.5});for(let i=0;i<3;i++)blob([[2+i*.6,-9+i*6],[14,-10+i*6],[16,-6+i*6],[3,-4+i*6]],'#eebd98',{lw:1.9,clean:1});G.restore()};
  arm([[58,178],[40,214],[76,222],[104,204],[98,196]],[104,204],-.2);arm([[172,178],[200,208],[228,190],[226,168],[208,178],[186,170]],[219,164],-1.1);
  [[74,70],[190,54],[204,92]].forEach(([x,y],i)=>blob([[x,y-6,1],[x+4,y+3],[x,y+7],[x-4,y+3]],'#d5eefa',{lw:1.6,clean:1}));glow(210,20,150,'rgba(255,190,110,.55)');glow(40,40,110,'rgba(255,90,170,.35)')},

 ghe(){ // hàng ghế đầu: mọi người vỗ tay, Astra ngồi yên
  G.fillStyle=grad(0,0,0,208,'#1a1026','#3a1a3e');G.fillRect(0,0,272,208);for(let r=0;r<2;r++)for(let i=0;i<8;i++){const x=i*40-12+r*20,y=34+r*26;blob([[x-15,y+40],[x-14,y],[x,y-15],[x+14,y],[x+15,y+40]],r?'#1d1228':'#140c1d',{lw:1.4,col:'#0c0713'});if((i+r)%2)blob([[x-7,y+8],[x-3,y-6],[x+3,y-6],[x+7,y+8]],r?'#2b1b38':'#20142b',{lw:1.2,col:'#0c0713',clean:1})}
  put_(34,126,.86,.05,()=>face_('molly','smile'));put_(238,126,.86,-.05,()=>face_('takeru','worry'));G.save();G.fillStyle='rgba(22,10,36,.68)';G.fillRect(0,0,272,208);G.restore();
  put_(136,121,.98,0,()=>bust('blank'));
  for(const[x,y,k]of[[30,186,1],[244,188,-1]]){G.save();G.translate(x,y);G.scale(k,1);blob([[-16,18],[-10,-6],[-2,-18],[5,-16],[4,2],[6,20]],'#8a6a78',{lw:2.3});blob([[6,20],[8,0],[14,-15],[21,-12],[20,6],[22,22]],'#7c5c6e',{lw:2.3});G.restore();for(let i=0;i<3;i++){const a=-2.2+i*.6;ink([[x+Math.cos(a)*26,y-8+Math.sin(a)*24],[x+Math.cos(a)*34,y-8+Math.sin(a)*32]],2,{col:'#ffd39a'})}}
  G.save();G.globalCompositeOperation='soft-light';G.fillStyle=grad(0,0,272,0,'rgba(255,70,150,.95)','rgba(120,40,160,.2)','rgba(255,150,70,.95)');G.fillRect(0,0,272,208);G.restore();glow(70,70,110,'rgba(255,70,140,.38)');glow(204,70,110,'rgba(255,150,70,.36)');G.fillStyle=grad(0,150,0,208,'rgba(14,6,22,0)','rgba(14,6,22,.8)');G.fillRect(0,150,272,58)},

 duong(o){ // về cùng nhau dưới đèn đường
  G.fillStyle=grad(0,0,0,208,'#171a46','#4a3a78','#9a5a86');G.fillRect(0,0,272,208);stars(40,90);for(let i=0;i<9;i++){const x=i*34-8,h=52+hash(i+3)*46;blob([[x,210,1],[x,210-h-36,1],[x+30,210-h-36,1],[x+30,210,1]],['#2c2856','#332c5f','#282450'][i%3],{lw:1.6,col:'#1b1738'});for(let a=0;a<2;a++)for(let b=0;b<4;b++)if(hash(i*7+a*3+b)>.55){G.fillStyle='#ffd98a';G.fillRect(x+6+a*11,210-h-28+b*16,6,8)}}
  for(let i=0;i<9;i++){const x=hash(i*4)*272,y=70+hash(i*9)*80;glow(x,y,8+hash(i)*9,`rgba(255,${180+hash(i)*50|0},140,.5)`)}ink([[244,210],[243,90],[238,22]],6,{a:0,b:0});ink([[238,22],[226,10],[204,12]],5,{a:0,b:0});blob([[190,10],[214,8],[216,18],[188,19]],'#ffe9b0',{lw:2.4});poly('rgba(255,226,150,.16)',[[190,18],[216,18],[290,208],[70,208]]);
  const w=o&&o.mate||'takeru';put_(204,128,.86,.04,()=>face_(w,w=='jarvis'?'ok':w=='takeru'?'ok':'smile'),1);put_(86,127,.95,-.03,()=>bust(o&&o.m||'ok'));
  for(let i=0;i<5;i++)ink([[8+i*9,60+i*26],[30+i*9,56+i*26],[56+i*9,61+i*26]],1.3,{col:'rgba(255,255,255,.35)'});wash('#a59ad0');glow(203,16,160,'rgba(255,214,130,.85)');glow(203,14,40,'rgba(255,246,210,.9)')},

 cua(){ // giấc mơ đồ chơi: ngồi trước cánh cửa rất to
  G.fillStyle=grad(0,0,0,150,'#3a2340','#7a4a58');G.fillRect(0,0,272,150);for(let x=0;x<272;x+=30)for(let y=10;y<130;y+=26)oval(x+(y%52>20?15:0),y,3,3,'rgba(255,200,150,.14)');poly('#4d3352',[[0,142],[272,142],[272,208],[0,208]]);for(let i=0;i<9;i++)ink([[136+(i-4)*22,142],[136+(i-4)*66,208]],1.3,{col:'rgba(20,8,30,.5)',a:0,b:0});for(const y of[154,174])ink([[0,y],[272,y]],1.3,{col:'rgba(20,8,30,.5)',a:0,b:0});
  blob([[88,148,1],[88,-20,1],[184,-20,1],[184,148,1]],'#5a3428',{lw:3.4});blob([[95,146,1],[95,-20,1],[177,-20,1],[177,146,1]],'#8a5238',{lw:2.4,in(){hatch(90,-10,90,160,'rgba(40,14,20,.25)',7,1.3)}});for(const[y,h]of[[6,50],[70,62]])blob([[106,y,1],[166,y,1],[166,y+h,1],[106,y+h,1]],'#77432f',{lw:2.2});oval(168,66,4.4,4.4,'#ffd98a',2.4);ink([[96,147],[136,148],[176,147]],4,{col:'#ffe2a0'});glow(136,148,90,'rgba(255,190,100,.5)');
  const cube=(x,y,s,c,t)=>{blob([[x,y-s,1],[x+s,y-s,1],[x+s,y,1],[x,y,1]],c,{lw:2.6,in(){hatch(x,y-s,s,s,'rgba(30,10,40,.22)',5,1.1)}});blob([[x+s,y-s,1],[x+s*1.28,y-s*1.18,1],[x+s*1.28,y-s*.2,1],[x+s,y,1]],tint(c,.72),{lw:2.4});blob([[x,y-s,1],[x+s*.28,y-s*1.18,1],[x+s*1.28,y-s*1.18,1],[x+s,y-s,1]],tint(c,1.2),{lw:2.4});G.fillStyle=LINE;G.font=`700 ${s*.62}px "Itim",cursive`;G.textAlign='center';G.fillText(t,x+s*.5,y-s*.28);G.textAlign='left'};cube(4,166,44,'#e0b070','A');cube(18,116,32,'#8fb4d0','S');cube(216,170,40,'#d98a92','T');
  blob([[196,172],[206,160],[226,162],[232,176],[222,188],[202,186]],'#ffd34a',{lw:2.4});blob([[222,150],[234,148],[240,158],[232,168],[222,164]],'#ffd34a',{lw:2.3});blob([[238,156],[248,158],[239,163]],VISOR,{lw:1.9,clean:1});oval(233,156,1.5,1.5,INK);
  backSuit(162,200,.62,{sit:1});backSuit(108,200,.62,{sit:1,toc:1});rabbit(G,60,186,.3,1.57);wash('#b79ac8');glow(136,140,120,'rgba(255,190,110,.45)')}
};
const canhPic={};
/* tranh: bớt màu, thêm nét sáp và thớ giấy */
function chiTranh(){G.save();G.globalCompositeOperation='saturation';G.globalAlpha=.1;G.fillStyle='#808080';G.fillRect(0,0,272,208);G.restore();hk=4000;sap(-10,-10,292,228,['#ffffff'],260,-.95,0,20,1,.05);sap(-10,-10,292,228,['#120d18'],420,-.95,0,20,1,.055);tho(G,272,208,.34,.32);khungMuc(272,208,1.1)}
function canh(n,o={}){const id=n+(o.mate||'')+(o.m||''),make=s=>{const c=mk(816,624),g0=G,s0=seed,c0=cnt;G=c.getContext('2d');G.scale(3,3);seed=s;cnt=0;CANH[n](o);chiTranh();G=g0;seed=s0;cnt=c0;return c};return(g,t,full)=>{const s=calm?0:Math.floor(t*3.4)%3,c=canhPic[id+s]||(canhPic[id+s]=make(s));if(full)g.drawImage(c,0,0,272,208);else g.drawImage(c,108,12,600,600,0,0,200,200)}}
const picture=(draw,wide)=>{iv={draw,cut:1,t0:tick,wide};icvSize(wide);$('item').hidden=false;$('item').classList.add('cut');$('itxt').textContent='';$('iopt').innerHTML=''};
const axePic=(g,x,y,f)=>{const r=(c,a,b,w,h)=>R(g,c,f?x+21-a-w:x+a,y+b,w,h);r(INK,4,15,9,8);r('#a3243f',5,16,7,6);r(INK,12,16,11,4);r('#8a6a55',12,17,10,2);r(INK,21,14,4,5);r('#a3243f',22,15,2,3);r('#c9d3d1',6,18,4,1)};
const noPicture=()=>{iv=null;icvSize();$('item').hidden=true;$('iopt').innerHTML=''};
const ipos=e=>{const r=$('icv').getBoundingClientRect();return[(e.clientX-r.left)*200/r.width,(e.clientY-r.top)*200/r.height]};
$('icv').addEventListener('pointerdown',e=>{if(!iv||adv||iv.lock||!iv.tap)return;e.stopPropagation();$('icv').setPointerCapture(e.pointerId);iv.hold=1;iv.tap(...ipos(e));iv.did(.25)});
$('icv').addEventListener('pointermove',e=>{if(iv&&iv.hold&&iv.drag&&!iv.lock)iv.drag(...ipos(e))});
for(const v of['pointerup','pointercancel'])$('icv').addEventListener(v,()=>{if(iv)iv.hold=0});
function sfx(t,x,y){const b=document.createElement('b');b.className='knock';b.textContent=t;b.style.left=x+'%';b.style.top=y+'%';$('stage').append(b);setTimeout(()=>b.remove(),900)}
async function knock(){for(let i=0;i<3;i++){sfx('cốc',38+i*11,30-i%2*5);blip(41,.16,.32,'triangle');blip(53,.05,.12,'square');await sleep(440)}await sleep(260)}

/* ---------- HÌNH VẼ CẬN CẢNH ---------- */
const sheet=(g,c='#efe7d6')=>{g.clearRect(0,0,200,200);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(17,15,172,178);g.fillStyle=c;g.fillRect(12,8,174,180)};
function spaceman(x,y,s,a,mono,tay=[-2.25,-2.05]){const g=G;g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);const c=dungPG(tay[0],tay[1],.5,mono?1:0);g.drawImage(c,-66,-52.5,132,144);g.restore()}
function blackhole(g,t,o={}){ // tranh bút chì của Jarvis
 sheet(g,o.light?'#fff3cf':'#efe7d6');g.save();g.beginPath();g.rect(12,8,174,180);g.clip();
 if(o.back){g.fillStyle='rgba(23,19,28,.07)';g.beginPath();g.ellipse(100,100,70,62,0,0,7);g.fill();g.fillStyle='rgba(23,19,28,.75)';g.font='13px "Itim",cursive';g.fillText('3:00',150,178);
  line([30,150],[90,153],[160,150],1.5);for(let i=0;i<6;i++)line([40+i*14,138],[40+i*14,144],[40+i*14,152],1.5);line([36,143],[80,142],[116,143],1.5);
  shape([[134,128],[150,126],[154,136],[152,150],[148,150],[147,140],[138,140],[137,150],[133,150]],'#efe7d6',0,1.8);shape([[150,118],[162,118],[166,126],[152,130]],'#efe7d6',0,1.8);line([134,130],[128,124],[127,118],1.8);g.restore();return}
 for(let i=0;i<34;i++){const r=26+i*3.1;g.strokeStyle=`rgba(23,19,28,${.62-i*.014})`;g.lineWidth=2.6-i*.045;g.beginPath();const a=i*.7+(calm?0:t*.02*(40-i)/20);g.ellipse(jit(100),jit(99),r,r*.8,-.35,a,a+3.4+hash(i)*2.2);g.stroke()}
 const h=g.createRadialGradient(100,99,8,100,99,52);h.addColorStop(0,'#17131c');h.addColorStop(.75,'#17131c');h.addColorStop(1,'rgba(23,19,28,0)');g.fillStyle=h;g.fillRect(40,40,120,120);
 for(let i=0;i<16;i++){g.fillStyle='rgba(23,19,28,.6)';g.fillRect(16+hash(i*3)*166,12+hash(i*5)*172,1.6,1.6)}
 if(o.light){g.save();g.setLineDash([5,3]);line([104,92],[150,70],[192,16],2.2);g.strokeStyle='#8a6a2f';g.stroke();g.restore()}
 spaceman(100,97,.72,.5,1);g.restore()}
function glimpse(g,o){ // sổ của Jarvis: chỉ lộ một phần chiếc mũ rồi bị che
 const s=tick-o.t0,c=Math.min(1,Math.max(0,(s-1.5)*5));sheet(g);g.save();g.beginPath();g.rect(12,8,174,180);g.clip();
 for(let i=0;i<9;i++)line([20,24+i*19],[80,26+i*19],[120+hash(i)*50,24+i*19],.6);spaceman(118,112,1.75,.12,1);
 for(let i=0;i<12;i++)line([60+i*6,180],[70+i*6,166],[78+i*6,150],1);
 const y=c*-120,x=c*60;shape([[-20,210],[-20,96+y],[40,78+y],[96+x,104+y],[150+x,150+y],[210,168+y],[210,210]],'#5f7a66',1,4);shape([[120+x,128+y],[150+x,112+y],[176+x,126+y],[180+x,150+y],[150+x,160+y]],'#c99a7b',1,4);
 if(c>=1){g.fillStyle='#4b6353';g.fillRect(0,0,200,200)}g.restore()}
const STR=[52,57,62,67,71,76],late=()=>/^c[3-9]/.test(S.scene);
const guitarItem=()=>{const am=[0,0,0,0,0,0];let back=0,ly=0;const hit=i=>{if(i==5&&late()){am[i]=.4;blip(39,.05,.05,'triangle');return}am[i]=1;blip(STR[i],1.1,.16,'sawtooth');blip(STR[i]+12,.5,.04,'triangle')};
 return{text:'Chạm hoặc vuốt qua dây để gảy.',
 draw(g,t){g.clearRect(0,0,200,200);shape([[44,38],[70,26],[104,50],[150,34],[186,52],[192,100],[186,150],[150,168],[104,150],[70,174],[42,160],[60,100]],back?'#2a2730':'#a3243f',1,5);
  if(back){shape([[84,76],[152,72],[156,124],[88,128]],'#f3ecdf',0,3);g.fillStyle=INK;g.font='9.5px "Itim",cursive';['Nhặt được, xin','trả cho Harris.','SĐT nhà:','SĐT tớ:'].forEach((s,i)=>g.fillText(s,90,88+i*11));for(let i=0;i<5;i++)line([122+i*4,104],[124+i*5,112-i],[120+i*5,110],1.4);line([118,120],[132,117],[148,120],1.4);for(let i=0;i<4;i++)oval(66+i*3,60+i*26,2.4,2.4,'#8c9aa0',1.5);return}
  shape([[0,74],[70,74],[70,126],[0,126]],'#5f4239',0,4);for(let i=0;i<4;i++)line([12+i*16,75],[12+i*16,100],[12+i*16,125],2.5);shape([[92,70],[106,70],[106,130],[92,130]],'#17131c',0,3);shape([[128,70],[142,70],[142,130],[128,130]],'#17131c',0,3);shape([[160,68],[172,68],[172,132],[160,132]],'#c9d3d1',0,3);oval(176,152,6,6,'#f3ecdf',3);
  for(let i=0;i<6;i++){am[i]*=.955;const y=79+i*8.4,w=Math.sin(t*70+i)*am[i]*5;g.strokeStyle='#f3ecdf';g.lineWidth=2.4-i*.25;g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(84,y+w*2+(i==5&&late()?22:0),166,y);g.stroke()}},
 tap(x,y){this.l=-1;this.drag(x,y)},drag(x,y){if(back)return;const i=Math.round((y-79)/8.4);if(i>=0&&i<6&&i!=this.l){this.l=i;hit(i)}},
 btns:[['Gảy cả sáu dây',async()=>{if(back)back=0;for(let i=0;i<6;i++){hit(i);await sleep(70)}}],[()=>back?'Lật mặt trước':'Lật mặt sau',async()=>{back^=1}],['Mở ngăn túi đàn',async()=>{const s=S.f.song||'Bảy ngày';await talk(ly++?'Vẫn là tờ giấy đó.':'Một tờ giấy gấp làm tám.',{'Bảy ngày':'“Bảy ngày”. Mới có hai câu. “Cậu cười đúng nhịp. Mà mắt nhìn đồng hồ.”','Mèo trên tủ sắt':'“Mèo trên tủ sắt”. Mới có hai câu. “Mày đợi ai mở cửa hả mèo. Ừ, tao cũng vậy.”','Harris vĩ đại':'“Harris vĩ đại”. Chữ “vĩ đại” bị gạch. Viết lại. Rồi lại bị gạch.'}[s])}]]}};
const keyItem=()=>{let a=.5,v=0,dark=0,back=0;return{text:'Chạm để lắc.',
 draw(g){v+=-a*.02;v*=.985;a+=v;g.clearRect(0,0,200,200);oval(100,26,15,15,0,5);G.strokeStyle='#c9d3d1';G.lineWidth=3;G.stroke();g.save();g.translate(100,40);g.rotate(a);for(let i=0;i<4;i++){oval(0,7+i*11,4,6,0,3.5);G.strokeStyle=dark?'#5d6a72':'#c9d3d1';G.lineWidth=2.6;G.stroke()}
  if(dark){const h=g.createRadialGradient(0,92,20,0,92,80);h.addColorStop(0,'rgba(140,255,214,.55)');h.addColorStop(1,'rgba(140,255,214,0)');g.fillStyle=h;g.fillRect(-90,10,180,170)}
  const C=dark?'#a5f5d8':'#4f9fb5';oval(0,92,40,40,C,4.5);if(!back){g.save();g.beginPath();g.arc(0,92,38,0,7);g.clip();for(let i=0;i<5;i++){line([-44,70+i*12],[0,76+i*12+(i%2?4:-4)],[44,70+i*12],3);G.strokeStyle=dark?'#e9fff6':'#a6e3dc';G.stroke()}g.restore();line([-60,100],[0,128],[60,82],8);line([-60,100],[0,128],[60,82],4);G.strokeStyle=dark?'#e9fff6':'#ffd39a';G.stroke()}
  else{for(let i=0;i<11;i++)line([-14+i*2.6,82+hash(i)*6],[-8+i*2.4,92],[-16+i*2.8,100+hash(i+4)*6],1.4);line([-15,80],[0,79],[15,80],3)}
  g.restore()},
 tap(x){v+=(x<100?1:-1)*.06;[88,91,95].forEach((n,i)=>setTimeout(()=>blip(n,.3,.05,'sine'),i*60))},
 btns:[[()=>dark?'Bật đèn':'Tắt đèn',async()=>{dark^=1;$('item').classList.toggle('lightsout',!!dark)}],[()=>back?'Lật mặt trước':'Lật mặt sau',async()=>{back^=1}]]}};
const bookItem=()=>{let p=0;const last=5;const txt=(g,s,x,y,z=11)=>{g.fillStyle=INK;g.font=z+'px "Itim",cursive';g.fillText(s,x,y)},rows=(g,x,y,n)=>{for(let i=0;i<n;i++){g.fillStyle='rgba(23,19,28,.28)';g.fillRect(x,y+i*10,66-hash(i+p*9)*18,2)}};
 const turn=d=>{const n=Math.max(0,Math.min(last,p+d));if(n!=p){p=n;blip(50,.05,.05)}};
 return{text:'Chạm mép phải hoặc trái để lật trang.',
 draw(g){g.clearRect(0,0,200,200);if(!p){shape([[46,14],[154,14],[156,188],[46,188]],'#8d4b5a',0,5);line([56,16],[56,100],[56,186],3);g.textAlign='center';g.fillStyle=PAPER;g.font='700 15px Mali,cursive';['Cô gái','không ai','nhớ tên'].forEach((s,i)=>g.fillText(s,106,62+i*20));g.textAlign='left';shape([[78,176],[86,158],[106,152],[126,158],[134,176]],'#6d3443',0,3);shape([[88,132],[90,114],[106,106],[122,114],[124,132],[122,150],[90,150]],'#4d2430',1,3);shape([[95,126],[106,120],[117,126],[115,144],[106,150],[97,144]],PAPER,1,2.5);return}
  shape([[8,26],[100,32],[192,26],[192,176],[100,182],[8,176]],'#f6efdf',0,4);line([100,32],[100,110],[100,182],3);
  if(p==1){txt(g,'Sách của',112,60);txt(g,'Molly',112,78,16);line([110,84],[130,86],[152,83],1.5);rows(g,20,50,11)}
  if(p==2){rows(g,20,50,11);rows(g,112,50,4);shape([[112,96],[174,92],[178,142],[116,146]],'#ffd98a',0,2.5);txt(g,'đọc lại trang',120,112,11);txt(g,'này mỗi khi',120,125,11);txt(g,'quên.',120,138,11)}
  if(p==3){rows(g,20,50,3);txt(g,'Ai cũng nhìn',18,94,12);txt(g,'ngọn nến.',18,108,12);txt(g,'Không ai nhìn',18,124,12);txt(g,'cái bàn.',18,138,12);for(const y of[97,111,127,141])line([16,y],[48,y+2],[84,y],1.6);rows(g,112,50,11)}
  if(p==4){rows(g,20,50,11);rows(g,112,50,11);for(let i=0;i<16;i++)line([164+hash(i)*6,70+hash(i+2)*8],[174,80+hash(i+5)*14],[182-hash(i)*10,96-hash(i+7)*10],1.6);}
  if(p==5){rows(g,20,50,11);shape([[100,32],[116,34],[111,52],[118,70],[110,92],[119,116],[111,140],[118,160],[112,180],[100,182]],'#e2d8c2',0,2.5);g.clearRect(122,20,78,170)}},
 tap(x){turn(x>100?1:-1)},btns:[['Trang sau',async()=>turn(1)],['Trang trước',async()=>turn(-1)]]}};
const artItem=()=>{let b=0,l=0;return{text:'',draw(g,t){blackhole(g,t,{back:b,light:l&&!b})},tap(){b^=1;blip(55,.06,.05)},btns:[[()=>b?'Lật mặt trước':'Lật mặt sau',async()=>{b^=1}],[()=>l?'Để xuống bàn':'Soi lên đèn',async()=>{l^=1;b=0}]]}};
/* ---- đêm Chapter 1: chỉ có ngăn kéo, rồi khoảng sau đó ---- */
function drawer(g){g.clearRect(0,0,200,200);shape([[8,34],[192,34],[192,172],[8,172]],'#5f4239',0,5);shape([[18,46],[182,46],[182,150],[18,150]],'#3a2a2a',0,3);shape([[4,150],[196,150],[196,186],[4,186]],'#7d5a4e',0,5);oval(100,168,11,5,'#c9d3d1',3);
 shape([[30,58],[74,54],[78,92],[34,96]],'#f3ecdf',0,3);for(let i=0;i<3;i++)line([38,66+i*8],[54,65+i*8],[68,64+i*8],1.5);shape([[34,126],[100,136],[99,142],[33,132]],'#c9d3d1',0,2.5);shape([[146,56],[170,58],[168,76],[144,74]],'#ff9fb8',0,3);
 g.save();g.translate(122,104);g.rotate(-.32);shape([[-50,-9],[40,-9],[40,9],[-50,9]],VISOR,0,3.5);shape([[-34,-3],[30,-3],[30,3],[-34,3]],'#4a2618',0,2);shape([[40,-9],[50,-5],[50,6],[40,9]],'#8c9aa0',0,3);shape([[-6,-7],[6,-7],[6,7],[-6,7]],INK,0,2);for(let i=0;i<4;i++)line([-46+i*3,-6],[-46+i*3,0],[-46+i*3,6],1.3);g.restore()}
function floor(g){const q=g.createLinearGradient(0,0,0,200);q.addColorStop(0,'#1b1838');q.addColorStop(1,'#0e0c1c');g.fillStyle=q;g.fillRect(0,0,200,200);g.fillStyle='rgba(150,165,255,.13)';g.beginPath();g.moveTo(112,0);g.lineTo(176,0);g.lineTo(200,200);g.lineTo(70,200);g.fill();
 const B='#0a0814';shape([[-10,84],[92,84],[92,178],[-10,178]],'#15122a',0,3);for(let i=0;i<3;i++)line([-6,104+i*18],[40,106+i*18],[90,104+i*18],2);
 shape([[84,182],[88,136],[104,118],[124,120],[138,140],[142,182]],B,1,3);shape([[128,150],[152,136],[166,150],[170,184],[138,184]],B,1,3);shape([[92,118],[90,92],[106,76],[126,84],[134,106],[128,124],[108,128]],B,1,3);shape([[92,112],[84,126],[98,124],[104,134],[114,124],[128,130],[130,106]],B,0,2);line([126,132],[146,132],[160,150],7);
 line([22,190],[38,186],[54,188],3);G.strokeStyle='#8f97b8';G.stroke();g.save();g.translate(176,190);g.rotate(.22);g.fillStyle='#a8683a';g.fillRect(-15,-3,26,6);g.fillStyle='#6d7488';g.fillRect(11,-2,5,4);g.restore()}
const foilItem=()=>{let k=0;const open=()=>{if(k<3){k++;blip(86+k,.05,.05);blip(92,.03,.03)}};return{text:'',draw(g){g.clearRect(0,0,200,200);const r=34+k*17;shape([[100-r,100-r*.8],[100+r*.96,100-r*.86],[100+r,100+r*.8],[100-r*.94,100+r*.86]],'#c3ccd6',0,3.5);
  for(let i=0;i<=k;i++){const d=(i-k/2)*r*.5;line([100+d-3,100-r*.78],[100+d+2,100],[100+d-2,100+r*.78],1.6);G.strokeStyle='#fff';G.stroke();line([100-r*.9,100+d*.8],[100,100+d*.8+3],[100+r*.9,100+d*.8],1.6);G.strokeStyle='#eef2f6';G.stroke()}
  for(let i=0;i<16;i++){const x=100+(hash(i*3)-.5)*r*1.6,y=100+(hash(i*7)-.5)*r*1.35,a=hash(i*5)*6.3,l=r*.1;g.strokeStyle=i%2?'#a9b4c0':'#eef2f6';g.lineWidth=1.4;g.beginPath();g.moveTo(x-Math.cos(a)*l,y-Math.sin(a)*l);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}if(k==3){g.fillStyle='rgba(107,58,38,.35)';g.beginPath();g.ellipse(124,122,9,6,.4,0,7);g.fill();g.beginPath();g.ellipse(84,90,4,3,0,0,7);g.fill()}},
 tap(){open();this.n+=.75},btns:[['Mở ra',async()=>open()]],after:async()=>{$('itxt').textContent='';await sleep(1300)}}};

/* ---- mặc đồ phi hành gia ---- */
function astraHead(m){const c=facePic['cut0'+m]||cutFace(0,m);G.drawImage(c,0,0,400,336,0,0,200,168)}
const headAt=(m,x,y,k)=>{G.save();G.translate(x-100*k,y-106*k);G.scale(k,k);astraHead(m);G.restore()};
const mac=(k,oy)=>anh_(k,-44,10-oy,88,172); // ảnh 200x430 đặt khớp người đứng trong gương
const SUIT=[
 {n:'Ba lô dưỡng khí',on:[101,82],off:[170,118],z:.9,d(){anh_('pg_balo',-44,-72,88,100)}},
 {n:'Bộ áo liền quần',on:[101,113],off:[32,62],z:.56,d(){G.save();G.scale(.44,.4);G.translate(-100,-257);for(const k of[-1,1]){G.save();G.translate(100+k*50,142);G.scale(k,1);G.rotate(-.13);anh_('pg_tay',-40,-20,80,140);G.restore()}G.restore();mac('pg_ao',113)}},
 {n:'Đôi ủng',on:[101,173],off:[32,148],z:.95,d(){mac('pg_ung',173)}},
 {n:'Găng tay',on:[101,106],off:[170,166],z:.8,d(){G.save();G.scale(.44,.4);G.translate(-100,-240);for(const k of[-1,1]){G.save();G.translate(100+k*50,142);G.scale(k,1);G.rotate(-.13);anh_('pg_gang',-40,-20,80,140);G.restore()}G.restore()}},
 {n:'Mũ',on:[101,38],off:[168,46],z:.8,last:1,d(p){G.save();G.scale(.34,.34);G.translate(-100,-80);muRoi(p>.55?(p>=1?'worry':'ok'):0);G.restore()}}];
function suitUp(){const k=token,P=SUIT.map(q=>({...q,p:0,got:0}));let left=P.length;$('item').hidden=false;$('item').classList.remove('cut','lightsout');
 return new Promise(r=>{const wear=i=>{const q=P[i];if(!q||q.got||k!=token)return;if(q.last&&left>1){q.shake=1;blip(44,.08,.06);$('itxt').textContent='Mũ thì đội sau cùng.';return}q.got=1;left--;$('itxt').textContent='';blip(52,.07,.09,'square');setTimeout(()=>{blip(38,.14,.16,'triangle');blip(66,.05,.06)},330);row();if(!left)setTimeout(()=>{if(k!=token)return;iv=null;r()},1700)};
  const row=()=>{const o=$('iopt');o.innerHTML='';optI=0;P.forEach((q,i)=>{if(q.got)return;const b=document.createElement('button');b.textContent=q.n;if(!o.children.length)b.className='on';b.onclick=e=>{e.stopPropagation();wear(i)};o.append(b)})};
  const at=q=>{const e=q.p*q.p*(3-2*q.p);return[q.off[0]+(q.on[0]-q.off[0])*e,q.off[1]+(q.on[1]-q.off[1])*e,.001+q.z+(1-q.z)*e]};
  iv={t0:tick,did(){},draw(g){g.clearRect(0,0,200,200);for(const q of P)if(q.got)q.p=calm?1:Math.min(1,q.p+.035);const put=q=>{const[x,y,z]=at(q);g.save();g.translate(x+(q.shake>.05?Math.sin(q.shake*40)*4:0),y);if(q.shake)q.shake*=.93;g.scale(z,z);q.d(q.p);g.restore()};
    if(P[0].got)put(P[0]);G.drawImage(FIG.toanthan,70,20,63.5,158.8);
    for(const i of[1,2,3])put(P[i]);if(!P[0].got)put(P[0]);put(P[4])},
   tap(x,y){let b=-1,d=34;P.forEach((q,i)=>{if(q.got)return;const e=Math.hypot(x-q.off[0],y-q.off[1]);if(e<d){d=e;b=i}});wear(b)}};$('itxt').textContent='Chạm vào từng món để mặc.';row()})}
/* lớp vẽ một lần rồi giữ lại, khung 200x200 */
const tinh_={};const lopTinh=(k,f)=>{if(!tinh_[k]){const c=tinh_[k]=mk(600,600),g0=G,s0=seed,c0=cnt,h0=hk;G=c.getContext('2d');G.scale(3,3);seed=1;cnt=0;hk=31;f();G=g0;seed=s0;cnt=c0;hk=h0}return tinh_[k]};
function visorView(g,t){ // nhìn từ trong mũ ra: cửa sổ mở, một bàn tay chìa vào
 const br=calm?.3:.5+.5*Math.sin(t*1.9);g.drawImage(lopTinh('cuaso',()=>{G.fillStyle='#14163c';G.fillRect(0,0,200,200);sap(-10,-10,220,190,['#0c0d28','#2b2a66','#4a3a86','#1a1c4a'],1900,-1,0,20,1.3,.5);sap(20,90,160,80,['#8a4c86','#b83c8a'],260,-1,(x,y)=>(y-90)/90,18,1.2,.34);for(let i=0;i<40;i++){const x=34+hash(i*3)*132,y=4+hash(i*7)*150,z=.8+hash(i)*2;ink([[x-z,y],[x+z,y]],.9,{col:i%6?'#fff':'#ffd39a'});ink([[x,y-z],[x,y+z]],.9,{col:i%6?'#fff':'#ffd39a'})}
  for(const k of[0,1]){const X=x=>k?200-x:x;blob([[X(-10),-10],[X(36),-10],[X(28),70],[X(32),140],[X(26),210],[X(-10),210]],'#7d6896',{lw:2.2,col:MUC,in(){sap(k?160:-10,-10,50,220,['#4a3a66','#5d4a80','#a68ac8'],520,1.5,0,26,1.2,.5)}});for(const q of[10,20])ink([[X(q),-4],[X(q+3),80],[X(q-2),204]],1.5,{col:MUC})}
  blob([[24,160],[176,160],[184,176],[16,176]],'#efe7d6',{lw:2.2,col:MUC,in(){sap(10,158,180,22,['#b59a7e','#8a6f5c'],260,.05,0,18,1,.4)}});blob([[16,176],[184,176],[190,210],[10,210]],'#8a7a98',{lw:2,col:MUC,in(){sap(0,174,200,40,['#4a3a66','#6d5a86'],360,-.9,0,18,1.2,.5)}})}),0,0,200,200);
 spaceman(92,68,1.08,0,0,[-2.3,null]);const y=Math.sin(t*1.3)*2;g.save();g.translate(108,74);g.rotate(-.16);g.save();g.scale(.5,.86+y*.01);anh_('pg_tay',-40,-20,80,140);g.restore();g.translate(0,66+y);g.scale(1.12,1.12);anh_('pg_gang',-38,-98,80,140);g.restore();
 g.fillStyle=`rgba(235,240,255,${.05+.16*br})`;g.beginPath();g.ellipse(100,178,60,26,0,0,7);g.fill();g.fillStyle='rgba(255,155,74,.1)';g.fillRect(0,0,200,200);
 g.drawImage(lopTinh('trongmu',()=>{G.fillStyle='#211c33';G.beginPath();G.rect(0,0,200,200);G.moveTo(194,100);G.ellipse(100,100,94,89,0,0,Math.PI*2,true);G.fill('evenodd');const ng=(x,y)=>Math.hypot((x-100)/94,(y-100)/89);G.save();G.clip('evenodd');sap(0,0,200,200,['#0e0c18','#4a4568','#2c2848'],1900,-.95,(x,y)=>ng(x,y)>.97?.95:0,15,1.3,.5);G.restore();for(const[w,c]of[[7,MUC],[4.4,'#b9b7d2'],[1.2,'#fff']]){G.strokeStyle=c;G.lineWidth=w;G.beginPath();G.ellipse(100-(w<2?1.2:0),100-(w<2?1.2:0),95,90,0,0,7);G.stroke()}for(let i=0;i<60;i++){const a=hash(i)*6.283,x=100+Math.cos(a)*95,y=100+Math.sin(a)*90;ink([[x-Math.sin(a)*-5,y-Math.cos(a)*5*.95],[x+Math.sin(a)*-5,y+Math.cos(a)*5*.95]],1,{col:'rgba(69,65,106,.75)'})}ink([[20,82],[30,50],[54,28]],6,{col:'rgba(255,255,255,.85)'});ink([[62,23],[72,19]],4.6,{col:'rgba(255,255,255,.85)'})}),0,0,200,200)}
const GIFT={harris:{pic:'guitar',make:guitarItem},takeru:{pic:'key',make:keyItem},molly:{pic:'book',make:bookItem},jarvis:{pic:'art',make:artItem}};
const picC={};
function pic(g,k,x,y,t){const id=k+(k=='speaker'?Math.sin(tick*9)>.4:k=='key'?Math.sin(t*2.5)>.6:'');let c=picC[id];
 if(!c){c=picC[id]=mk(140,90);const o=c.getContext('2d'),w=140;o.scale(2,2);rawPic(o,k,8,24,t);const im=o.getImageData(0,0,w,90),a=im.data,b=a.slice(),v=(x,y)=>x>=0&&y>=0&&x<w&&y<90&&b[(y*w+x)*4+3]>90;for(let y=0;y<90;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(b[i+3]&&b[i]<60&&b[i+1]<50&&b[i+2]<70&&!(v(x-1,y)&&v(x+1,y)&&v(x,y-1)&&v(x,y+1)))a[i+3]=0}o.putImageData(im,0,0)}
 g.drawImage(c,x-8,y-24,70,45)}
function rawPic(g,k,x,y,t){
 if(TOY[k])return TOY[k](g,x,y,t);
 if(k=='guitar'){R(g,INK,x+5,y-14,5,18);R(g,'#5f4239',x+6,y-13,3,17);R(g,INK,x+4,y-17,7,5);R(g,'#a3243f',x+5,y-16,5,3);R(g,INK,x+1,y+2,13,13);R(g,'#a3243f',x+2,y+3,11,11);R(g,INK,x+1,y+7,2,3);R(g,INK,x+12,y+7,2,3);R(g,INK,x+5,y+5,5,2);R(g,'#c9d3d1',x+5,y+10,5,1)}
 if(k=='coat'){R(g,INK,x-3,y+5,22,7);R(g,INK,x+1,y+3,14,12);R(g,'#5a4a78',x-2,y+6,20,5);R(g,'#5a4a78',x+2,y+4,12,10);R(g,'#3a2f52',x+5,y+4,6,2);R(g,'#c9d3d1',x+8,y+6,1,8);R(g,PINK,x-2,y+6,2,5);R(g,PINK,x+16,y+6,2,5);R(g,'#dfe6ee',x+10,y+10,3,2)}
 if(k=='amp'){R(g,INK,x+1,y-2,14,16);R(g,'#34303d',x+2,y-1,12,14);R(g,'#8c8796',x+3,y+4,10,8);R(g,'#5b5566',x+5,y+6,6,4);R(g,PINK,x+4,y+1,2,1);R(g,PAPER,x+8,y+1,1,1);R(g,PAPER,x+10,y+1,1,1)}
 if(k=='key'){R(g,INK,x+3,y+4,10,10);R(g,'#4f9fb5',x+4,y+5,8,8);R(g,'#a6e3dc',x+5,y+6,3,2);R(g,INK,x+1,y+9,14,3);R(g,'#ffd39a',x+2,y+10,12,1);if(Math.sin(t*2.5)>.6)R(g,'#fff',x+11,y+4,2,2)}
 if(k=='book'){R(g,INK,x+2,y+3,12,11);R(g,'#8d4b5a',x+3,y+4,10,9);R(g,PAPER,x+3,y+12,10,1);R(g,PAPER,x+5,y+6,5,1)}
 if(k=='art'){R(g,INK,x+1,y+2,14,12);R(g,'#efe7d6',x+2,y+3,12,10);R(g,INK,x+5,y+5,6,6);R(g,PAPER,x+7,y+6,2,3)}
}

/* ==================== CHAPTER 3: PHÒNG, ĐỒ CHƠI, HÌNH CẬN CẢNH ==================== */
const wood=(g,W,y0,H,a,b,c)=>{for(let y=y0;y<H;y+=8){R(g,(y/8)%2?a:b,0,y,W,8);R(g,c,0,y+7,W,1);for(let i=0;i<W/44;i++)R(g,c,(i*44+(y/8%3)*15)%W,y,1,7)}};
const gigPoster=(g,x,y,s=1)=>{box(g,'#2b2450',x,y,16*s|0,22*s|0);R(g,PINK,x+2,y+2,(16*s|0)-4,3);R(g,VISOR,x+(5*s|0),y+(8*s|0),6*s|0,6*s|0);R(g,'#f3ecdf',x+2,y+(17*s|0),(16*s|0)-4,1)};
function backstage(g){
 const W=240,H=176;R(g,'#5b4048',0,0,W,48);for(let y=0;y<44;y+=7)for(let x=(y/7%2)*8-8;x<W;x+=16){R(g,'#674a52',x,y,15,6)}R(g,'#3a2930',0,44,W,4);wood(g,W,48,H,'#8a6a5c','#826256','#6d5048');
 for(let i=0;i<7;i++){R(g,i%2?'#8f2b45':'#a3324f',i*6,0,6,46);R(g,'#6f1f35',i*6+5,0,1,46)}
 box(g,'#8a6248',88,2,96,44);const q=g.createLinearGradient(0,4,0,44);q.addColorStop(0,'#141a44');q.addColorStop(1,'#35407e');g.fillStyle=q;g.fillRect(90,4,92,40);R(g,'#c9c2b4',150,26,32,18);R(g,'#26306a',146,30,10,4);R(g,'#26306a',152,38,14,3);
 if(!told('jarvis'))for(let i=0;i<22;i++)R(g,i%5?'#fff':'#ffd39a',92+hash(i)*54|0,6+hash(i+30)*34|0,1,1);
 box(g,'#4a3a42',204,6,24,40);R(g,'#5f4a54',206,8,20,38);R(g,VISOR,222,27,2,3);box(g,'#7fe0b0',208,1,16,4);
 g.strokeStyle='#2a1f26';g.lineWidth=1;g.beginPath();g.moveTo(24,66);g.bezierCurveTo(60,110,20,130,90,128);g.stroke();
 box(g,'#a5764f',210,150,20,16);R(g,'#7d5a4e',210,156,20,1);box(g,'#a5764f',190,156,16,12)}
function street(g){
 const W=544,H=128;const s=g.createLinearGradient(0,0,0,60);s.addColorStop(0,'#1a1f4a');s.addColorStop(1,'#5a4a7c');g.fillStyle=s;g.fillRect(0,0,W,64);for(let i=0;i<60;i++)R(g,'#fff',hash(i*3)*W|0,hash(i*7)*26|0,1,1);
 for(let i=0;i<12;i++){const x=i*46,h=30+hash(i+3)*16|0,c=['#6a5578','#5b6384','#7a5a68'][i%3];box(g,c,x,62-h,44,h);R(g,'#3a3048',x-1,60-h,46,3);for(let a=0;a<3;a++){const on=hash(i*5+a)>.6;box(g,on?'#ffe0a0':'#33304e',x+5+a*13,70-h,7,8)}if(i%4==1){box(g,'#8c8796',x+8,44,28,18);for(let k=0;k<5;k++)R(g,'#6f6a7a',x+8,47+k*3,28,1)}else{box(g,'#4a3540',x+16,46,11,16);R(g,VISOR,x+24,54,1,2)}}
 R(g,'#8d8698',0,62,W,50);for(let x=0;x<W;x+=16)R(g,'#7d7689',x,62,1,50);for(let y=78;y<112;y+=16)R(g,'#7d7689',0,y,W,1);R(g,'#b3acbb',0,110,W,3);R(g,'#4a4658',0,113,W,15);for(let x=6;x<W;x+=34)R(g,'#d9d3dc',x,121,16,1);
 for(const x of LAMPS){R(g,INK,x-1,18,4,46);R(g,'#5a5468',x,19,2,44);box(g,'#ffe9b0',x-5,15,12,5)}
 gigPoster(g,150,38,.8);gigPoster(g,336,38,.8);box(g,'#c2475e',236,38,15,26);R(g,'#ffe0c0',238,40,11,11);for(let i=0;i<6;i++)R(g,['#a6e3dc','#ffd98a','#ff9fb8'][i%3],239+i%3*4,41+(i/3|0)*5,2,4);R(g,INK,239,56,9,4)}
const LAMPS=[52,148,262,372,478];
function toyland(g){ // giấy dán tường và thảm của căn phòng ngày nhỏ, phóng to
 const W=208,H=320;R(g,'#d9a66c',0,0,W,64);for(let x=0;x<W;x+=26)for(let y=6;y<56;y+=20)R(g,'#e6bb84',x+(y%40>10?13:0),y,5,5);R(g,'#8a5a3e',0,56,W,8);
 for(let y=64;y<H;y+=16)for(let x=0;x<W;x+=16){R(g,['#c7a7b8','#b5b9cf','#cbb995','#a8c3b4'][((x/16*3+y/16*5)|0)%4],x,y,16,16);R(g,'rgba(60,40,70,.22)',x,y+15,16,1);R(g,'rgba(60,40,70,.22)',x+15,y,1,16);R(g,'rgba(60,40,70,.22)',x+6,y+13,4,2)}
 box(g,'#5f3b2a',84,2,40,62);R(g,'#8a5a3e',87,5,34,57);R(g,'#7a4e36',91,10,26,18);R(g,'#7a4e36',91,34,26,22);box(g,'#ffd98a',114,32,4,4);
 for(const[x,c]of[[14,'#ff9fb8'],[44,'#a6e3dc'],[150,'#ffd98a'],[180,'#ff9fb8']]){R(g,'#8a5a3e',x+5,0,1,14);R(g,c,x,16,12,5);R(g,c,x+3,13,6,11)}}
function kidhall(g){const W=160,H=112;R(g,'#a87a52',0,0,W,48);for(let x=0;x<W;x+=12)R(g,'#b58760',x,0,5,42);R(g,'#6f4630',0,42,W,6);wood(g,W,48,H,'#b0805a','#a87954','#8f6346');
 box(g,'#6f4630',62,3,36,45);R(g,'#8a5a3e',65,6,30,42);R(g,'#7a4e36',69,10,22,13);R(g,'#7a4e36',69,28,22,15);box(g,'#ffd98a',89,26,3,3);
 box(g,PAPER,18,14,18,14);R(g,'#6f93b8',20,16,14,10);R(g,'#f2cdb8',23,19,3,4);R(g,'#f2cdb8',28,18,3,5);box(g,'#6f4630',118,6,24,42);R(g,'#4a2e22',121,9,18,39);g.fillStyle='#8f5a5a';g.fillRect(40,70,80,22);g.fillStyle='#a86c66';g.fillRect(43,73,74,16)}
Object.assign(ROOM,{
 back:{w:15,h:11,wall:3,art:backstage},
 road:{w:34,h:8,wall:4,art:street,night:.34,lamps:LAMPS.map(x=>[x,40,62,'255,200,120'])},
 toys:{w:13,h:20,wall:4,art:toyland,night:.42,lamps:[[104,66,52,'255,200,120']]},
 kidhall:{w:10,h:7,wall:3,art:kidhall,night:.66,slit:1}
});
const TOY={
 letter(g,x,y){R(g,INK,x+1,y+4,14,10);R(g,'#f3ecdf',x+2,y+5,12,8);R(g,'#c9c0b0',x+3,y+6,4,1);R(g,'#c8313f',x+10,y+6,3,3)},
 milk(g,x,y){R(g,INK,x+4,y+2,8,13);R(g,'#f6f0dc',x+5,y+3,6,11);R(g,'#7fa886',x+5,y+7,6,4);R(g,'#fff',x+9,y-1,1,4)},
 chair(g,x,y){R(g,INK,x+1,y-3,14,18);R(g,'#4f6a86',x+2,y-2,12,8);R(g,'#3f5670',x+2,y+7,12,4);R(g,'#8c9aa0',x+3,y+11,2,3);R(g,'#8c9aa0',x+11,y+11,2,3)},
 table(g,x,y){R(g,INK,x-1,y+1,50,13);R(g,'#d8b978',x,y+2,48,7);R(g,'#b0925a',x,y+9,48,4);R(g,PINK,x+6,y+3,9,4);R(g,PAPER,x+20,y+3,8,5);R(g,'#8c9aa0',x+34,y+2,10,6)},
 speaker(g,x,y){R(g,INK,x-1,y-13,18,28);R(g,'#2a2730',x,y-12,16,26);R(g,'#5a5468',x+3,y-9,10,8);R(g,INK,x+6,y-7,4,4);R(g,'#5a5468',x+2,y+1,12,11);R(g,INK,x+5,y+4,6,5);R(g,Math.sin(tick*9)>.4?'#ff3b4e':'#5a1f2a',x+13,y-11,2,2)},
 duck(g,x,y){R(g,INK,x+2,y+6,12,8);R(g,'#ffd34a',x+3,y+7,10,6);R(g,INK,x+7,y+1,7,7);R(g,'#ffd34a',x+8,y+2,5,5);R(g,VISOR,x+13,y+4,3,2);R(g,INK,x+11,y+3,1,2)},
 drum(g,x,y){R(g,INK,x+2,y+4,12,11);R(g,'#c8313f',x+3,y+7,10,7);R(g,'#f6f0dc',x+3,y+5,10,3);for(let i=0;i<3;i++)R(g,'#ffd98a',x+4+i*3,y+9,1,4);R(g,'#8a5a3e',x+1,y+2,7,1);R(g,'#8a5a3e',x+9,y+1,6,1)},
 car(g,x,y){R(g,INK,x,y+6,16,8);R(g,'#3f8f8a',x+1,y+7,14,5);R(g,INK,x+4,y+2,8,5);R(g,'#bcd6dc',x+5,y+3,6,3);R(g,INK,x+2,y+12,4,3);R(g,INK,x+10,y+12,4,3);R(g,'#c9d3d1',x+15,y+8,2,2)},
 xylo(g,x,y){['#ff5c8a','#ff9b4a','#ffd34a','#7fc79a','#6f93b8'].forEach((c,i)=>{R(g,INK,x+i*3,y+4+i,4,11-i*2);R(g,c,x+1+i*3,y+5+i,2,9-i*2)})},
 blockA(g,x,y){R(g,INK,x,y-1,16,16);R(g,'#e6c48c',x+1,y,14,14);R(g,'#c9a468',x+1,y+10,14,4);R(g,'#c8313f',x+5,y+2,6,7);R(g,'#e6c48c',x+7,y+4,2,1);R(g,'#e6c48c',x+7,y+7,2,2)},
 blockB(g,x,y){R(g,INK,x,y-1,16,16);R(g,'#9fbfd6',x+1,y,14,14);R(g,'#7f9fb8',x+1,y+10,14,4);R(g,INK,x+6,y+3,4,5);R(g,'#ffd39a',x+7,y+4,2,3)},
 ball(g,x,y){g.fillStyle=INK;g.beginPath();g.arc(x+8,y+7,8,0,7);g.fill();g.fillStyle='#f6f0dc';g.beginPath();g.arc(x+8,y+7,7,0,7);g.fill();R(g,'#c8313f',x+2,y+5,12,4);R(g,'#3f5670',x+6,y+1,4,12)},
 pillow(g,x,y){R(g,INK,x,y+3,16,11);R(g,'#a6e3dc',x+1,y+4,14,9);R(g,'#7fc4bd',x+1,y+10,14,3);R(g,'#fff',x+4,y+6,2,2);R(g,'#fff',x+10,y+7,2,2)},
 bunny(g,x,y){R(g,INK,x+3,y-1,4,8);R(g,INK,x+9,y-1,4,8);R(g,'#ff9fb8',x+4,y,2,7);R(g,'#ff9fb8',x+10,y,2,7);R(g,INK,x+2,y+5,12,10);R(g,'#ff9fb8',x+3,y+6,10,8);R(g,INK,x+5,y+8,1,2);R(g,INK,x+10,y+8,1,2);R(g,'#fff',x+6,y+11,4,2);R(g,'#c9a468',x+14,y+9,3,2)},
 coat2(g,x,y){TOY.chair(g,x,y);R(g,INK,x,y-4,16,11);R(g,'#6f93b8',x+1,y-3,14,9);R(g,'#59789a',x+7,y-3,1,9)}
};
/* ---- hình cận cảnh ---- */
function shotCorner(g,t){ // máy Takeru: chỉ lộ một góc ảnh rồi bị ngón tay che
 const s=tick-iv.t0,c=Math.min(1,Math.max(0,(s-1.9)*4));g.clearRect(0,0,200,200);g.save();g.translate(104,104);g.rotate(.1);shape([[-58,-92],[58,-92],[58,110],[-58,110]],'#26202e',0,5);g.fillStyle='#efe7d6';g.fillRect(-50,-80,100,190);g.fillStyle='#c9bfd6';g.fillRect(-50,-80,100,22);oval(-36,-69,7,7,'#cbb6d8',2);
 g.fillStyle=INK;g.font='13px "Itim",cursive';g.fillText('Astra',-24,-65);const b=(y,w,x)=>{g.fillStyle='#fff';g.fillRect(-44,y,w,20);g.fillStyle=INK;g.fillText(x,-39,y+14)};b(-50,84,'lúc ở một mình. l');g.fillStyle='#d8b978';g.fillRect(0,-24,44,18);b(0,62,'giống đồ ch');
 g.fillStyle='rgba(23,19,28,.75)';g.fillRect(-50,58,100,52);oval(0,80,13,13,'#c8313f',2.5);line([-5,76],[0,76],[5,76],2.5);line([-4,79],[0,88],[4,79],2.5);g.restore();
 shape([[200,70-c*10],[150-c*92,40+c*6],[96-c*70,62+c*10],[92-c*70,110],[150-c*60,150+c*20],[210,190]],'#f3d7bd',1,4);if(c){const e=(1-c)*120;for(let i=0;i<4;i++){const y=34+i*36;shape([[214+e,y-16],[70+e+i%3*8,y-15],[36+e+i%2*12,y-6],[34+e+i%2*12,y+10],[70+e,y+19],[214+e,y+20]],'#f3d7bd',1,4);line([62+e,y-4],[66+e,y+2],[62+e,y+8],2)}}}
const letterItem=()=>{let b=0;return{text:'',draw(g){envelope(g,100,100,1,b)},tap(){b^=1;blip(58,.05,.05)},btns:[[()=>b?'Lật mặt trước':'Lật mặt sau',async()=>{b^=1}],['Mở ra',async()=>talk(['astra','down','…'],['astra','down','Để sau.'])]]}};
function envelope(g,x,y,s,b,clear=1){if(clear)g.clearRect(0,0,200,200);g.save();g.translate(x,y);g.scale(s,s);shape([[-88,-54],[88,-54],[88,56],[-88,56]],'#f0e6d2',0,4);
 if(b){line([-86,-52],[0,18],[86,-52],3);line([-86,54],[-40,20],[-22,4],2);line([86,54],[40,20],[22,4],2);shape([[-12,8],[12,8],[12,20],[-12,20]],'rgba(255,255,255,.55)',0,1.5)}
 else{g.fillStyle=INK;g.font='17px "Itim",cursive';g.fillText('Astra',-14,12);line([-16,22],[20,23],[62,21],2);line([-16,34],[14,35],[44,33],2);
  g.save();g.translate(56,-26);g.rotate(.09);g.globalAlpha=.82;g.strokeStyle='#c8313f';g.lineWidth=3.5;g.strokeRect(-18,-18,36,36);g.lineWidth=2.4;for(const q of[[-11,-9,10,-9],[-11,-1,4,-1],[-2,-12,-2,12],[-11,8,11,8],[8,-4,8,11]]){g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.stroke()}g.restore()}g.restore()}
function work(o){ // một việc làm bằng tay: chạm vào hình hoặc dùng nút
 const k=token;Object.assign(o,{t0:tick,did(){}});iv=o;$('item').hidden=false;$('item').classList.remove('cut','lightsout');$('itxt').textContent=o.text||'';
 return new Promise(r=>{o.say=t=>{if(iv==o)$('itxt').textContent=t};o.end=ms=>{o.lock=1;$('iopt').innerHTML='';setTimeout(()=>{if(k!=token)return;if(iv==o){iv=null;$('item').hidden=true}r(o)},ms||900)};
  o.row=()=>{const x=$('iopt');x.innerHTML='';const L=o.btns();optI=Math.max(0,Math.min(optI,L.length-1));L.forEach(([l,f],i)=>{const b=document.createElement('button');b.textContent=l;if(i==optI)b.className='on';b.onclick=e=>{e.stopPropagation();if(k!=token||iv!=o||o.lock)return;optI=i;f()};x.append(b)})};optI=0;o.row()})}
/* Harris: lên dây */
const tuneWork=slack=>{const off=[2,1,3,1,2,slack?5:2],am=[0,0,0,0,0,0];return{text:'Chạm vào từng dây cho tới khi nó hết rung lệch.',
 turn(i){if(i<0||i>5)return;am[i]=1;if(off[i]){off[i]--;blip(STR[i]-off[i]*.7,.8,.14,'sawtooth')}else blip(STR[i],.9,.14,'sawtooth');if(off.every(v=>!v)){this.say('');[0,1,2,3,4,5].forEach(j=>setTimeout(()=>{am[j]=1;blip(STR[j],1.2,.1,'sawtooth')},350+j*80));this.end(1900)}else this.row()},
 tap(x,y){this.turn(Math.round((y-50)/20))},btns(){const i=off.findIndex(v=>v);return[['Vặn dây số '+(6-i),()=>this.turn(i)]]},
 draw(g,t){g.clearRect(0,0,200,200);shape([[6,34],[150,40],[150,162],[6,168]],'#5f4239',0,5);shape([[150,40],[162,40],[162,162],[150,162]],'#f3ecdf',0,3);for(let i=0;i<6;i++){am[i]*=.96;const y=50+i*20;oval(22+i*20,i%2?176:26,8,8,'#c9d3d1',3);g.strokeStyle=off[i]?'#ff9fb8':'#f3ecdf';g.lineWidth=3-i*.28;g.beginPath();g.moveTo(10,y);for(let x=10;x<=198;x+=6)g.lineTo(x,y+Math.sin(x*.09+t*(off[i]?16:60))*(off[i]*1.5+am[i]*2)*Math.sin((x-10)/188*3.14));g.stroke()}
  const s=calm?0:Math.sin(t*38)*1.8;g.save();g.translate(s,s*.6);shape([[210,96],[178,92],[158,100],[154,112],[170,114],[152,124],[158,134],[176,130],[166,144],[182,150],[210,146]],'#e3ae8b',1,4);shape([[160,100],[172,97],[174,108],[162,110]],'#f6d9c0',0,2);g.restore()}}};
/* Takeru: dán bảng tên */
const tagWork=()=>{const L=['Molly','Jarvis','Takeru','Astra'],at=[];return{text:'“Molly” ngồi ghế nào?',at,
 put(i){if(i<0||i>3||at[i])return;at[i]=L.shift();blip(60,.06,.09);if(L.length){this.say(`“${L[0]}” ngồi ghế nào?`);this.row()}else{this.say('');this.end(2200)}},
 tap(x,y){this.put(Math.floor((x-4)/38))},btns(){return[0,1,2,3].filter(i=>!at[i]).map(i=>['Ghế '+(i+1),()=>this.put(i)])},
 draw(g){g.clearRect(0,0,200,200);g.font='12px "Itim",cursive';g.textAlign='center';for(let i=0;i<5;i++){const x=23+i*38;shape([[x-15,52],[x+15,52],[x+15,104],[x-15,104]],'#4f6a86',0,4);shape([[x-16,108],[x+16,108],[x+18,122],[x-18,122]],'#3f5670',0,4);line([x-14,124],[x-14,136],[x-14,146],4);line([x+14,124],[x+14,136],[x+14,146],4);
   if(i==4){shape([[x-12,44],[x+4,40],[x+10,66],[x+18,86],[x+12,112],[x-10,114],[x-18,92],[x-8,70]],'#2a2730',1,4)}else if(at[i]){shape([[x-16,66],[x+16,64],[x+16,84],[x-16,86]],PAPER,0,2.5);g.fillStyle=INK;g.fillText(at[i],x,79)}}
  if(L.length){shape([[62,158],[140,154],[142,188],[64,192]],PAPER,0,3.5);g.fillStyle=INK;g.font='20px "Itim",cursive';g.fillText(L[0],102,180)}
  else for(let i=0;i<5;i++){g.save();g.translate(44+i*28,172+(i%2)*6);g.rotate((hash(i)-.5)*.5);shape([[-22,-11],[22,-11],[22,11],[-22,11]],PAPER,0,2.5);g.fillStyle=INK;g.font=(11+i%3*2)+'px "Itim",cursive';g.fillText('Astra',0,4);g.restore()}g.textAlign='left'}}};
/* Jarvis: sơn phông nền */
const paintWork=stars=>{const C=14,Q=10,c=new Uint8Array(C*Q);let fin=0;return{text:'Kéo để sơn kín tấm phông.',
 drag(x,y){if(fin)return;let h=0;for(let j=0;j<Q;j++)for(let i=0;i<C;i++)if(!c[j*C+i]&&Math.hypot(16+i*13-x,26+j*15-y)<22){c[j*C+i]=1;h=1}if(h)blip(34+hash(tick)*5,.05,.03,'sawtooth');this.chk()},tap(x,y){this.drag(x,y)},
 chk(){if(!fin&&c.reduce((a,b)=>a+b,0)>C*Q*.9){fin=1;c.fill(1);this.say('');this.end(1700)}},
 btns(){return[['Quét một vệt',()=>{const i=c.indexOf(0);if(i<0)return;const j=i/C|0;for(let q=0;q<C;q++){c[j*C+q]=1;if(j+1<Q)c[(j+1)*C+q]=1}blip(36,.15,.05,'sawtooth');this.chk()}]]},
 draw(g){g.clearRect(0,0,200,200);shape([[4,12],[196,12],[196,178],[4,178]],'#c9c2b4',0,5);for(let j=0;j<Q;j++)for(let i=0;i<C;i++)if(c[j*C+i]){g.fillStyle=`rgb(${24+j*3},${30+j*4},${78+j*5})`;g.fillRect(9+i*13,18+j*15.5,13.5,16);g.fillStyle='rgba(255,255,255,.04)';g.fillRect(9+i*13,20+j*15.5+hash(i+j*9)*9,13,2)}
  if(fin&&stars)for(let i=0;i<34;i++){g.fillStyle=i%5?'#fff':'#ffd39a';const z=1+hash(i)*2;g.fillRect(12+hash(i*3)*174,20+hash(i*7)*146,z,z)}line([70,180],[66,190],[64,200],5);line([130,180],[134,190],[136,200],5)}}};
/* Molly: bán vé */
const ticketWork=M=>{let i=0,gave=0;const V=M?[['girlA',2,'“Hai vé nha.”','“Cảm ơn.”'],['stB',1,'“Một… À. Ừ, một vé.”','“…”'],['girlC',3,'“Molly ơi, ba vé.”','“Cảm ơn Molly nha.”']]:[['girlA',2,'“Ơ, Astra bán vé hả? Hai vé nha.”','“Tối nay gặp nha Astra!”'],['stB',1,'“Một vé. Cậu ngồi hàng nào thế?”','“Vậy tớ cũng ngồi gần đó.”'],['girlC',3,'“Ba vé. Khuyên cậu đẹp ghê.”','“Cảm ơn Astra nha.”']];
 return{text:V[0][2],give(n){const v=V[i];if(gave)return;if(n!=v[1]){blip(44,.08,.07);this.say(['','“Một','“Hai','“Ba'][v[1]]+' vé mà.”');return}gave=1;for(let q=0;q<n;q++)setTimeout(()=>blip(70+q*2,.05,.07),q*130);this.say(v[3]);$('iopt').innerHTML='';const k=token;setTimeout(()=>{if(k!=token)return;if(++i==V.length){i--;this.end(300);return}gave=0;this.say(V[i][2]);this.row()},1700)},
  tap(x,y){if(y>130)this.give(x<67?1:x<134?2:3)},btns(){return M&&i==2?[['Chuyển ba vé sang cho Molly',()=>this.give(3)]]:[1,2,3].map(n=>['Xé '+n+' vé',()=>this.give(n)])},
  draw(g){g.clearRect(0,0,200,200);g.imageSmoothingEnabled=false;const v=V[i],s=sprite(v[0],M&&i==2?'left':'down',0);g.drawImage(s,56,6,88,120);if(M)g.drawImage(sprite('molly',i==2?'right':'up',0),-14,26,77,105);shape([[0,128],[200,128],[200,200],[0,200]],'#b0925a',0,5);for(let n=1;n<4;n++)if(!(gave&&n==v[1]))for(let q=0;q<n;q++){const x=33+(n-1)*67,y=164-q*9;shape([[x-22,y-9],[x+22,y-9],[x+22,y+9],[x-22,y+9]],PINK,0,3);line([x+8,y-7],[x+8,y],[x+8,y+7],1.5)}}}};
/* con thỏ lên dây cót */
function rabbit(g,x,y,s,key=0,sh=0){g.save();g.translate(x+sh,y);g.scale(s,s);const P='#f29ab2';shape([[-22,-30],[-34,-84],[-22,-92],[-8,-36]],P,1,4);shape([[22,-30],[30,-80],[14,-90],[6,-36]],P,1,4);line([-22,-44],[-25,-62],[-22,-78],3);shape([[-38,70],[-44,30],[-24,8],[24,8],[44,30],[38,70]],P,1,4.5);shape([[-34,-14],[0,-42],[34,-14],[28,18],[0,26],[-28,18]],P,1,4.5);oval(-12,-8,4.5,5.5,INK);oval(12,-8,4.5,5.5,INK);oval(-13,-10,1.4,1.6,'#fff');line([-5,4],[0,8],[5,4],3);shape([[-16,30],[16,30],[18,56],[-18,56]],'#f6e3dc',1,3);line([20,20],[28,34],[24,50],2);
 g.save();g.translate(50,40);g.scale(Math.max(.18,Math.abs(Math.cos(key))),1);shape([[-3,-5],[10,-5],[10,5],[-3,5]],'#c9a468',0,3);shape([[10,-20],[24,-20],[24,-4],[10,-4]],'#c9a468',1,3.5);shape([[10,4],[24,4],[24,20],[10,20]],'#c9a468',1,3.5);g.restore();g.restore()}
const windWork=()=>{let n=0,a=0,go=0;const turn=o=>{if(n>=5)return;n++;blip(50+n*2,.08,.1,'square');setTimeout(()=>blip(44+n*2,.05,.08),90);if(n==5){go=1;o.say('');for(let i=0;i<9;i++)setTimeout(()=>blip(i%2?79:84,.05,.06),300+i*130);o.end(1700)}};
 return{text:'',draw(g){a+=(n*1.57-a)*.16;g.clearRect(0,0,200,200);shape([[-6,206],[14,150],[60,140],[100,158],[142,140],[188,150],[208,206]],'#eef0ea',1,5);rabbit(g,96,98,1.02,a,go&&!calm?Math.sin(tick*60)*2:0)},tap(){turn(this)},btns(){return[['Vặn dây cót',()=>turn(this)]]}}};
/* ngăn kéo: o.v = độ mở, o.pile = chồng phong bì phía trong */
function drawer3(g,v,o){g.clearRect(0,0,200,200);shape([[6,10],[194,10],[194,40],[6,40]],'#7d5a4e',0,5);const d=36+v*112;if(v>.02){shape([[16,38],[184,38],[184,d+6],[16,d+6]],'#33242a',0,4);g.save();g.beginPath();g.rect(18,40,164,Math.max(0,d-36));g.clip();
  if(o.old){g.globalAlpha=Math.min(1,(o.up||0)*3);rabbit(g,100,d-46,.5,1.57);g.globalAlpha=1;g.fillStyle='rgba(70,60,70,.32)';if(o.up>.3)g.fillRect(18,40,164,Math.max(0,d-36))}
  if(o.pile)for(let i=0;i<7;i++){g.save();g.translate(0,-(o.up||0)*(150+i*10));envelope(g,98+(hash(i)-.5)*16,46+i*9+(1-v)*-50,.74,i%3==1?1:0,0);g.restore()}
  if(o.env)envelope(g,100,d-24,.66,0,0);if(o.bun>0){g.globalAlpha=o.bun;rabbit(g,100,d-34,.52,0);g.globalAlpha=1}g.restore()}
 const q=g.createLinearGradient(0,38,0,64);q.addColorStop(0,'rgba(10,6,14,.7)');q.addColorStop(1,'rgba(10,6,14,0)');if(!o.pile&&v>.02){g.fillStyle=q;g.fillRect(18,40,164,26)}
 shape([[2,d],[198,d],[198,d+38],[2,d+38]],'#8a6456',0,5);oval(100,d+19,12,5.5,'#c9d3d1',3);if(o.tape){g.fillStyle='rgba(240,230,205,.8)';g.fillRect(20,d-8,26,12)}}
const pushWork=()=>{let v=.8,to=.8,n=0;return{text:'',draw(g){v+=(to-v)*.16;drawer3(g,v,{env:1,tape:1})},go(){n++;to=n==1?.3:0;blip(n==1?38:33,.14,.22,'triangle');if(n==1)sfx('cộc',50,15);else this.end(900);if(n==1)this.row()},tap(){if(n<2)this.go()},btns(){return[[n?'Đẩy thêm lần nữa':'Đẩy ngăn kéo vào',()=>this.go()]]}}};
const pullWork=()=>{let v=0,to=0,n=0,up=0,lift=0;return{text:'',draw(g){v+=(to-v)*.1;if(lift)up=Math.min(1,up+(calm?1:.016));drawer3(g,v,{pile:1,up:up*up*(3-2*up),old:1})},
 go(){if(n<3){n++;to=[0,.12,.3,1][n];blip(33+n*2,.2,.2,'triangle');if(n<3)sfx('cộc',40+n*10,15);this.row();return}if(!lift){lift=1;blip(58,.2,.05,'triangle');blip(40,.3,.06,'sawtooth');this.end(5200)}},tap(){this.go()},btns(){return[[n<3?(n?'Kéo mạnh hơn':'Kéo ngăn kéo'):'Nhấc chồng phong bì lên',()=>this.go()]]}}};
const wrapWork=()=>{let n=0;const go=o=>{if(n>4)return;n++;blip(52+n*2,.08,.07,'triangle');if(n==5)o.end(1500);else o.row()};return{text:'',tap(){go(this)},btns(){return[[n?'Quấn thêm vòng nữa':'Quấn băng',()=>go(this)]]},draw(g){g.clearRect(0,0,200,200);const P='#e3ae8b';shape([[64,206],[58,140],[50,112],[62,104],[78,128],[78,120],[140,118],[146,150],[138,206]],P,1,5);for(const[x,y,h]of[[72,40,84],[93,26,96],[114,32,90],[134,52,74]]){shape([[x-9,y+h],[x-10,y+10],[x,y],[x+10,y+10],[x+9,y+h]],P,1,4.5);line([x-5,y+12],[x,y+8],[x+5,y+12],2)}
  if(n<2){oval(92,50,5,6,'#c8313f');oval(96,64,2.5,4,'#c8313f')}for(let i=0;i<n;i++)shape([[81,42+i*13],[105,39+i*13],[105,52+i*13],[81,55+i*13]],'#f6f1e6',0,3);if(n&&n<5)shape([[104,40+n*13],[168,70+n*9],[172,82+n*9],[104,50+n*13]],'#f6f1e6',0,3);
  shape([[196,110+n*6],[168,76+n*9],[156,80+n*9],[160,94+n*9],[184,140+n*6],[210,170]],'#f2cdb8',1,4);shape([[210,130+n*6],[186,106+n*7],[172,120+n*7],[186,170],[210,190]],'#26202e',1,4)}}};
/* Jarvis: trang vẽ nháp */
let chi_;function chiToc(){if(chi_)return chi_;const c=mk(560,672),q=c.getContext('2d'),g0=G;G=q;G.scale(4,4);backHair(70,72,1);q.globalCompositeOperation='source-atop';q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='saturation';q.fillStyle='#808080';q.fillRect(0,0,560,672);q.globalCompositeOperation='screen';q.fillStyle='#5a4c40';q.fillRect(0,0,560,672);q.globalCompositeOperation='destination-in';G.scale(4,4);q.globalCompositeOperation='destination-in';const m=mk(560,672);G=m.getContext('2d');G.scale(4,4);backHair(70,72,1);q.setTransform(1,0,0,1,0,0);q.drawImage(m,0,0);G=g0;return chi_=c}
function studies(g){sheet(g);g.save();g.beginPath();g.rect(12,8,174,180);g.clip();const hd=(x,y,s,r)=>{g.save();g.globalAlpha=.9;g.drawImage(chiToc(),x-46*s,y-58*s,92*s,110*s);g.restore()};hd(56,62,.8,.1);hd(132,54,.62,-.2);hd(60,146,.55,.3);hd(150,140,.9,0);line([100,90],[112,100],[108,118],2.5);line([92,96],[100,110],[98,122],2.5);
 g.fillStyle=INK;g.font='11px "Itim",cursive';['thứ Hai. gần cửa','thứ Tư. gần cửa','','thứ Năm. gần cửa'].forEach((s,i)=>g.fillText(s,[24,100,0,98][i],[112,94,0,184][i]));g.restore()}
/* ---- solo của Harris: A sạch, B nhanh hơn nữa, C chơi lỗi sau khi bị thương, D nghe như từ xa ---- */
const solo=(r,kind)=>{const HM=[0,2,3,5,7,8,11],d=i=>r+12*Math.floor(i/7)+HM[(i%7+7)%7],a=[];
 if(kind=='A'){for(let k=0;k<16;k++)for(let j=0;j<4;j++)a.push(d(18-k-j));for(let k=0;k<16;k++)for(const j of[0,2,1,3])a.push(d(2+k+j));for(const c of[14,12,13,11])for(let j=0;j<8;j++)a.push(d(c+[0,3,1,4,2,5,3,6][j]-3))}
 else{for(const c of[0,5,3,4]){const u=[0,2,4,7,9,11,14,16].map(x=>d(c+x));a.push(...u,...u.slice().reverse())}for(const c of[7,8,9,11])for(let j=0;j<16;j++)a.push(d(j%4==0?c+7:j%4==1?c:j%4==2?c+2:c+4+(j>8?1:0)))}
 const root=[0,-4,-7,-5].map(x=>r-12+x),pad=root.map(x=>[x,x+7]);if(kind=='C'||kind=='D')for(let i=0;i<a.length;i++){const h=hash(i*3+r);if(h<.16)a[i]+=h<.08?1:-1;else if(h<.27)a[i]=0;else if(h<.31)a[i]=a[i-1]||a[i]}
 return{bpm:{A:300,B:356,C:292,D:292}[kind],w:kind=='D'?'sine':'sawtooth',v:kind=='D'?.02:.062,a,pad,heavy:kind=='D'?0:1,len:1.5}};
const hit=(t,v,n)=>{const k=ac.sampleRate*n|0,b=ac.createBuffer(1,k,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<k;i++)d[i]=(Math.random()*2-1)*(1-i/k)**2;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=v;s.connect(g);g.connect(master);s.start(t)};
function fretHand(g,t,hurt,u=0){ // cận cảnh bàn tay trái trên cần đàn
 const q=g.createLinearGradient(0,0,200,200);q.addColorStop(0,hurt?'#3a1420':'#3b1d5c');q.addColorStop(1,hurt?'#16090f':'#a3243f');g.fillStyle=q;g.fillRect(0,0,200,200);if(!hurt)for(let i=0;i<16;i++){const y=hash(i*3)*200,x=((hash(i*7)*260-t*(calm?40:420)*(1+hash(i)))%260+260)%260-30;g.fillStyle='rgba(255,230,190,.28)';g.fillRect(x,y,50+hash(i)*40,1.6)}
 shape([[-10,62],[210,54],[210,142],[-10,138]],'#5f4239',0,5);for(let i=0;i<7;i++)line([8+i*32,60],[8+i*32,98],[8+i*32,139],3);for(const x of[56,120])oval(x,99,4,4,PAPER);
 for(let i=0;i<6;i++){const y=70+i*12.4;if(hurt&&i==5){line([-4,y],[20,y-2],[40,y+2],1.8);G.strokeStyle='#f3ecdf';G.stroke();const c=Math.min(1,u*5);line([200,y+2],[176-c*30,y+30*c+Math.sin(t*9)*3],[190-c*10,y+56*c],1.8);G.strokeStyle='#f3ecdf';G.stroke();continue}line([-4,y],[100,y+(hurt?0:Math.sin(t*70+i)*1.4)],[204,y-2],2.4-i*.25);G.strokeStyle='#f3ecdf';G.stroke()}
 const B=hurt?3:Math.floor(t*(calm?2:10)),k=hurt?0:(hash(B)*80-40),sh=hurt&&!calm?Math.sin(t*40)*Math.max(0,1.5-u):0,P='#e3ae8b';g.save();g.translate(k*.5+sh,hurt?Math.min(14,u*20):0);shape([[46,206],[52,168],[70,152],[140,150],[162,166],[170,206]],P,1,5);
 for(let i=0;i<4;i++){const x=66+i*25,y=hurt?84+i*8:74+Math.floor(hash(B*5+i)*5)*12.4,dx=hurt?0:(hash(B*3+i)-.5)*14;shape([[x-9,160],[x-10+dx,y+14],[x+dx,y],[x+10+dx,y+14],[x+10,160]],P,1,4.5);line([x-5+dx,y+11],[x+dx,y+7],[x+5+dx,y+11],2);if(!hurt&&i<0)0}
 if(hurt){oval(66,90,6,7,'#c8313f');line([66,96],[70,112],[64,128],4);G.strokeStyle='#c8313f';G.stroke()}g.restore();if(hurt)for(let i=0;i<4;i++)if(u>.3+i*.3)oval(92+i*19+hash(i)*9,112+hash(i*5)*20,3.2,2.6,'#c8313f')}
const silC={};const sil=(who,dir)=>{const k=who+dir;if(silC[k])return silC[k];const c=mk(44,60),g=c.getContext('2d');g.drawImage(sprite(who,dir,0),0,0);g.globalCompositeOperation='source-in';g.fillStyle='#07050b';g.fillRect(0,0,44,60);return silC[k]=c};
/* ---- sân khấu nhìn từ hàng ghế dưới. st là đạo cụ, cảnh tự đổi ---- */
function stageShow(st){const J=told('jarvis'),claps=[];const m={st,hold:0,n:0,jump(){if(!st.clap)return;this.n++;claps.push(0);blip(58+this.n%3,.04,.1);sfx('bộp',34+hash(this.n)*26,62+hash(this.n+5)*8)},step(dt){st.pt=(st.pt||0)+dt;for(let i=0;i<claps.length;i++)claps[i]+=dt;while(claps[0]>.6)claps.shift();st.p=(st.p||0)+dt;st.e=(st.e||0)+((st.i||0)-(st.e||0))*Math.min(1,dt*3)},
 draw(g,t){const W=LW,H=LH,cx=W>>1,sy=Math.round(H*.44),D=st.dark;g.imageSmoothingEnabled=false;R(g,'#120d18',0,0,W,H);const bx=cx-92;
  const q=g.createLinearGradient(0,sy-104,0,sy);q.addColorStop(0,'#141a44');q.addColorStop(1,'#3a4488');g.fillStyle=q;g.fillRect(bx,sy-104,184,104);if(!J)for(let i=0;i<46;i++)R(g,i%5?'#fff':'#ffd39a',bx+4+hash(i)*176|0,sy-100+hash(i+30)*74|0,1,1);
  for(const s of[-1,1])for(let i=0;i<5;i++)R(g,i%2?'#8f2b45':'#a3324f',s<0?bx-8+i*6:cx+92+2-i*6,sy-110,6,112);for(let x=-W;x<W;x+=12)R(g,x/12%2?'#7a2238':'#8f2b45',cx+x,sy-118,12,14+(x/12%2?3:0));R(g,'#120d18',0,0,W,Math.max(0,sy-118));
  R(g,'#8a5f46',bx-10,sy-4,204,12);R(g,'#4a2f28',bx-10,sy+8,204,9);
  for(const s of[-1,1]){const x=cx+s*68-10,p=song&&!calm?Math.abs(Math.sin(t*9))*1.5|0:0;box(g,'#2a2730',x,sy-36,20,38);R(g,'#5a5468',x+5,sy-32,10,9);R(g,'#5a5468',x+3-p/2,sy-18-p/2,14+p,14+p);R(g,INK,x+7,sy-14,6,6);R(g,s>0&&Math.sin(t*4)>0?'#ff3b4e':'#5a1f2a',x+16,sy-34,2,2);}
  const E=D?0:st.e||0,beat=song&&!calm?t*(st.hurt?9:12):0;if(E>.05)for(let i=0;i<4;i++){const a=Math.sin(t*(calm?.3:1.1)+i*1.7)*.55,x0=cx-66+i*44;g.fillStyle=['rgba(255,92,138,','rgba(255,155,74,','rgba(110,150,255,','rgba(190,120,255,'][i]+(.2*E).toFixed(3)+')';g.beginPath();g.moveTo(x0-3,sy-106);g.lineTo(x0+3,sy-106);g.lineTo(x0+a*150+22,sy+8);g.lineTo(x0+a*150-22,sy+8);g.fill()}
  if(E>.05&&song)for(let i=0;i<46*E;i++){const u=(t*(calm?.3:1.3)*(.6+hash(i)*.8)+hash(i*9))%1,a=-2.7+hash(i*4)*2.3,r=14+u*(70+40*E);R(g,st.hurt&&i%4==0?'#c8313f':['#ffe2a0',PINK,VISOR,'#fff'][i%4],cx+Math.cos(a)*r*1.25|0,sy-26+Math.sin(a)*r|0,u<.5?3:2,u<.5?2:1)}
  const lean=song&&!calm?Math.sin(beat*.5)*(.04+.1*E):st.hurt?.06:0,bob=(song&&!calm?Math.abs(Math.sin(beat))*(1+3*E)|0:0)-(song&&!calm&&!st.hurt&&E>.8?Math.max(0,Math.sin(t*2.6))**6*20|0:0),hs=D?sil('harris',st.hd||'down'):sprite('harris',st.hd||'down',song&&!calm?(t*(3+E*5)|0)%2+1:0);g.save();g.translate(cx,sy+6);g.rotate(lean);g.drawImage(hs,-22,-60+bob,44,60-bob);if(!D){g.save();g.translate(-22,-60+bob);g.scale(2,2);axePic(g,0,0,0);g.restore()}
  if(st.hurt&&!D){const c='#d8293c';R(g,c,14,-28+bob,3,3);R(g,c,-8,-20+bob,2,2);R(g,c,-3,-17+bob,2,2);for(let i=0;i<2;i++){const u=(t*.5+i*.5)%1;if(!D)R(g,c,15-i*12,-24+u*26|0,2,2)}R(g,'#f3ecdf',20,-30+bob,1,7);R(g,'#f3ecdf',21,-24+bob,1,5)}g.restore();
  if(!D){g.fillStyle=`rgba(255,226,170,${.17-.06*E})`;g.beginPath();g.moveTo(cx-6,sy-118);g.lineTo(cx+6,sy-118);g.lineTo(cx+44,sy+6);g.lineTo(cx-44,sy+6);g.fill()}
  const fy=sy+28,big=D?1+Math.min(1,st.pt/5)*.55:1;const seat=(w,i)=>{const x=cx-68+i*34;if(w=='bag'){R(g,INK,x-8,fy+18,16,32);R(g,'#2a2730',x-7,fy+19,14,30);R(g,'#4a4458',x-4,fy+28,8,12)}else if(w&&!(st.gone||[]).includes(w)){const s=D&&w!='astraL'?sil(w,'up'):sprite(w,(st.look||{})[w]||'up',0),z=w=='astraL'?1:big;g.drawImage(s,x-22*z|0,fy+52-60*z|0,44*z|0,60*z|0)}
    box(g,D?'#0b0810':'#3f5670',x-13,fy+34,26,20);R(g,D?'#0b0810':'#4f6a86',x-12,fy+35,24,5)};
  ['molly','astraL','takeru','jarvis','bag'].forEach(seat);
  for(const c of claps){const x=cx-34;for(let i=0;i<4;i++){const a=i*1.57+.8;R(g,'#ffd39a',x+Math.cos(a)*(10+c*26)|0,fy+4+Math.sin(a)*(8+c*18)|0,2,2)}}
  for(let r=0;r<4;r++){const y=fy+74+r*26;for(let i=-1;i<W/24+1;i++){const x=i*24+(r%2)*12+hash(i+r*7)*5|0,b=song&&!calm?Math.sin(t*5+i+r)*1.5|0:0,z=D?Math.min(1,st.pt/4)*18|0:0;g.fillStyle=D?'#050308':['#241b2e','#1d1626','#171120','#110c18'][r];g.fillRect(x,y-z+b,14,14+z);g.fillRect(x-4,y+12+b,22,40)}}
  if(D)R(g,`rgba(6,3,10,${Math.min(.5,st.pt*.12)})`,0,0,W,sy);}};$('skip').hidden=true;mini=m;size();return m}
/* ---- hành tinh đồ chơi: giọng nói sau tường ---- */
let hush=null,pal=null;
function hushStep(dt){const h=hush;h.t+=dt;const len=h.ph=='q'?(h.easy?5.2:3.4)+hash(h.n)*1.4:h.ph=='w'?1:2.3;const to=h.ph=='q'?.14:h.ph=='w'?.55:1;h.lvl+=(to-h.lvl)*Math.min(1,dt*6);
 h.v-=dt;if(h.v<0){h.v=h.ph=='l'?.11:h.ph=='w'?.17:.3;h.k++;const w=(h.k/7|0)%2;blip((w?57:41)+hash(h.k)*(h.ph=='l'?8:4),.1,.018+h.lvl*.055,w?'triangle':'sawtooth')}
 if(h.t>len){h.t=0;h.ph=h.ph=='q'?'w':h.ph=='w'?'l':'q';if(h.ph=='q')h.n++;if(h.ph=='w'){path=want=null;goal('Giọng nói đang to dần')}if(h.ph=='l'){path=want=null;h.g=0;goal('Đứng yên')}if(h.ph=='q')goal('Đi tới cánh cửa')}
 if(h.ph=='l'&&h.t>(h.easy?.9:.45)&&hero.t<1&&!h.bad){h.bad=1;run(()=>caught(0))}}
async function caught(toy){const h=hush;held.length=0;path=want=null;if(!toy){wallBang();}h.lvl=1.4;await sleep(500);song=null;$('fade').classList.add('on');await sleep(900);h.fail++;if(h.fail>=3)h.easy=1;Object.assign(hero,{x:h.cp[0],y:h.cp[1],fx:h.cp[0],fy:h.cp[1],t:1,dir:'up'});cam.set=0;h.ph='q';h.t=0;h.lvl=.1;h.bad=0;await sleep(700);$('fade').classList.remove('on');goal('Đi tới cánh cửa');await sleep(400)}
const wallBang=()=>{blip(30,.5,.3,'sawtooth');blip(33,.4,.2,'square')};
function hushDraw(g,t){const l=Math.min(1.3,hush.lvl),W=LW;if(l>.2){const q=g.createRadialGradient(W/2,LH*.55,LH*(.62-l*.28),W/2,LH*.55,LH*.85);q.addColorStop(0,'rgba(30,6,16,0)');q.addColorStop(1,`rgba(30,6,16,${.75*l})`);g.fillStyle=q;g.fillRect(0,0,W,LH)}
 const y0=42*LH/cv.clientHeight+6|0;for(let b=0;b<3;b++){const w=b%2,x0=(w?W*.56:W*.08)+Math.sin(t*.7+b*2)*6,n=5+l*7|0;g.fillStyle=w?`rgba(255,210,190,${.25+l*.6})`:`rgba(255,140,110,${.25+l*.6})`;const talk=Math.sin(t*3.1+b*2.2)>-.2;if(talk)for(let i=0;i<n;i++){const j=hash(i*7+b*31+(t*7|0))-.5,h=(3+Math.abs(j)*22)*l+1|0;g.fillRect(x0+i*(3+l*2)|0,y0+b*(9+l*6)+9*l-h/2|0,2,h)}}}
const TOYMAP=['##..o...o..##','#..o..o..o..#','..o..#o#..o..','.o......o..o.','...#.oCo.#...','o.o..o.o..o.o','..#o..#..o#..','.o...o..o....','...o..C.o.#o.','#o...o.o...o#','..o#.....#...'];

/* ---------- TRUYỆN CỔ TÍCH CỦA BA ---------- */
function tale(i){return(g,t)=>{
 const C='#6b3a26',C2='#8f5436',C3='#4a2618',bob=calm?0:Math.sin(t*2)*3;const s=g.createLinearGradient(0,0,0,200);s.addColorStop(0,i==3?'#1c1d4a':'#f7c9a8');s.addColorStop(1,i==3?'#5a3a6b':'#fbe6cf');g.fillStyle=s;g.fillRect(0,0,200,200);
 const bar=(x,y,w,h)=>{shape([[x,y+h],[x+w*.18,y+h*.1],[x+w*.82,y],[x+w,y+h]],C,0,3.5);for(let a=1;a<3;a++)line([x+w*.18*(1-a/3),y+h*a/3],[x+w/2,y+h*a/3+2],[x+w-w*.15*(1-a/3),y+h*a/3],2.5);line([x+w*.5,y+3],[x+w*.5,y+h/2],[x+w*.5,y+h],2.5)};
 if(i==0){for(const[x,y]of[[44,30],[146,24]]){shape([[x-36,y+10],[x-30,y-6],[x-10,y-4],[x-2,y-18],[x+18,y-12],[x+22,y-2],[x+36,y+2],[x+34,y+12]],'#fff',1,3)}for(let k=0;k<14;k++){const y=(hash(k)*110+(calm?0:t*40))%110+40;oval(hash(k*3)*196,y,2.2,4,C)}bar(-14,74,90,100);bar(112,60,104,114);shape([[-10,210],[-10,160],[60,152],[140,164],[210,154],[210,210]],C2);spaceman(94,118+bob,.62,0);}
 if(i==1){bar(120,50,90,80);bar(-20,70,70,60);shape([[-10,210],[-10,126],[60,132],[140,124],[210,130],[210,210]],C);for(let k=0;k<6;k++)line([k*38-10,146+k%2*18],[k*38+4,140+k%2*18],[k*38+18,146+k%2*18],3),G.strokeStyle='#b87850',G.stroke();spaceman(98,104+bob,.66,-.08);shape([[40,136+bob],[160,136+bob],[142,168+bob],[60,168+bob]],'#e0b070',1,4);for(let k=0;k<5;k++)oval(68+k*16,150+bob+k%2*6,3,3,C3)}
 if(i==2){bar(-20,60,80,70);shape([[-10,210],[-10,120],[60,126],[140,118],[210,124],[210,210]],C);spaceman(104,122+bob,.8,1.25);shape([[136,128],[176,124],[170,150],[150,146],[146,154],[138,146]],'#e0b070',0,4);for(let k=0;k<7;k++)oval(60+k*13,90-hash(k)*20,4,4,0,2.5);shape([[-10,214],[-10,150],[50,158],[110,150],[210,158],[210,214]],C2,1,0)}
 if(i==3){for(let k=0;k<30;k++){g.fillStyle=k%5?'#fff':'#ffd39a';g.fillRect(hash(k)*198,hash(k*4)*190,1.8,1.8)}shape([[120,168],[134,132],[168,122],[200,138],[210,176],[190,206],[140,206]],C,1,4);for(let k=0;k<3;k++)line([128+k*3,150+k*18],[160,148+k*18],[198,154+k*16],2.5);oval(34,44,14,14,'#ffe9b0',3);spaceman(92,96+bob,1,-.3);shape([[92,112+bob],[108,108+bob],[112,122+bob],[96,126+bob]],C2,0,3);line([88,118+bob],[101,130+bob],[116,122+bob],3)}
 g.drawImage(lopTinh('truyen',()=>{sap(-10,-10,220,220,['#ffffff'],700,-.95,0,20,1.1,.16);sap(-10,-10,220,220,['#3a1f2a','#5d3424'],900,-.95,0,20,1.1,.15);tho(G,200,200,.5,.45)}),0,0,200,200);g.strokeStyle=PAPER;g.lineWidth=9;g.strokeRect(0,0,200,200)}}

let mini=null;
/* ---------- CÔNG CỤ VIẾT CẢNH ----------
   talk(...)            : thoại. Chuỗi trơn là lời dẫn, [người, nét mặt, câu] là nhân vật nói
   pick(...)            : hỏi một câu, mỗi lựa chọn là [câu Astra chọn, điểm, ...câu đáp]
   Điểm thân: har = khen Harris, tak = tỏ ý với Takeru, mol = để tâm tới Molly, jar = kiên nhẫn với Jarvis */
const inc=(k,n=1)=>{S.f[k]=Math.max(0,(S.f[k]||0)+n);if(n>0){const w=BAN4.find(w=>KHOA[w]==k);if(w){const b=document.createElement('b');b.className='timbay';b.textContent='♥ '+NAME[w];$('stage').append(b);setTimeout(()=>b.remove(),1500)}}},has=k=>(S.f[k]||0);
async function pick(who,mood,text,key,list){const i=await ask(who,mood,text,list.map(l=>l[0])),[,pt,...re]=list[i];if(Array.isArray(pt)){if(pt[0])inc(key,pt[0]);if(pt[1]){an(key,pt[1]);if(pt[1]>0&&key!='tak')(S.f['c_'+key]=S.f['c_'+key]||[]).push(list[i][0])}}else if(pt)inc(key,pt);await talk(...re);return i}
async function goTo(o,x,y,sp=1.4){const p=findPath((a,b)=>a==x&&b==y,o);if(p&&p.length)await walk(o,p.join(' '),sp)}
const told=w=>(S.f.told||[]).includes(w);
const face2=(o,x,y)=>{o.dir=Math.abs(x-o.x)>=Math.abs(y-o.y)?(x>o.x?'right':'left'):(y>o.y?'down':'up')};
const SEATS=[[2,6,0],[5,6,2],[8,6,0],[2,9,3],[5,9,0],[8,9,1],[10,6,0]];
function desks(lines){const g=bgc.getContext('2d');SEATS.forEach(([x,y,k],i)=>{if(i==3&&lines.nomilk)k=0;thing(x,y,1,1,()=>talk(...[].concat(lines[i])));deskArt(g,x*T,y*T,k)});thing(12,3,1,1,0,{solid:0})}

const scenes={};
