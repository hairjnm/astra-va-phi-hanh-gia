/* ==================== KHUNG DÙNG CHUNG CHO CHAPTER 4–7 ==================== */
const con_=w=>!(S.f.mat||[]).includes(w); // người đó còn tới trường không
const nhieu=x=>x==null?[]:typeof x=='string'||!Array.isArray(x[0])&&NAME[x[0]]&&x.length==3?[x]:x;
/* nhắc lại khi vào thẳng một chapter */
async function nhoLai(n){
 S.f={song:'Bảy ngày',book:true,candy:1,doc:1,har:n>5?4:3,tak:n>5?4:3,mol:n>5?4:3,jar:n>5?4:3,told:[],boss:[],mat:[]};
 enter('night',1.2,4,'down');hero.lie=1;play('night');goal('');await light();await talk(`Nhắc lại Chapter ${n-1} một chút.`);
 const a=BAN4[await ask('astra','ok','Trước đây, Astra đã nhắn cho ai đầu tiên?',BAN4.map(w=>NAME[w]))],L=BAN4.filter(w=>w!=a),b=L[await ask('astra','ok','Rồi nhắn tiếp cho ai?',L.map(w=>NAME[w]))];S.f.told=[a,b];
 const m=BAN4[await ask('astra','ok','Đêm nhạc của Harris, ai đưa Astra về?',BAN4.map(w=>NAME[w]))];S.f.mate=m;S.f[KHOA[m]]+=2;
 if(n>=6){const i=await ask('astra','ok','Ghế của Jarvis trong lớp bây giờ…',['Có người ngồi.','Chỉ còn cái áo hoodie.']);if(i)thang('jarvis')}else S.f.x_jar=await ask('astra','ok','Trước mặt Jarvis, Astra hay…',['Ngồi im.','Cười cho qua.'])?3:0;
 if(n>=7)S.f.tocmoi=2;if(n>=7){const i=await ask('astra','ok','Còn ghế của Molly?',['Có người ngồi.','Trống.']);if(i)thang('molly')}else if(n>=5)S.f.x_mol=await ask('astra','ok','Trước mặt mọi người, Astra hay nói về Molly…',['Ít thôi.','Cho mọi người cười.'])?3:0;
 if(n>=7){const i=await ask('astra','ok','Với Harris, Astra hay…',['Nghe cho hết bài.','Trêu cho vui.']);S.f.x_har=i?3:0;if(i)S.f.c_har=['Con mèo nhà tớ cũng hát được bài này.','Đoạn đứt dây là đoạn hay nhất mà.']}
 await black()}
/* phòng của Astra. toi: 0 sáng, 1 ba giờ sáng (đang nằm), 2 buổi tối */
function phongAstra(toi,o={}){
 marks=o.vach;if(toi){enter('night',...(toi==2?[5,9,'up']:[1.2,4,'down']));if(toi==1){hero.lie=1;song=null}else play('night')}else{enter('bed',4,7);play('morning')}goal('');
 const D_=(x,y,w,h,k,def,opt)=>thing(x,y,w,h,()=>typeof o[k]=='function'?o[k]():talk(...nhieu(o[k]||def)),opt),TEN={takeru:'Chiếc móc khoá',molly:'Quyển sách',jarvis:'Bức tranh'};
 (S.f.told||[]).slice(0,2).filter(w=>w!='harris').forEach((w,i)=>thing(i?9:6,3.5,1,1,async()=>{if(w=='takeru'&&S.f.upkhoa)return talk('Chiếc móc khoá nằm úp mặt xuống bàn.');await talk({takeru:'Chiếc móc khoá Takeru tặng.',molly:'Quyển sách Molly tặng.',jarvis:'Bức tranh Jarvis vẽ.'}[w]);await inspect(GIFT[w].make());if(o.sau&&o.sau[w])await o.sau[w]()},{pic:GIFT[w].pic,top:TEN[w]}));
 D_(7,0,1,3,'lich','Cuốn lịch.',{top:'Cuốn lịch'});D_(8,0,2,3,'guong',[['astra','blank','…']],{top:'Cái gương'});D_(6,3,4,1,'keo','Ngăn kéo đóng không hết.',{top:'Ngăn kéo'});D_(6,4,4,1,'may','Nhóm chat im.',{desktop:'Máy tính'});
 D_(4,1,2,2,'cuaso',toi?'Ngoài cửa sổ không có ai.':'Trời sáng. Dưới đường có người dắt chó.');D_(0,1,4,2,'poster','Poster ban nhạc.');D_(0,3,3,4,'giuong',toi?[['astra','down','Chưa ngủ lại được.']]:'Chăn gấp làm tư.');
 thing(0,9,2,2,async()=>{if(o.ke)return o.ke();await talk('“Hoá Thân”. Giấy nhớ vẫn kẹp ở chỗ cũ.');if(!await ask('astra','ok','…',['Mở ra xem','Để đó']))await inspect(sachItem())},{top:'Kệ sách'});
 if(toi)thing(4,10,2,1,()=>typeof o.cua=='function'?o.cua():talk(...nhieu(o.cua||'Ngoài phòng khách chỉ có tiếng tủ lạnh.')));else thing(4,10,2,1,0,{solid:0,step:o.cua})}
