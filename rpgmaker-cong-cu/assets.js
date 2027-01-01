// Xuất hình và âm thanh từ bản web sang thư mục dự án RPG Maker MV
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const SRC=path.resolve(__dirname,'../index.html'),OUT=path.resolve(__dirname,'../out'),FF=process.env.FF;
const put=(f,b)=>{const p=path.join(OUT,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,b)};
(async()=>{
 let h=fs.readFileSync(SRC,'utf8');const k="if(location.hash=='#test')window.__t={";if(h.split(k).length!=2)throw 'anchor';
 h=h.replace(k,"window.__x={ROOM,sea,grade,R,drawer,floor,poster,SONGS,drawDog,deskArt,portrait,sprite,INK,PAPER,PINK,VISOR,T,get bgc(){return bgc},get cv(){return cv},setG(g,s){G=g;seed=s;cnt=0},setLW(a,b){LW=a;LH=b},stop(){room=null}};\n"+k);
 fs.writeFileSync(__dirname+'/x.html',h);
 const br=await chromium.launch(),pg=await br.newPage({viewport:{width:816,height:624}});pg.on('pageerror',e=>console.log('ERR',e.message));
 await pg.goto('file://'+__dirname+'/x.html#test');
 const mali=fs.readFileSync(__dirname+'/../package/700Bold/Mali_700Bold.ttf').toString('base64'),ph=fs.readFileSync(__dirname+'/../package/400Regular/PatrickHand_400Regular.ttf').toString('base64');
 const files=await pg.evaluate(async({mali,ph})=>{
  for(const[n,d]of[['MaliX',mali],['PHX',ph]]){const f=new FontFace(n,`url(data:font/ttf;base64,${d})`);await f.load();document.fonts.add(f)}
  const X=window.__x,F={},mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},out=(n,c)=>{F[n]=c.toDataURL('image/png').split(',')[1]},{R,INK,PAPER,PINK,VISOR}=X;
  const up=c=>{const a=mk(c.width*3,c.height*3),g=a.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(c,0,0,a.width,a.height);const b=mk(c.width*1.5,c.height*1.5),q=b.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(a,0,0,b.width,b.height);return b};
  const graded=(c,f='#2a1f35')=>{const b=mk(c.width,c.height),g=b.getContext('2d');g.drawImage(c,0,0);X.grade(g,0,0,c.width,c.height,f);g.globalCompositeOperation='destination-in';g.drawImage(c,0,0);return b};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  // ---- phòng (ảnh nền parallax, dấu ! = đứng yên theo bản đồ)
  for(const[sc,n]of[['morning','!PhongNgu_Sang'],['hall','!HanhLang'],['klass','!LopHoc'],['night','!PhongNgu_Dem']]){__t.S={scene:sc,f:{}};__t.go(sc);await wait(1600);out('img/parallaxes/'+n,up(graded(X.bgc,sc=='night'?'#17122a':'#2a1f35')))}
  // ---- biển trong mơ: 3 tấm để sóng lấp lánh
  X.stop();__t.cam.x=__t.cam.y=0;for(let i=0;i<3;i++){const c=mk(17*32,28*32),g=c.getContext('2d');g.scale(2,2);__t.enter('sea',0,0);X.setLW(272,448);__t.cam.x=__t.cam.y=0;X.sea(g,i*.55);X.grade(g,0,0,272,448,'#1c1838');out('img/parallaxes/!Bien'+(i?'_'+(i+1):''),up(c))}X.stop();
  // ---- nhân vật: $ = một người một tờ, 3 cột bước chân x 4 hướng
  const sheet=(n,who)=>{const c=mk(44*3,54*4),g=c.getContext('2d');['down','left','right','up'].forEach((d,j)=>[1,0,2].forEach((f,i)=>{const b=mk(44,60),q=b.getContext('2d');q.drawImage(X.sprite(who,d,f),0,0);const z=graded(b),s=mk(44,60),y=s.getContext('2d');y.fillStyle='rgba(23,19,28,.28)';y.fillRect(10,50,24,4);y.drawImage(z,0,0);g.drawImage(s,0,0,44,54,i*44,j*54,44,54)}));out('img/characters/$'+n,up(c))};
  for(const[n,w]of[['Astra','astra'],['Harris','harris'],['Takeru','takeru'],['Jarvis','jarvis'],['Molly','molly'],['PhiHanhGia','astro'],['BanCungKhoi1','girlA'],['BanCungKhoi2','girlB']])sheet(n,w);
  // ---- đồ vật: 3 cột là 3 nhịp chuyển động, 4 hàng giống nhau
  const obj=(n,w,h,d)=>{const c=mk(w*2*3,h*2*4),g=c.getContext('2d');g.scale(2,2);for(let j=0;j<4;j++)for(let i=0;i<3;i++){g.save();g.translate(i*w,j*h);d(g,i);g.restore()}out('img/characters/!$'+n,up(c))};
  obj('Astra_Nam',32,32,(g)=>{const s=graded(X.sprite('astra','down',0));g.drawImage(s,0,0,44,36,8,4,22,18)});
  obj('BongCuaSo',32,32,g=>{g.globalAlpha=.75;g.drawImage(X.sprite('astro','down',0),6,2,32,40,16,12,16,20)});
  obj('BongHanhLang',32,32,g=>{g.globalAlpha=.75;g.drawImage(X.sprite('astro','down',0),6,2,32,40,8,10,16,20)});
  obj('VachBut',16,20,(g,i)=>{const x=0,y=4,b=i;g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.ellipse(8,y+12,8,4,0,0,7);g.fill();R(g,INK,x+6,y-2+b,4,14);R(g,'#eef6ff',x+7,y-1+b,2,12);R(g,'#ffd39a',x+7,y-1+b,2,3)});
  obj('DienThoai',32,24,(g,i)=>{const x=8,y=5,b=i;g.fillStyle='rgba(255,155,74,.28)';g.beginPath();g.ellipse(16,y+9,13+i,8,0,0,7);g.fill();R(g,INK,x+3,y+b,10,14);R(g,'#fff4d6',x+4,y+1+b,8,11);R(g,PINK,x+5,y+3+b,5,1);R(g,INK,x+5,y+6+b,3,1)});
  obj('BanChim',22,18,g=>{R(g,INK,2,4,18,11);R(g,'#e0bd8c',3,5,16,6);R(g,'#b98f66',3,11,16,3);R(g,'rgba(255,255,255,.5)',0,15,22,1)});
  obj('MuiTen',16,28,(g,i)=>{const x=8,y=2+i*2;for(let k=0;k<5;k++)R(g,INK,x-6+k,y-1+k,13-k*2,3);for(let k=0;k<4;k++)R(g,VISOR,x-4+k,y+k,9-k*2,1)});
  obj('Cho_Nam',16,18,g=>X.drawDog(g,0,2,0));
  {const c=mk(18*2*3,18*2*4),g=c.getContext('2d');g.scale(2,2);['down','left','right','up'].forEach((d,j)=>{for(let i=0;i<3;i++){g.save();g.translate(i*18,j*18);if(d=='left'){g.translate(18,0);g.scale(-1,1)}X.drawDog(g,1,3-(i!=1?1:0),1);g.restore()}});out('img/characters/!$Cho',up(c))}
  // ---- ô bản đồ: A5 = ô đi được / ô chặn (trong suốt), B = hàng rào
  {const c=mk(384,768);out('img/tilesets/Astra_O',c);const b=mk(768/1.5,768/1.5),g=b.getContext('2d');g.scale(2,2);R(g,INK,16+5,1,6,15);R(g,PAPER,16+6,2,4,13);R(g,INK,16,4,16,5);R(g,PAPER,16,5,16,3);out('img/tilesets/Astra_DoVat',up(b))}
  // ---- chân dung: 8 nét mặt một tờ, 3 tờ để nét chì rung
  const M=['ok','smile','worry','down','panic','blank','cold','shut'];
  for(const[n,w]of[['Astra','astra'],['Harris','harris'],['Takeru','takeru'],['Jarvis','jarvis'],['Molly','molly'],['PhiHanhGia','astro']])for(let s=0;s<3;s++){const c=mk(576,288),g=c.getContext('2d');g.imageSmoothingQuality='high';M.forEach((m,i)=>{const q=mk(400,400),z=q.getContext('2d');z.scale(2,2);X.portrait(z,w,m,s/3.4+.05+2);g.drawImage(q,i%4*144,(i/4|0)*144,144,144)});out(`img/faces/${n}${s?'_'+(s+1):''}`,c)}
  // ---- hình minh hoạ
  for(const[n,d]of[['NganKeo',X.drawer],['SanNha',X.floor]])for(let s=0;s<3;s++){const c=mk(462,462),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,462,462);const q=mk(456,456),z=q.getContext('2d');z.scale(2.28,2.28);X.setG(z,s);d(z);g.fillStyle='#17122a';g.fillRect(3,3,456,456);g.drawImage(q,3,3);out(`img/pictures/${n}${s?'_'+(s+1):''}`,c)}
  ['#5b3b78','#7a3f2a','#3e5a4e','#6f93b8'].forEach((col,i)=>{const c=mk(116,82),g=c.getContext('2d');g.scale(1.25,1.25);g.lineWidth=4;g.strokeStyle=INK;g.fillStyle=PAPER;const p=new Path2D('M4 34Q46-6 88 34Q46 66 4 34Z');g.fill(p);g.stroke(p);for(const[x,y,r,f]of[[46,33,15,col],[46,33,7,INK],[41,27,4,'#fff']]){g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()}out('img/pictures/Mat_'+(i+1),c)});
  {const c=mk(816,624),g=c.getContext('2d'),ox=168,oy=48;g.fillStyle='rgba(16,14,52,.55)';g.fillRect(0,0,816,624);const l=g.createRadialGradient(117*3+ox,60*3+oy,6,117*3+ox,60*3+oy,162);l.addColorStop(0,'rgba(126,154,255,.9)');l.addColorStop(1,'rgba(126,154,255,0)');g.globalCompositeOperation='source-atop';g.fillStyle=l;g.fillRect(0,0,816,624);g.globalCompositeOperation='source-over';g.fillStyle='rgba(190,200,255,.10)';g.beginPath();g.moveTo(64*3+ox,48*3+oy);g.lineTo(96*3+ox,48*3+oy);g.lineTo(112*3+ox,150*3+oy);g.lineTo(60*3+ox,150*3+oy);g.fill();out('img/pictures/BongToi_PhongNgu',c)}
  // ---- màn hình chính
  {__x.stop();await wait(100);const c=mk(816,624),g=c.getContext('2d');X.cv.width=816;X.cv.height=624;X.poster(1.2);g.drawImage(X.cv,0,0);g.textAlign='center';g.font='700 58px MaliX';g.lineWidth=12;g.lineJoin='round';g.strokeStyle='#f7f4f8';g.strokeText('Astra và phi hành gia',408,84);g.fillStyle=INK;g.fillText('Astra và phi hành gia',408,84);g.font='22px PHX';g.strokeText('Chapter 1',408,116);g.fillText('Chapter 1',408,116);out('img/titles1/ManHinhChinh',c)}
  // ---- hệ thống
  {const c=mk(192,192),g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,96,96);
   const fr=(x,y,w,h)=>{g.fillStyle='#000';g.fillRect(x+1,y,w-2,h);g.fillRect(x,y+1,w,h-2);g.clearRect(x+6,y+6,w-12,h-12);g.fillStyle='#fff';g.fillRect(x+3,y+2,w-6,3);g.fillRect(x+3,y+h-5,w-6,3);g.fillRect(x+2,y+3,3,h-6);g.fillRect(x+w-5,y+3,3,h-6)};fr(96,0,96,96);
   g.fillStyle='#fff';g.beginPath();g.moveTo(132,32);g.lineTo(156,32);g.lineTo(144,24);g.fill();g.beginPath();g.moveTo(132,64);g.lineTo(156,64);g.lineTo(144,72);g.fill();
   g.fillStyle='rgba(255,255,255,.16)';g.fillRect(98,98,44,44);
   const hand=(x,y)=>{g.save();g.translate(x,y);g.scale(.68,.68);const p=new Path2D('M2 6q0-3 4-3h7q4-2 8 1l10 2q3 1 2 4-1 2-4 2h-8q2 1 1 3 1 2-1 3 0 3-4 3H8q-6 0-6-7z');g.fillStyle='#e8334a';g.strokeStyle='#000';g.lineWidth=2;g.lineJoin='round';g.fill(p);g.stroke(p);g.lineWidth=1.3;g.stroke(new Path2D('M14 12h8M14 15.5h7'));g.restore()};hand(144,100);hand(169,100);hand(145,124);hand(168,124);
   const C=['#ffffff','#a6c8ff','#ff8f9f','#a6e3a8','#8fd6e0','#c9a6ff','#ffe08a','#a9a2b5','#8a8296','#4a90e0','#ff5c8a','#50b060','#40a0c0','#9060d0','#ffb562','#000000','#8fb8ff','#ffe08a','#ff5c6a','#201828','#ff9b4a','#ffd58a','#4060c0','#60a0f0','#90ff90','#8a8296','#6080ff','#a060ff','#ffd060','#90ff90','#ff90ff','#ff60ff'];C.forEach((v,i)=>{g.fillStyle=v;g.fillRect(96+i%8*12,144+(i/8|0)*12,12,12)});out('img/system/Window',c)}
  {const c=mk(68,44),g=c.getContext('2d');g.scale(2,2);const p=new Path2D('M2 6q0-3 4-3h7q4-2 8 1l10 2q3 1 2 4-1 2-4 2h-8q2 1 1 3 1 2-1 3 0 3-4 3H8q-6 0-6-7z');g.fillStyle='#e8334a';g.strokeStyle='#000';g.lineWidth=2;g.lineJoin='round';g.fill(p);g.stroke(p);g.lineWidth=1.3;g.stroke(new Path2D('M14 12h8M14 15.5h7'));out('img/system/BanTay',c)}
  for(const[n,w,h]of[['IconSet',512,640],['Balloon',384,720],['Shadow1',48,48],['Shadow2',144,48],['Damage',480,160],['States',768,960],['Weapons1',864,576],['Weapons2',864,576],['Weapons3',864,576],['ButtonSet',528,96],['Loading',320,80],['GameOver',816,624]])out('img/system/'+n,mk(w,h));
  {const c=mk(144,144),g=c.getContext('2d'),q=mk(400,400),z=q.getContext('2d');z.scale(2,2);X.portrait(z,'astra','ok',2);g.imageSmoothingQuality='high';g.drawImage(q,0,0,144,144);out('icon/icon',c)}
  return F},{mali,ph});
 for(const n in files)put(n+'.png',Buffer.from(files[n],'base64'));
 console.log(Object.keys(files).length,'ảnh');
 // ---------- âm thanh
 const au=await pg.evaluate(async()=>{
  const X=window.__x,SR=44100,O={},b64=f=>{const i=new Int16Array(f.length);for(let k=0;k<f.length;k++)i[k]=Math.max(-1,Math.min(1,f[k]))*32767;const u=new Uint8Array(i.buffer);let s='';for(let k=0;k<u.length;k+=32768)s+=String.fromCharCode(...u.subarray(k,k+32768));return btoa(s)};
  const make=async(len,fn,gain,echo=1)=>{const ac=new OfflineAudioContext(1,Math.ceil(len*SR),SR),m=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=2200;m.gain.value=gain;m.connect(f);f.connect(ac.destination);if(echo){const d=ac.createDelay(),g=ac.createGain();d.delayTime.value=.31;g.gain.value=.3;f.connect(d);d.connect(g);g.connect(d);g.connect(ac.destination)}
   const tone=(n,t,l,v,w)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=w;o.frequency.value=440*2**((n-69)/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0005,t+l);o.connect(g);g.connect(m);o.start(t);o.stop(t+l+.05)};fn(tone);return(await ac.startRendering()).getChannelData(0)};
  for(const[n,k]of[['ManHinhChinh','title'],['BuoiSang','morning'],['TruongHoc','school'],['HoangSo','panic'],['BanDem','night'],['Bien','sea']]){const s=X.SONGS[k],q=30/s.bpm,N=Math.max(s.a.length,8*s.pad.length)*(k=='panic'?2:1),L=N*q,d=await make(L*2,t=>{for(let i=0;i<N*2;i++){const a=s.a[i%s.a.length];if(a)t(a,i*q,q*(s.len||2.4),s.v,s.w);if(i%8==0)for(const p of s.pad[(i/8|0)%s.pad.length])t(p,i*q,q*8,s.v*.6,'triangle')}},2);const A=Math.round(L*SR);O['bgm/'+n]=b64(d.subarray(A,A*2))}
  const S={GiongNoi:[.12,t=>t(72,0,.06,.16,'square'),0],Chon:[.2,t=>t(81,0,.1,.16,'square')],ConTro:[.15,t=>t(76,0,.05,.1,'square')],Huy:[.2,t=>t(64,0,.1,.14,'square')],KhongDuoc:[.5,t=>t(40,0,.3,.3,'square')],LuuGame:[.8,t=>{t(72,0,.2,.14,'sine');t(79,.1,.4,.16,'sine')}],
   DanHarris:[1.9,t=>{let x=0;for(const n of[64,67,71,74,71,67,76,74,0,63,64]){if(n)t(n,x,.16,.16,'sawtooth');x+=n?.12:.33}}],KeoNganKeo:[.6,t=>t(36,0,.25,.5,'triangle')],Tach:[.2,t=>t(88,0,.05,.2,'square')],GoCua:[.5,t=>{t(41,0,.16,.9,'triangle');t(53,0,.05,.3,'square')}],NhatVach:[1.4,t=>t(65,0,.6,.35,'sine')],TinNhan:[.25,t=>t(83,0,.07,.13,'square')],LiecMat:[.4,t=>t(66,0,.15,.2,'square')]};
  for(const n in S)O['se/'+n]=b64(await make(S[n][0],S[n][1],1,S[n][2]??1));return O});
 for(const n in au){const r=__dirname+'/t.raw';fs.writeFileSync(r,Buffer.from(au[n],'base64'));const o=path.join(OUT,'audio',n);fs.mkdirSync(path.dirname(o),{recursive:true});for(const[e,c]of[['ogg',['-c:a','libvorbis','-q:a','4']],['m4a',['-c:a','aac','-b:a','112k']]])execFileSync(FF,['-y','-loglevel','error','-f','s16le','-ar','44100','-ac','1','-i',r,...c,o+'.'+e])}
 console.log(Object.keys(au).length,'âm thanh');await br.close()})().catch(e=>{console.error(e);process.exit(1)});