const nam=async(...L)=>{marker=null;goal('');await goTo(hero,3,4,1.3);Object.assign(hero,{x:1.2,y:4,fx:1.2,fy:4,t:1,dir:'down',lie:1});await sleep(900);await talk(...L);song=null;await sleep(1400);await black()};
const thucday=async(...L)=>{await light();await sleep(700);await talk('3 giờ sáng.');Object.assign(hero,{x:3,y:4,fx:3,fy:4,lie:0,dir:'down',t:1});await sleep(600);if(L.length)await talk(...L);play('night')};
/* lớp học: ai còn thì ngồi, ai không còn thì chỗ trống */
function lopHoc(ban={},o={}){
 enter('klass',...(o.vao||[11,4,'down']));play(o.nhac||'school');goal('');desks(Object.assign(['Mặt bàn khắc tên một ban nhạc.','Bàn của Molly. Sạch tới mức soi được đèn.','Bàn của Harris.','Bàn của Astra.','Bàn của Takeru.','Bàn của Jarvis.','Bàn trống.'].map((l,i)=>ban[i]||l),{nomilk:1}));
 const C={molly:[5,7],harris:[8,7],takeru:[5,10],jarvis:[8,10]},F={};for(const w of BAN4)if(con_(w))F[w]=person(w,...C[w],'up',()=>talk(NAME[w]+' đang chép bài.'),{stay:1});
 if(!F.jarvis)thing(8,10,1,1,()=>talk('Cái áo hoodie vẫn vắt trên ghế. Không ai dám dời đi.'),{pic:'hoodie'});if(!F.molly)thing(5,7,1,1,()=>talk('Ghế của Molly. Trên ghế có một cái nhãn tên, dán ngay ngắn.'),{pic:'chair'});
 thing(3,0,6,3,()=>talk(o.bang||'Bảng vừa lau. Còn ướt.'));thing(9,0,2,3,()=>talk('Góc thông báo.'));thing(5,3,3,1,()=>talk('Bàn giáo viên.'));
 F.ngoi=things.find(t=>t.x==2&&t.y==9);return F}
const bangChu=(...L)=>{const g=bgc.getContext('2d');g.setTransform(2,0,0,2,0,0);R(g,'#3e5a4e',53,8,102,26);g.fillStyle='#dfe9e2';g.font='9px "Itim",cursive';L.forEach((l,i)=>g.fillText(l,58,18+i*11))};
/* nói chuyện với đủ người rồi mới đi tiếp */
function duNguoi(L,text,xong){const f={};const ve=()=>{const n=L.filter(k=>f[k]).length;if(n<L.length)goal(`${text} (${n}/${L.length})`);else{goal('');xong()}};ve();return k=>{if(!f[k]){f[k]=1;ve()}}}
/* ngồi yên cho người ta vẽ: đừng chạm vào màn hình */
const yenWork=(m,giay=4.2)=>{let d=0,loi=0,rung=0,c=canh('mau',{m});return{text:'Ngồi yên. Đừng chạm vào gì hết.',btns(){return[]},tap(){if(this.lock)return;loi++;rung=.5;d=Math.max(0,d-1.2);blip(40,.1,.08,'triangle');sfx('…',66,24);if(loi>6){this.say('');this.end(500)}},draw(g,t){const dt=Math.min(.06,tick-(this.t||tick));this.t=tick;if(!this.lock){if(rung>0)rung-=dt;else d+=dt;if(Math.random()<.05)blip(92+Math.random()*4,.05,.014,'sawtooth');if(d>=giay){this.say('');this.end(600)}}g.fillStyle='#e6ddcc';g.fillRect(0,0,200,200);g.save();g.translate(rung>0?Math.sin(t*40)*2:0,24);g.scale(.735,.735);c(g,t,1);g.restore();g.strokeStyle='#4a4355';g.lineWidth=3;g.beginPath();g.arc(184,16,9,0,7);g.stroke();g.strokeStyle='#e8334a';g.beginPath();g.arc(184,16,9,-1.57,-1.57+6.28*Math.min(1,d/giay));g.stroke()}}};
/* phòng khách nhà cũ thu nhỏ: tranh treo trong mơ */
const khungNha=(con,toi)=>{const c=mk(384,320),g=c.getContext('2d'),a=ROOM.phongkhach.con,b=ROOM.phongkhach.toi;g.scale(2,2);ROOM.phongkhach.con=con;ROOM.phongkhach.toi=toi;phongkhach(g);ROOM.phongkhach.con=a;ROOM.phongkhach.toi=b;return G2=>{G2.fillStyle=INK;G2.fillRect(0,12,200,176);G2.fillStyle='#c79a45';G2.fillRect(3,15,194,170);G2.drawImage(c,10,22,180,156)}};

const banKhach=(...l)=>thing(5,6,3,1,()=>talk(...(l.length?l:['Cái bàn.'])));

/* ---------- LUẬT RIÊNG CỦA TỪNG HÀNH TINH ---------- */
const mucY=()=>100/(cv.clientHeight/vh);
/* Chapter 4: ba tiếng gõ, rồi phải đứng yên */
const yen=tr=>!tr.E.some(e=>!e.chet&&e.z==tr.zone);
const luat4=(tr,dt)=>{if(!tr.gocua){tr.cho4=11;tr.gocua=(s=2.1)=>{if(tr.gc==null&&!(tr.soi>0)){tr.gc=0;tr.gs=s;tr.gn=0}}}
 if(tr.lang>0)tr.lang-=dt;if(!(tr.boss&&tr.boss.hien)&&!yen(tr)&&tr.gc==null&&!(tr.soi>0)){tr.cho4-=dt;if(tr.cho4<=0){tr.cho4=15;tr.gocua()}}
 if(tr.gc!=null){tr.gc+=dt;while(tr.gn<3&&tr.gc>tr.gn*.42){sfx('cốc',38+tr.gn*11,30-tr.gn%2*5);blip(41,.16,.32,'triangle');blip(53,.05,.12,'square');tr.gn++}if(tr.gc>1.5){tr.gc=null;tr.soi=tr.gs;tr.soi0=tr.gs;tr.lang=tr.gs;tr.B=tr.B.filter(q=>q.me);tr.solan=(tr.solan||0)+1;if(tr.solan<3)noi(tr.P.x,tr.P.y-32,'Đứng yên.',1500,'nho')}}
 if(tr.soi>0){tr.soi-=dt;const P=tr.P;if(tr.soi0-tr.soi>.3&&(P.dx||P.dy)&&tr.co(P.x,P.y)!='u'&&P.i<=0){if(tr.dau(1))noi(P.x,P.y-32,'!',700,'to')}}
 const m=tr.may4;if(m){m.t+=dt*.9;if(m.t>=1){noi(tr.P.x,tr.P.y-30,m.chu,2100,'nho');tr.may4=null}}};
const phu4=(g,tr)=>{if(tr.gc!=null){g.fillStyle=`rgba(8,6,20,${Math.min(.5,tr.gc*.34)})`;g.fillRect(0,0,LW,LH)}if(tr.soi>0){const u=Math.min(1,(tr.soi0-tr.soi)*4,tr.soi*4);g.fillStyle=`rgba(8,6,20,${.56*u})`;g.fillRect(0,0,LW,LH);const a=Math.sin((tr.soi0-tr.soi)*2.4)*.55,x=LW/2;g.fillStyle=`rgba(255,226,150,${.24*u})`;for(const w of[.34,.2]){g.beginPath();g.moveTo(x-7,-4);g.lineTo(x+Math.tan(a-w)*LH,LH);g.lineTo(x+Math.tan(a+w)*LH,LH);g.lineTo(x+7,-4);g.fill()}g.fillStyle='#ffe6a0';g.beginPath();g.arc(x,0,9,0,7);g.fill();g.fillStyle=INK;g.beginPath();g.arc(x+a*9,1,4.5,0,7);g.fill()}};
/* Chapter 5: màu hiện ra chỗ cô đi qua, và vẽ cầu */
const L5={nenlai(tr,b){const s=tr.nencv,cu=b&&tr.xam,c=cu||(tr.xam=mk(s.width,s.height)),g=c.getContext('2d');g.save();if(cu){const y=b[0]*T*2,h=(b[1]-b[0]+1)*T*2;g.beginPath();g.rect(0,y,c.width,h);g.clip();g.clearRect(0,y,c.width,h)}g.drawImage(s,0,0);g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='source-over';g.fillStyle='rgba(250,248,242,.42)';g.fillRect(0,0,c.width,c.height);g.restore();/* chỗ trống trong bản đồ vẫn là giấy */},
 venen(g,tr){const W=tr.W*T,H=tr.H*T;if(!tr.xam)this.nenlai(tr);if(!tr.mau5){tr.mau5=mk(W,H);tr.tam5=mk(1,1)}const P=tr.P,m=tr.mau5.getContext('2d');if(!tr.mau5x||Math.hypot(P.x-tr.mau5x,P.y-tr.mau5y)>3||tr.boss&&tr.boss.chet){tr.mau5x=P.x;tr.mau5y=P.y;const r=tr.boss&&tr.boss.chet?46+tr.boss.ts*120:40,q=m.createRadialGradient(P.x,P.y,4,P.x,P.y,r);q.addColorStop(0,'rgba(0,0,0,.7)');q.addColorStop(.6,'rgba(0,0,0,.35)');q.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=q;m.fillRect(P.x-r,P.y-r,r*2,r*2)}
  g.drawImage(tr.xam,0,0,W,H);const t=tr.tam5;if(t.width!=LW*2||t.height!=LH*2){t.width=LW*2;t.height=LH*2}const k=t.getContext('2d');k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='source-over';k.clearRect(0,0,t.width,t.height);k.setTransform(2,0,0,2,-tr.cx*2,-tr.cy*2);k.drawImage(tr.nencv,0,0,W,H);k.globalCompositeOperation='destination-in';k.drawImage(tr.mau5,0,0,W,H);g.drawImage(t,tr.cx,tr.cy,LW,LH)},
 vephia(tr){const P=tr.P,[dx,dy]=D[P.dir];let i=Math.floor(P.x/T)+dx,j=Math.floor(P.y/T)+dy,n=0;if(tr.M[j]?.[i]!='~')return false;P.cho=.35;if(tr.muc<=0){noi(P.x,P.y-30,'Hết mực. Tìm lọ mực.',1100,'nho');blip(40,.1,.07);return true}if(dy)P.x=(i+.5)*T;const j0=j;while(n<3&&tr.M[j]?.[i]=='~'){tr.M[j][i]='=';i+=dx;j+=dy;n++}tr.muc--;tr.dem('cau');tr.venlai(Math.min(j0,j)-1,Math.max(j0,j)+1);sfx('soạt',50,46);for(let q=0;q<3;q++)setTimeout(()=>blip(88+q*2,.08,.05,'sawtooth'),q*70);return true},
 phu(g,tr){if(!(tr.boss&&tr.boss.hien)){const y=mucY();g.fillStyle='rgba(0,0,0,.72)';g.fillRect(4,y,58,13);for(let i=0;i<tr.o.muc;i++){g.fillStyle=i<tr.muc?'#fff':'#4a4355';g.beginPath();g.arc(33+i*5,y+7.5,1.9,0,7);g.fill();g.beginPath();g.moveTo(31.3+i*5,y+6.6);g.lineTo(33+i*5,y+3);g.lineTo(34.7+i*5,y+6.6);g.fill()}g.fillStyle='#fff';g.font='8px "Itim",cursive';g.fillText('Mực',9,y+9.4)}if(tr.chop>0){tr.chop-=.016;g.fillStyle=`rgba(255,255,255,${Math.min(1,tr.chop*3)})`;g.fillRect(0,0,LW,LH)}}};
NEN.chi.cau=(g,x,y,i,j)=>{NEN.chi.vuc(g,x,y,i,j);R(g,'#e9dfca',x+1,y,14,16);g.strokeStyle='#2a2733';g.lineWidth=1;for(let k=0;k<4;k++){g.beginPath();g.moveTo(x+1+hs(i,j,k),y+2+k*4);g.lineTo(x+15-hs(j,i,k),y+2.6+k*4);g.stroke()}g.lineWidth=1.5;for(const q of[1,15]){g.beginPath();g.moveTo(x+q,y-.5);g.lineTo(x+q+hs(i,j)-.5,y+16.5);g.stroke()}};
/* Chapter 6: người lớn đi qua đi lại trên đầu */
const luat6=(tr,dt)=>{if(tr.boss&&tr.boss.hien||yen(tr))return;tr.chan6=(tr.chan6??7)-dt;if(tr.chan6<=0){tr.chan6=4.6+Math.random()*2;const P=tr.P;if(Math.random()<.6)noi(P.x+(Math.random()-.5)*90,P.y-60,['ẹc… ẹc ẹc…','…rẹt… rẹt rẹt…','…xè… xè…'][Math.random()*3|0],1300,'nho');for(let k=0;k<2;k++)DON.roi(tr,P.x+(k?(Math.random()<.5?-1:1)*46:0),P.y-k*40,{r:25,T:1.15+k*.5,keo:.25,tieng:0,khi:()=>{tr.rung=.35;blip(26,.35,.3,'triangle');sfx('ẦM',50,30)},ve:(g,z,u)=>{g.save();g.translate(z.x,z.y);g.fillStyle=`rgba(14,6,10,${z.no?.6-z.tn:.18+.4*u})`;g.beginPath();g.ellipse(0,0,19*(.6+.4*u),27*(.6+.4*u),0,0,7);g.fill();g.strokeStyle='rgba(255,120,90,.8)';g.lineWidth=1;g.beginPath();g.ellipse(0,0,25,20,0,0,7);g.stroke();const y=z.no?0:-150*(1-u*u);if(u>.55){g.translate(0,y);g.fillStyle=INK;g.beginPath();g.ellipse(0,6,16,20,0,0,7);g.fill();g.fillStyle='#4a2e22';g.beginPath();g.ellipse(0,5,14,18,0,0,7);g.fill();g.fillStyle='#6b4630';g.beginPath();g.ellipse(0,9,11,12,0,0,7);g.fill();g.fillStyle=INK;g.fillRect(-15,-190,30,188);g.fillStyle='#4a4458';g.fillRect(-13,-190,26,186)}g.restore()}})}};
const phu6=(()=>{let c;return(g,tr,t)=>{if(tr.toi||tr.tayao){g.fillStyle='#050308';g.fillRect(0,0,LW,LH)}if(tr.tayao){c=c||canh('tayao');const s=Math.min(1.1,LW/272);g.save();g.translate((LW-272*s)/2,(LH-208*s)*.34);g.scale(s,s);c(g,t,1);g.restore()}}})();
/* Chapter 7: cả hành tinh vỗ tay theo nhịp, đánh trúng nhịp thì đau */
const NH7=.6,pha7=tr=>{if(ac&&!mute&&song=='hat'&&ac.state=='running')return(step-(nextT-ac.currentTime)/.3)/2;return tr.t/NH7};
const L7={luat(tr){const p=pha7(tr),n=Math.floor(p);if(n!=tr.nhip){tr.nhip=n;tr.dap=.14;if(!tr.lech||n%2)blip(97,.03,.035);if(n%4==0)sfx('bộp bộp',18+hash(n)*64,16+hash(n*3)*8)}if(tr.dap>0)tr.dap-=tick0;if(tr.lech){const h=Math.floor(p-.42);if(h!=tr.nhip2){tr.nhip2=h;tr.dap2=.16;blip(63,.05,.13,'triangle')}if(tr.dap2>0)tr.dap2-=tick0}},
 ramdon(tr){const p=pha7(tr),f=p-Math.round(p),h=p-.42,f2=h-Math.round(h);if(tr.lech){tr.he=Math.abs(f2)<.24?2:Math.abs(f)<.17?.35:.75;if(tr.he==2)noi(tr.P.x,tr.P.y-32,'lệch!',500,'to')}else{tr.he=Math.abs(f)<.24?1.5:.7;if(tr.he>1)tr.dem('nhip'),noi(tr.P.x,tr.P.y-32,'HAY!',500,'to')}},
 danh:tr=>tr.he||1,
 san(g,tr,t){const P=tr.P,u=Math.max(0,(tr.lech?tr.dap2:tr.dap)||0)/.15;g.strokeStyle=tr.lech?`rgba(255,181,98,${.25+.7*u})`:`rgba(255,232,150,${.2+.7*u})`;g.lineWidth=1+u*2;g.beginPath();g.ellipse(P.x,P.y,11+u*5,6+u*3,0,0,7);g.stroke()}};

/* ---------- BA TRẬN NGOÀI ĐỜI ---------- */
const veNguoi=(who,k=1.3,tay)=>(g,b,t,tr)=>{if(b.trong&&!b.lo)return;const di=!!b.mv,f=di?(t*9|0)%2+1:0,dx=(b.mv?b.mv.x1-b.x:tr.P.x-b.x),dy=(b.mv?b.mv.y1-b.y:tr.P.y-b.y),d=b.ngoi?'down':Math.abs(dx)>Math.abs(dy)*1.2?(dx>0?'right':'left'):dy>0?'down':'up',s=sprite(who,d,f),w=22*k,h=30*k;R(g,'rgba(12,8,20,.35)',b.x-7*k,b.y-1,14*k,3.4);const ve=()=>g.drawImage(s,b.x-w/2+(b.ldx?Math.sin(t*50)*b.ldx:0),b.y-h*.88+(b.ngoi?4:0),w,h);ve();if(b.vang>0){g.globalCompositeOperation='lighter';g.globalAlpha=.5;ve();g.globalAlpha=1;g.globalCompositeOperation='source-over'}if(tay&&!b.ngoi)tay(g,b.x+(d=='left'?-9:9)*k,b.y-8*k,d=='left'?-1:1,t,b)};
const caiDao=(g,x,y,d)=>{g.save();g.translate(x,y);g.scale(d,1);g.rotate(-.7);R(g,INK,-2,-2.5,15,5);R(g,'#8a5a3e',-1,-1.5,6,3);R(g,'#cfd6dc',5,-1.5,7,3);R(g,'#a3324f',9,-1.5,3,3);g.restore()};
const caiKeo=(g,x,y,d,t,b)=>{const m=b.mv?Math.abs(Math.sin(t*16))*.5:.18;g.save();g.translate(x,y);g.scale(d,1);for(const k of[-1,1]){g.save();g.rotate(k*m-.3);R(g,INK,0,-1.5,12,3);R(g,'#dfe6ee',1,-.8,10,1.6);g.strokeStyle='#d8b978';g.lineWidth=1.6;g.beginPath();g.arc(-3,k*2,2.6,0,7);g.stroke();g.restore()}g.restore()};
let matCuoi;const khungVe=(x,y)=>({x,y,r:11,cao:14,hp:13,cho:1+hash(x)*1.5,vang:0,nang:1,mau:'#f6f3ea',ve(g,v){if(!matCuoi){matCuoi=mk(120,120);const c=matCuoi.getContext('2d');c.scale(.6,.6);portrait(c,'astra','smile',0);c.globalCompositeOperation='saturation';c.fillStyle='#808080';c.fillRect(0,0,200,200)}R(g,'rgba(12,8,20,.3)',v.x-12,v.y-1,24,3);if(v.chet){R(g,INK,v.x-13,v.y-9,26,9);R(g,'#8a6248',v.x-12,v.y-8,24,7);R(g,'#f6f3ea',v.x-9,v.y-7,7,5);R(g,'#f6f3ea',v.x+1,v.y-6,8,4);return}for(const k of[-9,8]){R(g,INK,v.x+k-.5,v.y-12,2.4,13)}R(g,INK,v.x-13,v.y-32,26,26);R(g,'#8a6248',v.x-12,v.y-31,24,24);g.drawImage(matCuoi,v.x-10,v.y-29,20,20);if(v.vang>0){v.vang-=.016;g.fillStyle='rgba(255,255,255,.6)';g.fillRect(v.x-12,v.y-31,24,24)}}});
Object.assign(BOSS,{
 jarvis:{ten:'JARVIS',hp:112,r:9,cao:12,co:42,mau:'#5f7a66',ve:veNguoi('jarvis',1.3,caiDao),
  async mo(b,tr){b.lo=1;await sleep(500);await talk(['jarvis','cold','Ngồi yên.'],['jarvis','ok','Sắp thật rồi.']);b.lo=0},
  lai(b,tr){tr.vat=[]},
  moi(b,tr,dt){for(const v of tr.vat||[])if(!v.chet&&(v.cho-=dt)<=0){v.cho=2.5;DON.nham(tr,v.x,v.y-16,1,0,66,'mong',{r:5})}},
  don:function*(b,tr){const L=['Đừng cười nữa.','Cái mặt đó không phải của cậu.','Cậu cứ cử động hoài.','Chỗ này lúc nãy buồn hơn.'];let n=0;tr.vat=tr.vat||[];for(;;){
   if(!tr.vat.some(v=>!v.chet)){yield DON.toi(b,6.5*T,3*T,.7);DON.nói(b,'Để tớ dựng lại.');tr.vat=[[2.5,4.6],[10.5,4.6],[6.5,6.9]].slice(0,n?3:2).map(([x,y])=>khungVe(x*T,y*T));for(const v of tr.vat)tr.Q.push({x:v.x,y:v.y-16,vx:0,vy:-30,t:.5,c:'#fff'});blip(48,.2,.1,'triangle');yield 1}
   DON.nói(b,L[n++%4]);for(let j=0;j<3;j++){DON.nham(tr,b.x,b.y-12,b.hp<56?3:2,.45,112,'dao');blip(84,.06,.05);yield .62}
   yield .35;for(let j=0;j<5;j++){DON.roi(tr,tr.P.x,tr.P.y,{r:15,T:.8,c:'#2a2733',tieng:36});yield .34}yield .6;
   for(let j=0;j<2;j++){b.ldx=1.5;yield .38;b.ldx=0;const P=tr.P,a=Math.atan2(P.y-b.y,P.x-b.x);yield DON.toi(b,...DON.gioihan(tr,P.x-Math.cos(a)*16,P.y-Math.sin(a)*12,8),.4,0);DON.roi(tr,b.x+Math.cos(a)*15,b.y+Math.sin(a)*12,{r:16,T:.34,c:'#a3324f',tieng:80});yield .75}yield .8}},
  async sau(b,tr){b.ngoi=1}},
 molly:{ten:'MOLLY',hp:96,r:9,cao:12,co:42,mau:'#d8b978',them:{trong:1},ve:(()=>{const V=veNguoi('molly',1.3,caiKeo);let bong;return(g,b,t,tr)=>{if(!bong){bong=mk(44,60);const c=bong.getContext('2d');c.drawImage(sprite('girlA','down',0),0,0);c.globalCompositeOperation='source-in';c.fillStyle='#0c0d22';c.fillRect(0,0,44,60)}for(const s of b.bong||[]){const u=s.cuoi>0?Math.sin(t*26)*1.2:0;g.globalAlpha=b.chet?Math.max(0,.8-b.ts):.82;g.drawImage(bong,s.x-14,s.y-34+u,28,39);if(s.cuoi>0){s.cuoi-=.016;g.globalAlpha=1;g.strokeStyle='#fff';g.lineWidth=1.3;g.beginPath();g.arc(s.x,s.y-23+u,4,.2,2.9);g.stroke()}g.globalAlpha=1}if(!b.trong||b.lo||b.chet)V(g,{...b,trong:0},t,tr)}})(),
  async mo(b,tr){b.lo=1;b.bong=[[2.4,4],[8.6,4],[2.2,8],[8.8,8.6],[5.5,2.6]].map(([x,y])=>({x:x*T,y:y*T,cuoi:0}));await sleep(500);await talk(['molly','smile','Cậu đứng yên đi.'],['molly','ok','Tớ cắt lại cho. Cho giống tớ.']);b.lo=0},
  lai(b){b.trong=1},
  don:function*(b,tr){const L=[...(S.f.c_mol||[]).filter(l=>l[0]!='('),'Cậu có phải cố đâu.','Lúc nào tớ cũng đứng ngay cạnh.','Họ nhìn cậu. Rồi họ cười tớ.'];let n=0;for(;;){
   b.trong=1;b.mv=null;blip(60,.1,.05,'sine');for(let j=0;j<(b.hp<48?4:3);j++){const s=b.bong[(n*3+j*2)%5];s.cuoi=.9;noi(s.x,s.y-30,j%2?'hahaha':'haha',800,'nho');blip(78+j*3,.08,.05);DON.nham(tr,s.x,s.y-12,b.hp<48?2:1,.3,88,'dao');yield .62}yield .4;
   const s=b.bong[Math.random()*5|0];b.x=s.x;b.y=s.y;b.trong=0;DON.nói(b,L[n++%L.length],2100);blip(72,.1,.08);yield .85;
   for(let j=0;j<(b.hp<48?3:2);j++){const P=tr.P,a=Math.atan2(P.y-b.y,P.x-b.x);b.ldx=1.4;yield .32;b.ldx=0;yield DON.toi(b,...DON.gioihan(tr,b.x+Math.cos(a)*78,b.y+Math.sin(a)*78,8),.46,0);blip(90,.05,.08);yield .5}yield 1.1;
   s.x=Math.max(28,Math.min(tr.W*T-28,b.x+(Math.random()-.5)*50));s.y=Math.max(48,Math.min(11*T,b.y+(Math.random()-.5)*40))}},
  async sau(b){b.ngoi=1}},
 harris:{ten:'HARRIS',hp:128,r:9,cao:12,co:44,mau:'#a3243f',ve:veNguoi('harris',1.35,(g,x,y,d,t,b)=>{g.save();g.translate(x,y);g.scale(d,1);g.rotate(b.mv?-.9:-.3);hinhVK(g,'guitar',0,2);g.restore()}),
  async mo(b,tr){b.lo=1;await sleep(500);await talk(['harris','smile','Hàng đầu đó.'],['harris','ok','Lần này cậu phải nghe hết.']);b.lo=0},
  don:function*(b,tr){const L=[...(S.f.c_har||[]).filter(l=>l[0]!='('),'Nhìn tớ này.','Ai cho cậu về?','Vỗ tay đi.'];let n=0,day=6;const mau=()=>b.hp/b.max;for(;;){
   const d=mau()>.75?6:mau()>.5?5:mau()>.25?4:3;if(d<day){day=d;sfx('PHỰT',50,28);blip(98,.12,.2);DON.nói(b,'…');yield .6}
   /* bài của cậu ấy, đúng nhịp */for(let j=0;j<4;j++){DON.tron(tr,b.x,b.y-12,day+2,72,'vong',{a:j*.35,r:5});[52,55,59,57].forEach((m,i)=>i==j&&blip(m,.3,.12,'sawtooth'));yield .6}
   /* loa phát lại những câu từng nghe */for(const x of[2.4,12.6]){noi(x*T,2.6*T,L[n++%L.length],1700,'nho');DON.nham(tr,x*T,2.4*T,3,.7,84,'vong',{r:5});yield .5}yield .5;
   for(let j=0;j<2;j++){const P=tr.P,a=Math.atan2(P.y-b.y,P.x-b.x);b.ldx=1.5;yield .36;b.ldx=0;yield DON.toi(b,...DON.gioihan(tr,P.x-Math.cos(a)*18,P.y-Math.sin(a)*12,8),.44,0);DON.roi(tr,b.x,b.y-4,{r:28,T:.42,c:'#a3243f',tieng:33});yield .85}yield .7;yield DON.toi(b,7.5*T,4*T,.7)}},
  async sau(b){b.ngoi=0}}
});
/* đánh ngoài đời: một mình, đồ thật */
const danhThat=(ban,nen,boss,o={})=>tran({ban:BAN[ban],chu:{},nen,boss,that:1,motminh:1,ao:'astraL',nhac:'that',nhacboss:'that',...o});
