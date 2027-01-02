/* ==================== ĐÁNH: một hệ thống dùng chung cho mọi chapter ====================
   tran({ban, chu, nen, boss, ...}) vẽ một dungeon từ bản đồ chữ rồi trả về Promise khi đánh xong.
   Bản đồ: # tường · khoảng trống là ngoài bản đồ · ~ vực · u gầm bàn · G cổng · S chỗ bắt đầu · B boss
           + máu · n mực · 1-9 mảnh ký ức (P phải nhặt thì cổng mới mở) · a-h quái (bảng chu)
           V vạch bút: chạy qua là gạch một nét, ngã thì dậy lại ở đó
           @ chỗ người chạy trước đứng đợi · K J A chỗ đặt đồ riêng của từng chapter (tr.diem) */

/* ---- thân thiết và điểm ẩn ---- */
const KHOA={harris:'har',takeru:'tak',molly:'mol',jarvis:'jar'},BAN4=['harris','takeru','molly','jarvis'];
const than=w=>Math.max(0,Math.min(100,26+9*((S.f[KHOA[w]]||0)+(told(w)?2:0)))),goi_duoc=w=>than(w)>60&&!(S.f.mat||[]).includes(w);
const an=(k,n=1)=>S.f['x_'+k]=Math.max(0,(S.f['x_'+k]||0)+n),anco=k=>S.f['x_'+k]||0;
const thang=k=>{(S.f.boss=S.f.boss||[]).includes(k)||S.f.boss.push(k);(S.f.mat=S.f.mat||[]).includes(k)||S.f.mat.push(k);save()};
const KY={harris:{ten:'Khúc ca lan toả',moc:'Đánh nhanh hơn, hồi một chút máu.'},takeru:{ten:'Siêu học thức',moc:'Nói nhiều tới mức ai cũng đứng hình.'},molly:{ten:'Ẩn thân',moc:'Không ai thấy Astra. Đòn kế tiếp đau gấp đôi.'},jarvis:{ten:'Triệu hồi',moc:'Vẽ thêm mấy Jarvis nữa ra đánh cùng.'}};

/* ---- vũ khí ---- */
const VK={
 dan:{ten:'Cây đàn',xa:1,sat:1.15,cho:.24,v:200,tam:130,pic:'guitar'},
 khoa:{ten:'Móc khoá',sat:5,cho:.7,tam:31,pic:'key'},
 sach:{ten:'Quyển sách',sat:1.7,cho:.25,tam:25,pic:'book'},
 tranh:{ten:'Bức tranh',xa:1,sat:4.4,cho:.84,v:125,tam:140,pic:'art'},
 cap:{ten:'Cặp sách',sat:2.5,cho:.4,tam:27,pic:'cap'},
 tay:{ten:'Tay không',sat:1.3,cho:.3,tam:20,pic:'tay'}};
const VKCUA={harris:'dan',takeru:'khoa',molly:'sach',jarvis:'tranh'};
const vuKhi=that=>{const L=(S.f.told||[]).slice(0,2).map(w=>VKCUA[w]).map(k=>that&&k=='dan'?'cap':k);return L.length?L:['tay']};

/* ---- HUD trận đánh ---- */
const HT={on:0,
 mo(tr){const e=$('tran');e.hidden=false;e.innerHTML='<div id="tim"></div><div id="bossbar" hidden><span></span><i><b></b></i></div><div id="phim"></div>';this.ve(tr);const p=$('phim');const nut=(id,lab,key,f,ic)=>{const b=document.createElement('button');b.id=id;b.setAttribute('aria-label',lab);if(ic)b.append(ic);const s=document.createElement('small');s.textContent=key;b.append(s);b.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();f()};p.append(b);return b};
  const ic=w=>{const c=mk(88,88),g=c.getContext('2d');g.scale(.44,.44);portrait(g,w,'ok',0);return c};
  tr.ban.forEach((b,i)=>{b.nut=nut('ban'+i,NAME[b.w],String(i+1),()=>tr.goi(i),ic(b.w));const q=document.createElement('u');b.nut.append(q)});
  if(tr.vk.length>1){const c=mk(72,72);this.vk=c;nut('doi','Đổi vũ khí','Q',()=>tr.doi(),c)}else this.vk=null;
  const d=mk(72,72),g=d.getContext('2d');g.strokeStyle='#fff';g.lineWidth=5;g.lineCap='round';for(let i=0;i<3;i++){g.globalAlpha=1-i*.28;g.beginPath();g.moveTo(44-i*13,18);g.lineTo(58-i*13,36);g.lineTo(44-i*13,54);g.stroke()}nut('luot','Lướt','K',()=>tr.luot(),d);this.cu='';this.ve(tr)},
 ve(tr){const t=$('tim');if(!t)return;const k=tr.P.hp+'|'+tr.v+'|'+tr.khoa;if(k!=this.cu){this.cu=k;t.innerHTML='';for(let i=0;i<tr.P.max/2;i++){const h=tr.P.hp-i*2,s=document.createElement('i');s.className=h>=2?'day':h==1?'nua':'het';t.append(s)}
   if(this.vk){const g=this.vk.getContext('2d');g.clearRect(0,0,72,72);g.save();g.scale(3.2,3.2);hinhVK(g,VK[tr.vkhi()].pic,11,12);g.restore();if(tr.khoa>0){g.strokeStyle='#e8334a';g.lineWidth=8;g.beginPath();g.moveTo(12,12);g.lineTo(60,60);g.moveTo(60,12);g.lineTo(12,60);g.stroke()}}}
  for(const b of tr.ban)if(b.nut){const f=Math.max(0,b.cd/b.max);b.nut.lastChild.style.height=f*100+'%';b.nut.classList.toggle('san',f<=0)}
  const B=tr.boss,bb=$('bossbar');if(B&&B.hien&&!B.chet){bb.hidden=false;bb.firstChild.textContent=B.ten;bb.querySelector('b').style.width=Math.max(0,B.hp/B.max*100)+'%'}else bb.hidden=true},
 tat(){$('tran').hidden=true;$('tran').innerHTML='';this.vk=null}};
function hinhVK(g,k,x,y){if(k=='cap'){R(g,INK,x-7,y-7,14,14);R(g,'#4a4355',x-6,y-6,12,12);R(g,'#5f5870',x-6,y-1,12,6);R(g,INK,x-3,y-9,6,2);R(g,PINK,x+2,y+1,2,2)}else if(k=='tay'){R(g,INK,x-5,y-5,10,10);R(g,ASK,x-4,y-4,8,8);for(let i=0;i<3;i++)R(g,INK,x-2+i*2,y-4,.6,4)}else if(k=='guitar'){g.save();g.translate(x,y);g.scale(.72,.72);pic(g,'guitar',-7,0,0);g.restore()}else pic(g,k,x-8,y-8,0)}

/* chữ nổi trong trận */
function noi(x,y,t,ms=1500,cls=''){const r=$('view').getBoundingClientRect(),b=document.createElement('b');b.className='noi '+cls;b.textContent=t;b.style.left=Math.max(14,Math.min(86,(x-cam.x)*K/cv.width*100))+'%';b.style.top=Math.max(cls=='boss'?13400/r.height:12,Math.min(88,(y-cam.y)*K/cv.height*100))+'%';$('stage').append(b);setTimeout(()=>b.remove(),ms);return b}

let TR=null;
const nhanhTay=()=>matchMedia('(pointer:coarse)').matches;
function tran(o){
 const k=token,M=o.ban.map(r=>r.split('')),H=M.length,W=Math.max(...M.map(r=>r.length));for(const r of M)while(r.length<W)r.push(' ');
 const tr=TR={o,M,H,W,t:0,E:[],B:[],Z:[],Q:[],I:[],L:[],kh:[],zone:0,cong:[],boss:null,ban:[],vk:o.vk||vuKhi(o.that),v:0,khoa:0,V:[],diem:{},dd:{},rung:0,dung:0,sm:1,de:0,ngat:0,f:{},muc:o.muc||0,P:{x:0,y:0,r:5,hp:10,max:10,dir:'up',goc:-Math.PI/2,i:0,cho:0,lu:0,luc:0,da:0,mo:0,an:0,x2:0,nhanh:0,dx:0,dy:0}};
 const P=tr.P;room={name:'tran',w:W,h:H,wall:0,tran:1};bgc=null;hero.hide=1;cam.set=0;
 for(let y=H-1;y>=0;y--)if(M[y].includes('G')){const a=M[y].indexOf('G'),b=M[y].lastIndexOf('G');tr.cong.push({y,mo:0,x:(a+b+1)/2*T})}
 const vung=y=>tr.cong.filter(c=>y<c.y).length;tr.vung=vung;
 const taoQ=(ky,x,y,z)=>{const d=QUAI[o.chu[ky]];const e={...d,k:o.chu[ky],d,x,y,x0:x,y0:y,max:d.hp,z,st:'ngu',ts:0,vx:0,vy:0,vang:0,choang:0,pha:hash(x*3+y)*6.3,dir:1};tr.E.push(e);return e};tr.taoQ=(n,x,y)=>{const d=QUAI[n],e={...d,k:n,d,x,y,x0:x,y0:y,max:d.hp,z:tr.zone,st:'di',ts:0,vx:0,vy:0,vang:0,choang:0,pha:Math.random()*6,dir:1,phu:1};tr.E.push(e);return e};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=M[y][x],cx=x*T+8,cy=y*T+8;
  if(c=='S'){P.x=cx;P.y=cy;tr.start={x:cx,y:cy};M[y][x]='.'}else if(c=='B'){tr.bc={x:cx,y:cy};M[y][x]='.'}
  else if(c=='+'||c=='n'||/[1-9]/.test(c)||c=='P'){tr.I.push({k:c,x:cx,y:cy,z:vung(y)});M[y][x]='.'}
  else if(c=='V'){tr.V.push({x:cx,y:cy,z:vung(y),dau:0});M[y][x]='.'}else if('@KJA'.includes(c)){(tr.diem[c]=tr.diem[c]||[]).push({x:cx,y:cy,z:vung(y)});M[y][x]='.'}
  else if(o.chu&&o.chu[c]){taoQ(c,cx,cy,vung(y));M[y][x]='.'}}
 tr.V.sort((a,b)=>a.z-b.z);tr.dem=k=>tr.dd[k]=(tr.dd[k]||0)+1;
 /* tường nằm sâu bên trong thì bỏ, chừa lại khoảng tối quanh hành tinh */
 if(!o.that){const san=(x,y)=>M[y]&&M[y][x]&&!'# '.includes(M[y][x]),bo=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(M[y][x]=='#'){let n=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(san(x+a,y+b))n=1;if(!n)bo.push([x,y])}for(const[x,y]of bo)M[y][x]=' '}
 /* khung phòng boss */
 {const q=tr.phong={x0:1,x1:W-2,y0:1,y1:H-2};if(tr.bc){const s=[tr.bc.x/T|0,tr.bc.y/T|0],L=[s],seen=new Set([s+'']);q.x0=q.x1=s[0];q.y0=q.y1=s[1];while(L.length){const[x,y]=L.pop();q.x0=Math.min(q.x0,x);q.x1=Math.max(q.x1,x);q.y0=Math.min(q.y0,y);q.y1=Math.max(q.y1,y);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=[x+a,y+b],c=(M[k[1]]||[])[k[0]];if(c&&!'# G'.includes(c)&&!seen.has(k+'')){seen.add(k+'');L.push(k)}}}}}
 const co=(x,y)=>{const a=Math.floor(x/T),b=Math.floor(y/T);return b<0||a<0||b>=H||a>=W?' ':M[b][a]};tr.co=co;
 const chan=(x,y,bay)=>{const c=co(x,y);return c=='#'||c==' '||(!bay&&c=='~')||(c=='G')};tr.chan=chan;
 const dich=(e,dx,dy,bay)=>{const r=e.r>9?8:e.r*.8;let va=0;const t=(x,y)=>chan(x-r,y-r*.5,bay)||chan(x+r,y-r*.5,bay)||chan(x-r,y+r*.5,bay)||chan(x+r,y+r*.5,bay);if(!t(e.x+dx,e.y))e.x+=dx;else va=1;if(!t(e.x,e.y+dy))e.y+=dy;else va|=2;return va};tr.dich=dich;
 /* bạn bè được gọi ra */
 if(!o.motminh)for(const w of BAN4)if(goi_duoc(w))tr.ban.push({w,cd:3,max:{takeru:15,molly:12,jarvis:17,harris:16}[w]});
 tr.vkhi=()=>tr.khoa>0?'tay':tr.vk[tr.v];
 tr.doi=()=>{if(tr.khoa>0){blip(40,.1,.08);return}tr.v=(tr.v+1)%tr.vk.length;tr.dem('doi');blip(70,.06,.06);HT.ve(tr)};
 tr.luot=()=>{if(P.lu>0||P.luc>0||tr.ngung())return;P.lu=.2;P.luc=.75;tr.dem('luot');P.i=Math.max(P.i,.3);blip(64,.09,.05,'triangle')};
 tr.ngung=()=>tr.dung>0||!$('dlg').hidden||!$('than').hidden||!!iv||tr.het||P.chet;
 tr.goi=i=>{const b=tr.ban[i];if(!b||b.cd>0||tr.ngung())return;b.cd=b.max;tr.dem('goi');blip(76,.1,.07);blip(83,.14,.06);const w=b.w,near={w,x:P.x+(i%2?18:-18),y:P.y+2,t:0,T:w=='jarvis'?.9:w=='harris'?6:3.4};if(chan(near.x,near.y))near.x=P.x;tr.L.push(near);
  if(w=='takeru'){const L=['Trái Đất cách Mặt Trời 149,6 triệu cây số!','Một thìa sao neutron nặng cỡ một tỷ tấn!','Ánh sáng đi hết tám phút mười chín giây!','Trên sao Kim một ngày dài hơn một năm!'];L.slice(0,3).forEach((s,j)=>setTimeout(()=>TR==tr&&noi(near.x,near.y-24-j*13,L[(j+(tr.t|0))%4],1700,'nho'),j*330));for(const e of tr.E)if(!e.chet&&Math.hypot(e.x-P.x,e.y-P.y)<190)e.choang=e.boss?2.4:3.6;if(tr.boss&&!tr.boss.chet)tr.boss.choang=2.4}
  if(w=='molly'){P.an=4.5;P.x2=1;noi(near.x,near.y-24,'Suỵt. Đi sát sau lưng tớ.',1500,'nho')}
  if(w=='harris'){P.nhanh=6;P.hp=Math.min(P.max,P.hp+2);noi(near.x,near.y-24,'Nghe nè! Bài này viết cho lúc này luôn!',1500,'nho');[57,64,69,72,76,72].forEach((n,j)=>setTimeout(()=>TR==tr&&blip(n,.2,.08,'sawtooth'),j*110))}
  if(w=='jarvis'){noi(near.x,near.y-24,'…Đứng yên. Tớ vẽ thêm.',1400,'nho');for(let j=0;j<3;j++)tr.L.push({w:'jarvis',ve:1,x:near.x,y:near.y,t:-.7-j*.15,T:8,cho:0,g:j*2.1})}
  HT.ve(tr)};
 /* đánh */
 const gan=(tam)=>{let b=null,d=tam;for(const e of tr.muctieu()){const q=Math.hypot(e.x-P.x,e.y-(e.cao||6)-P.y)-e.r;if(q<d){d=q;b=e}}return b};tr.muctieu=()=>{const L=tr.E.filter(e=>!e.chet&&!e.trong&&e.z<=tr.zone);if(tr.boss&&tr.boss.hien&&!tr.boss.chet&&!tr.boss.trong)L.push(tr.boss);return L.concat((tr.vat||[]).filter(v=>!v.chet))};
 tr.trung=(e,d,gx,gy)=>{if(e.chet||tr.het)return;if(e.giap&&e.giap(e)){tr.dem('giap');blip(50,.05,.06);return}let m=d*tr.sm;if(P.x2){m*=2;P.x2=0;P.an=0;noi(e.x,e.y-e.r-14,'×2',800,'to')}if(o.danh)m*=o.danh(tr,e,d)??1;if(e.yeu)m*=e.yeu;e.hp-=m;e.vang=.12;tr.dem('trung');tr.ngat=Math.max(tr.ngat,d>3?.05:.015);if(!e.boss&&!e.nang){const q=Math.hypot(gx,gy)||1;dich(e,gx/q*Math.min(9,2+d*1.4),gy/q*Math.min(9,2+d*1.4),e.bay)}blip(44+Math.random()*4,.07,.1,'square');for(let i=0;i<4;i++)tr.Q.push({x:e.x,y:e.y-(e.cao||6),vx:(Math.random()-.5)*90,vy:(Math.random()-.7)*80,t:.35,c:e.mau||'#fff'});
  if(e.hp<=0)e.boss?tr.hetBoss(e):tr.chetQ(e)};
 tr.chetQ=e=>{if(e.chet)return;e.chet=1;e.ts=0;blip(38,.14,.1,'triangle');blip(66,.1,.05);for(let i=0;i<9;i++)tr.Q.push({x:e.x,y:e.y-6,vx:(Math.random()-.5)*130,vy:(Math.random()-.6)*110,t:.5,c:e.mau||'#fff'});if(e.khichet)e.khichet(tr,e);if(!e.phu&&Math.random()<.16)tr.I.push({k:'+',x:e.x,y:e.y,z:0});o.saugiet&&o.saugiet(tr,e)};
 tr.danh=()=>{if(P.cho>0||tr.ngung()||P.dongbang>0)return;if(co(P.x,P.y)=='u'&&!o.gamdanh)return;const v=VK[tr.vkhi()],nh=P.nhanh>0?.58:1;P.cho=v.cho*nh;const e=gan(v.xa?v.tam:56);let a=P.goc;if(e){a=Math.atan2(e.y-(e.cao||6)-(P.y-7),e.x-P.x);P.dir=Math.abs(Math.cos(a))>Math.abs(Math.sin(a))?(Math.cos(a)>0?'right':'left'):(Math.sin(a)>0?'down':'up')}
  if(!e&&o.vephia&&o.vephia(tr))return;P.da=.16;P.gda=a;o.ramdon&&o.ramdon(tr);
  if(v.xa){tr.B.push({me:1,x:P.x+Math.cos(a)*8,y:P.y-8+Math.sin(a)*8,vx:Math.cos(a)*v.v,vy:Math.sin(a)*v.v,r:tr.vkhi()=='tranh'?8:5,sat:v.sat,t:v.tam/v.v,k:tr.vkhi()});blip(tr.vkhi()=='tranh'?40:[57,60,64,69][tr.t*9%4|0],.14,.07,tr.vkhi()=='tranh'?'triangle':'sawtooth')}
  else{blip(v.sat>4?36:52,.06,.07,'triangle');for(const q of tr.muctieu()){const dx=q.x-P.x,dy=q.y-(q.cao||6)-(P.y-7),d=Math.hypot(dx,dy);if(d-q.r>v.tam)continue;let g=Math.abs(Math.atan2(dy,dx)-a);if(g>Math.PI)g=2*Math.PI-g;if(g<1.15||d<q.r+7)tr.trung(q,v.sat,dx,dy)}if(!o.giudan)for(const b of tr.B)if(!b.me&&!b.lon&&Math.hypot(b.x-P.x-Math.cos(a)*12,b.y-P.y+7-Math.sin(a)*12)<v.tam*.6){b.t=0;tr.Q.push({x:b.x,y:b.y,vx:0,vy:-20,t:.2,c:'#fff'})}}};
 tr.dau=(n=1)=>{if(P.i>0||P.chet||tr.het||P.an>3.8||tr.dung>0)return false;if(co(P.x,P.y)=='u'&&!tr.lat)return false;P.hp-=Math.min(n,Math.max(1,P.hp-(tr.de>1?0:0)));P.i=1+.35*tr.de;tr.rung=.25;tr.ngat=.07;blip(33,.25,.16,'sawtooth');HT.ve(tr);if(P.hp<=0)tr.guc();return true};
 tr.guc=()=>{P.chet=1;tr.lan=(tr.lan||0)+1;tr.de=Math.min(3,tr.de+1);song=null;blip(28,.9,.14,'triangle');$('fade').classList.add('on');setTimeout(()=>{if(TR!=tr)return;tr.lai();$('fade').classList.remove('on')},1500)};
 tr.lai=()=>{P.chet=0;P.hp=P.max;P.i=1.6;P.an=P.x2=P.nhanh=P.dongbang=0;tr.khoa=0;tr.B=[];tr.Z=[];tr.L=[];tr.lat=0;tr.sm=Math.min(2,1+.18*tr.de);const q=tr.moc||tr.start;P.x=q.x;P.y=q.y;for(const e of tr.E){if(e.phu){e.chet=2;continue}if(!e.chet){e.x=e.x0;e.y=e.y0;e.hp=e.max;e.st='ngu'}}tr.E=tr.E.filter(e=>e.chet!=2);if(tr.boss&&!tr.boss.chet){const b=tr.boss;b.hp=Math.min(b.max,b.hp+b.max*.15);b.x=b.x0;b.y=b.y0;b.co=b.don(b,tr);b.cho=1.6;b.mv=null;b.choang=0;b.trong=0;b.lai&&b.lai(b,tr);if(tr.V.length&&b.hien){b.hien=0;const c=tr.cong.at(-1);c.mo=0;tr.mocong(c);tr.zone=vung(Math.floor(P.y/T));o.vaovung&&o.vaovung(tr,tr.zone)}}o.khilai&&o.khilai(tr);play(tr.boss&&tr.boss.hien&&!tr.boss.chet?(o.nhacboss||'boss'):(o.nhac||'run'));if(tr.lan>=2){const s=$('skip');s.textContent=tr.boss&&!tr.boss.chet?'Bỏ qua trận này':'Bỏ qua khu này';s.hidden=false;s.onclick=ev=>{ev.stopPropagation();s.hidden=true;tr.boqua()}}HT.ve(tr)};
 /* bỏ qua: đang ở trước boss thì bỏ boss, còn lại chỉ dọn khu đang đứng để không mất mảnh ký ức nào */
 tr.boqua=()=>{const b=tr.boss;if(b&&!b.chet){if(!b.hien){const c=tr.cong.at(-1);P.x=c.x;P.y=c.y*T-20;tr.zone=tr.cong.length;tr.dongcong(c);b.hien=1}b.hp=1e-6;return tr.hetBoss(b)}if(!o.boss&&!tr.cong.length)return tr.xong();for(const e of tr.E)if(!e.chet&&e.z<=tr.zone)e.chet=1;tr.B=[];tr.Z=[]};
 /* vạch bút: như vạch trên tờ lịch ở nhà */
 tr.vach=v=>{v.dau=1;v.t=tr.t;tr.moc={x:v.x,y:v.y};P.hp=P.max;tr.dem('vach');for(let i=0;i<4;i++)setTimeout(()=>blip(90+i*1.5,.07,.05,'sawtooth'),i*45);setTimeout(()=>blip(79,.35,.06,'sine'),230);for(let i=0;i<8;i++)tr.Q.push({x:v.x,y:v.y-4,vx:(Math.random()-.5)*70,vy:-50*Math.random()-10,t:.5,c:i%2?'#fff':'#aab3c6'});noi(v.x,v.y-26,['Một','Hai','Ba','Bốn','Năm','Sáu'][v.z]+' vạch.',1500,'nho');S.f.moc={sc:S.scene,k:v.z,muc:tr.muc};save();HT.ve(tr)};
 tr.venlai=(a,b)=>{const q=tr.nenlai;tr.nenlai=q?[Math.min(a,q[0]),Math.max(b,q[1])]:[a,b]};
 tr.mocong=c=>{if(c.mo)return;c.mo=1;for(let x=0;x<W;x++)if(M[c.y][x]=='G')M[c.y][x]='.';tr.venlai(c.y-1,c.y+1);tr.dem('cong');blip(60,.2,.08);blip(67,.3,.08);o.mocong&&o.mocong(tr,tr.cong.indexOf(c))};
 tr.dongcong=c=>{for(let x=0;x<W;x++)if(o.ban[c.y][x]=='G')M[c.y][x]='G';c.mo=2;blip(30,.3,.14,'triangle')};
 tr.batdauBoss=async()=>{const d=BOSS[o.boss],b=tr.boss={boss:1,r:d.r||22,cao:d.cao||26,x:tr.bc.x,y:tr.bc.y,x0:tr.bc.x,y0:tr.bc.y,hp:d.hp,max:d.hp,ten:d.ten,d,pha:0,vang:0,choang:0,mau:d.mau,t:0,cho:1,...(d.them||{})};b.don=d.don;b.co=d.don(b,tr);tr.dung=1;if(!tr.V.length)tr.moc={x:P.x,y:P.y};P.hp=P.max;tr.B=[];HT.ve(tr);goal('');song=null;const kk=token;if(d.mo)await d.mo(b,tr);if(kk!=token)return;b.hien=1;tr.dung=0;if(!$('skip').hidden)$('skip').textContent='Bỏ qua trận này';play(o.nhacboss||'boss');HT.ve(tr)};
 tr.vaolai=()=>{const b=tr.boss;b.hien=1;b.cho=1.2;play(o.nhacboss||'boss');HT.ve(tr)};
 tr.hetBoss=async b=>{if(b.chet||b.sap)return;const d=b.d;if(d.truochet&&!b.daq){b.daq=1;b.sap=1;b.hp=1;tr.dung=1;tr.B=[];tr.Z=[];tr.L=[];const kk=token;await d.truochet(b,tr);if(kk!=token)return;b.sap=0;tr.dung=0}b.chet=1;b.ts=0;tr.het=1;tr.B=[];tr.Z=[];for(const e of tr.E)if(!e.chet)e.chet=1;song=null;$('skip').hidden=true;HT.ve(tr);tr.rung=.6;for(let i=0;i<40;i++)tr.Q.push({x:b.x,y:b.y-b.cao,vx:(Math.random()-.5)*200,vy:(Math.random()-.6)*170,t:.9+Math.random()*.5,c:b.mau||'#fff'});for(let i=0;i<5;i++)blip(50-i*4,.3,.12,'triangle');const kk=token;await sleep(1500);if(kk!=token)return;if(d.sau){await d.sau(b,tr)}if(kk!=token)return;tr.xong()};
 let xong;const P_=new Promise(r=>xong=r);tr.xong=()=>{if(tr.ra)return;tr.ra=1;tr.het=1;if(S.f.moc){delete S.f.moc}HT.tat();goal('');$('skip').hidden=true;if(k==token)xong(tr)};
 /* kẻ địch cơ bản */
 const nghi=(e,dt)=>{const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1,an_=P.an>0||co(P.x,P.y)=='u';e.ts+=dt;if(e.st=='ngu'){if(e.z<=tr.zone&&d<118&&!an_&&!tr.V.some(v=>v.z==e.z&&!v.dau)||e.hp<e.max){e.st='di';e.ts=0;e.kheu&&noi(e.x,e.y-26,e.kheu,1000,'nho')}return}
  if(e.ai)e.ai(e,tr,dt,dx,dy,an_?999:d);if(!e.trong&&d<e.r+P.r+1&&!an_&&!e.hien_lanh)tr.dau(e.dau||1)};
 /* cuộn */
 tr.vec=()=>{let x=0,y=0;for(const d of held){x+=D[d][0];y+=D[d][1]}const q=Math.hypot(x,y);return q?[x/q,y/q]:[0,0]};
 tr.step=dt=>{tick0=dt;if(k!=token)return;if(tr.ngat>0){tr.ngat-=dt;return}const dungg=tr.ngung(),ph=$('phim');if(ph)ph.classList.toggle('an',dungg);tr.rung=Math.max(0,tr.rung-dt);for(const q of tr.Q){q.t-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=180*dt}tr.Q=tr.Q.filter(q=>q.t>0);if(tr.boss&&tr.boss.chet)tr.boss.ts+=dt;
  if(!dungg||tr.chay){tr.t+=dt;const[ix,iy]=tr.chay?tr.chay:tr.vec();P.dx=ix;P.dy=iy;for(const q of['i','cho','luc','da','an','nhanh','dongbang'])if(P[q]>0)P[q]-=dt;if(P.an<=0)P.x2=P.x2&&0;if(tr.khoa>0){tr.khoa-=dt;if(tr.khoa<=0){blip(72,.2,.08);HT.ve(tr)}}
   if(ix||iy){P.goc=Math.atan2(iy,ix);if(P.da<=0)P.dir=Math.abs(ix)>Math.abs(iy)?(ix>0?'right':'left'):(iy>0?'down':'up')}
   let sp=78*(o.toc||1)*(co(P.x,P.y)=='u'?.6:1);if(P.dongbang>0)sp=0;if(P.lu>0){P.lu-=dt;sp=230;const a=P.goc;dich(P,Math.cos(a)*sp*dt,Math.sin(a)*sp*dt);if(Math.random()<.5)tr.Q.push({x:P.x,y:P.y,vx:0,vy:-10,t:.25,c:'#ffffff'})}else if(ix||iy){dich(P,ix*sp*dt,iy*sp*dt);P.buoc=(P.buoc||0)+dt*6;tr.dd.di=(tr.dd.di||0)+dt}
   if(held.danh&&P.cho<=0&&!dungg)tr.danh()}
  if(!dungg){
   for(const e of tr.E){if(e.vang>0)e.vang-=dt;if(e.chet){e.ts+=dt;continue}if(e.choang>0){e.choang-=dt;continue}if(tr.lang>0)continue;nghi(e,dt)}tr.E=tr.E.filter(e=>!e.chet||(e.tinh&&!e.phu)||e.ts<.5);
   const b=tr.boss;if(b&&b.hien&&!b.chet){b.t+=dt;if(b.vang>0)b.vang-=dt;if(b.choang>0)b.choang-=dt;else{if(b.mv){b.mv.t+=dt;const u=Math.min(1,b.mv.t/b.mv.T),e=b.mv.ease?u*u*(3-2*u):u;b.x=b.mv.x0+(b.mv.x1-b.mv.x0)*e;b.y=b.mv.y0+(b.mv.y1-b.mv.y0)*e;if(u>=1)b.mv=null}b.cho-=dt;let dem=0;while(b.cho<=0&&dem++<20){const r=b.co.next();if(r.done){b.co=b.don(b,tr);b.cho+=.4}else b.cho+=r.value||0}}if(!b.trong&&!b.lanh&&P.an<=0&&Math.hypot(P.x-b.x,(P.y-b.y+6)*1.3)<b.r+P.r)tr.dau(1);b.d.moi&&b.d.moi(b,tr,dt)}
   for(const q of tr.B){q.t-=dt;if(q.lai){const a=Math.atan2(P.y-7-q.y,P.x-q.x),v=Math.hypot(q.vx,q.vy);q.vx+=(Math.cos(a)*v-q.vx)*q.lai*dt;q.vy+=(Math.sin(a)*v-q.vy)*q.lai*dt}q.vx+=(q.ax||0)*dt;q.vy+=(q.ay||0)*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.g=(q.g||0)+dt*7;if(!q.xuyen&&chan(q.x,q.y,1)){if(q.nay>0){q.nay--;q.x-=q.vx*dt;q.y-=q.vy*dt;if(chan(q.x+q.vx*dt*2,q.y,1))q.vx*=-1;else q.vy*=-1}else q.t=0}
    if(q.me){for(const e of tr.muctieu())if(!(q.da||[]).includes(e)&&Math.hypot(e.x-q.x,e.y-(e.cao||6)-q.y)<e.r+q.r){tr.trung(e,q.sat,q.vx,q.vy);q.t=0;break}}else if(P.an<=0&&Math.hypot(P.x-q.x,P.y-7-q.y)<q.r+P.r-1){if(tr.dau(q.sat||1))q.t=0}}tr.B=tr.B.filter(q=>q.t>0);
   for(const z of tr.Z){z.t+=dt;if(z.t>=z.T&&!z.no){z.no=1;z.tn=0;z.khi&&z.khi(z);if(z.tieng!==0)blip(z.tieng||40,.12,.12,'triangle')}if(z.no){z.tn+=dt;if(z.tn<(z.keo||.14)&&P.an<=0&&!z.lanh){const dx=Math.abs(P.x-z.x),dy=Math.abs(P.y-4-z.y);if(z.w?dx<z.w/2+3&&dy<z.h/2+3:Math.hypot(dx,dy*1.25)<z.r+2)tr.dau(z.sat||1)}}}tr.Z=tr.Z.filter(z=>!z.no||z.tn<(z.keo||.14)+.18);
   for(const q of tr.L){q.t+=dt;if(q.ve&&q.t>0){q.g+=dt*1.6;q.x+=(P.x+Math.cos(q.g)*26-q.x)*dt*5;q.y+=(P.y+Math.sin(q.g)*18-q.y)*dt*5;q.cho-=dt;if(q.cho<=0){let be=null,d=130;for(const e of tr.muctieu()){const w=Math.hypot(e.x-q.x,e.y-q.y);if(w<d){d=w;be=e}}if(be){q.cho=.75;const a=Math.atan2(be.y-(be.cao||6)-q.y+8,be.x-q.x);tr.B.push({me:1,x:q.x,y:q.y-8,vx:Math.cos(a)*170,vy:Math.sin(a)*170,r:5,sat:1.3,t:.9,k:'chi'})}}}}tr.L=tr.L.filter(q=>q.t<q.T);
   for(const b of tr.ban)if(b.cd>0)b.cd-=dt;
   for(const i of tr.I){if(i.lay||i.z>tr.zone+0&&i.k!='+')continue;if(Math.hypot(P.x-i.x,P.y-i.y)<12){if(i.k=='+'){if(P.hp>=P.max)continue;i.lay=1;P.hp=Math.min(P.max,P.hp+3);tr.dem('mau');blip(72,.1,.08);blip(79,.16,.08)}else if(i.k=='n'){if(tr.muc>=(o.muc||6))continue;i.lay=1;i.hoi=7;tr.muc=Math.min(o.muc||6,tr.muc+3);blip(66,.1,.08)}else{i.lay=1;tr.dem('manh');blip(81,.3,.07,'sine');const f=o.manh&&o.manh[i.k];if(f){held.length=0;tr.dung++;Promise.resolve(f(tr,i)).then(()=>{if(k==token){tr.dung--;tr.daLay=(tr.daLay||0)+1}})}}}}for(const i of tr.I)if(i.lay&&i.hoi){i.hoi-=dt;if(i.hoi<=0)i.lay=0}
   for(const v of tr.V)if(!v.dau&&v.z<=tr.zone&&Math.abs(P.x-v.x)<26&&Math.abs(P.y-v.y)<12)tr.vach(v);
   /* vùng và cổng */
   const z=vung(Math.floor(P.y/T));if(z>tr.zone){tr.zone=z;const c=tr.cong[z-1];if(c&&z==tr.cong.length&&o.boss&&!(tr.boss&&tr.boss.chet)){const yy=c.y*T-10;P.y=Math.min(P.y,yy);tr.dongcong(c);tr.boss?tr.vaolai():tr.batdauBoss()}else{if(!tr.V.length)tr.moc={x:P.x,y:P.y};P.hp=Math.min(P.max,P.hp+2);HT.ve(tr)}o.vaovung&&o.vaovung(tr,z)}
   const c=tr.cong[tr.zone];if(c&&!c.mo&&!tr.E.some(e=>!e.chet&&e.z==tr.zone&&!e.phu)&&!tr.I.some(i=>i.k=='P'&&!i.lay&&i.z==tr.zone)&&!tr.V.some(v=>v.z==tr.zone&&!v.dau))tr.mocong(c);
   if(!tr.cong.length&&o.boss&&!tr.boss)tr.batdauBoss();if(!o.boss&&o.dich&&o.dich(tr))tr.xong();
   o.luat&&o.luat(tr,dt);if((tr.hud=(tr.hud||0)+dt)>.1){tr.hud=0;HT.ve(tr)}}
  const a=54*vh/cv.clientHeight,A=vh-a*.4-(innerWidth<700?30:0),bo=tr.cong.length&&tr.boss&&(tr.boss.hien||tr.boss.chet||tr.dung&&tr.zone==tr.cong.length),rl=bo?(tr.phong.x0-1)*T:0,rw=bo?(tr.phong.x1-tr.phong.x0+3)*T:W*T,rh=H*T,tx=rw<=vw?rl+(rw-vw)/2:Math.max(rl,Math.min(rl+rw-vw,P.x-vw/2));let ty;if(tr.boss&&tr.boss.hien&&!tr.boss.chet){const u=vh/cv.clientHeight,len=tr.boss.y-(tr.boss.d.co||60)*.95-(innerWidth<700?78:46)*u,day=P.y+12+(innerWidth<700?66:54)*u;ty=day-len<=vh?(len+day-vh)/2:day-vh}else ty=rh<=A?(rh-vh)/2:Math.max(-a*.8,Math.min(rh-vh+(innerWidth<700?44:26),P.y-vh/2));if(!cam.set){cam.x=tx;cam.y=ty;cam.set=1}else{const q=Math.min(1,dt*6);cam.x+=(tx-cam.x)*q;cam.y+=(ty-cam.y)*q}if(!Number.isFinite(cam.x+cam.y)){cam.x=cam.y=cam.set=0}};
 tr.draw=(g,t)=>veTran(g,t,tr);tr.jump=()=>tr.danh();tr.pad=1;
 /* chơi tiếp: dậy lại ở vạch bút gần nhất */
 {const m=S.f.moc,v=m&&m.sc==S.scene&&!o.that&&tr.V[m.k];if(v){tr.tiep=1;tr.zone=v.z;tr.muc=m.muc||0;for(const q of tr.V)if(q.z<=v.z){q.dau=1;q.t=-9}for(const c of tr.cong.slice(0,v.z)){c.mo=1;for(let x=0;x<W;x++)if(M[c.y][x]=='G')M[c.y][x]='.'}tr.E=tr.E.filter(e=>e.z>=v.z);tr.I=tr.I.filter(i=>i.z>=v.z);tr.moc={x:v.x,y:v.y};P.x=v.x;P.y=v.y}}
 if(!tr.nen)tr.nen=nenTran(tr);mini=tr;size();HT.mo(tr);held.length=0;held.danh=0;if(nhanhTay()||innerWidth<700)$('act').textContent='Đánh';else $('act').textContent='Đánh';play(o.nhac||'run');if(tr.tiep)o.vaovung&&o.vaovung(tr,tr.zone);
 return P_;
}
let tick0=0;
/* ---- nền: vẽ một lần ---- */
/* ---- b = [hàng đầu, hàng cuối]: chỉ vẽ lại mấy hàng đó ---- */
function nenTran(tr,b){const c=b?tr.nencv:mk(tr.W*T*2,tr.H*T*2),g=c.getContext('2d'),N=NEN[tr.o.nen];g.save();g.setTransform(2,0,0,2,0,0);tr.nencv=c;const j0=b?Math.max(0,b[0]-1):0,j1=b?Math.min(tr.H,b[1]+2):tr.H;if(b){g.beginPath();g.rect(0,b[0]*T,tr.W*T,(b[1]-b[0]+1)*T);g.clip();g.clearRect(0,b[0]*T,tr.W*T,(b[1]-b[0]+1)*T)}const at_=(i,j)=>j<0||i<0||j>=tr.H||i>=tr.W?' ':tr.M[j][i];
 for(let j=j0;j<j1;j++)for(let i=0;i<tr.W;i++){const ch=at_(i,j);if(ch==' ')continue;if(ch=='~')N.vuc(g,i*T,j*T,i,j,at_);else if(ch=='=')N.cau(g,i*T,j*T,i,j,at_);else N.san(g,i*T,j*T,i,j,at_)}
 for(let j=j0;j<j1;j++)for(let i=0;i<tr.W;i++){const ch=at_(i,j);if(ch=='#'){N.tuong(g,i*T,j*T,i,j,at_);if(at_(i,j+1)!='#'&&at_(i,j+1)!=' ')R(g,'rgba(23,19,40,.24)',i*T,j*T+16,16,4)}if(ch=='u')(N.gam||N.san)(g,i*T,j*T,i,j,at_)}
 N.them&&N.them(g,tr);{g.save();g.globalAlpha=.5;tho(g,tr.W*T,tr.H*T,.34,.5);g.restore()}g.restore();return c}
function veTran(g,t,tr){const{P,o}=tr,N=NEN[o.nen],rx=tr.rung>0&&!calm?(Math.random()-.5)*6*tr.rung*4:0,ry=tr.rung>0&&!calm?(Math.random()-.5)*6*tr.rung*4:0,cx=rh_(cam.x+rx),cy=rh_(cam.y+ry);tr.cx=cx;tr.cy=cy;
 if(tr.nenlai){const b=tr.nenlai;tr.nenlai=0;nenTran(tr,b);o.nenlai&&o.nenlai(tr,b)}R(g,N.ngoai||'#000',0,0,LW,LH);N.sau&&N.sau(g,t,tr);g.save();g.translate(-cx,-cy);
 if(o.venen)o.venen(g,tr,t);else g.drawImage(tr.nencv,0,0,tr.W*T,tr.H*T);
 for(const c of tr.cong)if(c.mo!=1)for(let x=0;x<tr.W;x++)if(tr.M[c.y][x]=='G')N.cong(g,x*T,c.y*T,t,tr.M[c.y][x-1]!='G',tr.M[c.y][x+1]!='G');
 o.san&&o.san(g,tr,t);
 for(const v of tr.V)if(v.z<=tr.zone+1)veVach(g,v,t,tr);
 for(const z of tr.Z)veVung(g,z,t);
 for(const i of tr.I)if(!i.lay&&i.z<=tr.zone+1)veMon(g,i,t,o);
 const A=[...tr.E.map(e=>({y:e.y+(e.chet?-40:0),f:()=>veQuai(g,e,t,tr)})),...tr.L.map(q=>({y:q.y,f:()=>veBan(g,q,t,tr)})),{y:P.y,f:()=>veAstra(g,tr,t)}];if(tr.boss)A.push({y:tr.boss.y,f:()=>veBoss(g,tr.boss,t,tr)});for(const v of tr.vat||[])A.push({y:v.y,f:()=>v.ve(g,v,t)});for(const v of o.nguoi?o.nguoi(tr):[])A.push({y:v.y,f:()=>{if(v.an)return;R(g,'rgba(23,19,28,.25)',v.x-6,v.y-1,12,3);g.globalAlpha=v.mo??1;if(v.who=='bunny'){pic(g,'bunny',v.x-8,v.y-13-(v.di?Math.abs(Math.sin(t*14))*6:0),t);g.globalAlpha=1;return}g.drawImage(sprite(v.who,v.dir||'down',v.di?(t*7|0)%2+1:0),v.x-11,v.y-27,22,30);g.globalAlpha=1}});
 A.sort((a,b)=>a.y-b.y).forEach(a=>a.f());
 for(const q of tr.B)veDan(g,q,t);
 o.tren&&o.tren(g,tr,t);
 for(const q of tr.Q){g.globalAlpha=Math.min(1,q.t*3);R(g,q.c,q.x-1,q.y-1,2,2);g.globalAlpha=1}
 if(P.an>0){g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=.8;g.setLineDash([2,2]);g.beginPath();g.ellipse(P.x,P.y-10,13,17,0,0,7);g.stroke();g.setLineDash([])}
 g.restore();o.phu&&o.phu(g,tr,t);if(N.pha)N.pha(g,t,tr);muiTen(g,tr,t)}
/* vạch bút trên một mảnh lịch: khu thứ mấy thì có bấy nhiêu nét */
function veVach(g,v,t,tr){const n=v.z+1,u=v.dau?Math.min(1,(tr.t-v.t)/.28):0,net=(i,c,w,u=1)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();if(i<4){g.moveTo(-7.4+i*4.9,-3.6);g.lineTo(-7.9+i*4.9,-3.6+10.4*u)}else{g.moveTo(-11,5.4);g.lineTo(-11+21*u,5.4-8.4*u)}g.stroke()};
 g.save();g.translate(v.x,v.y);if(!v.dau){g.globalAlpha=.3+.16*Math.sin(t*4);g.fillStyle='#fff';g.beginPath();g.ellipse(0,1,22,14,0,0,7);g.fill();g.globalAlpha=1}g.rotate((hash(v.z*7+3)-.5)*.16);
 R(g,'rgba(23,19,28,.25)',-13,10,28,2.5);R(g,INK,-14.5,-11.5,29,23);R(g,PAPER,-13.5,-10.5,27,21);R(g,PINK,-13.5,-10.5,27,4);R(g,'#d84472',-13.5,-7.2,27,.8);for(const k of[-8,0,8])R(g,INK,k-.8,-12.6,1.6,3.2);R(g,'#d9cfbd',-13.5,8.9,27,1.6);
 for(let i=0;i<n-1;i++)net(i,'#8892a4',2);if(v.dau){net(n-1,'#3d4559',2.9,u);net(n-1,'#8892a4',1.5,u)}else{g.globalAlpha=.3+.2*Math.sin(t*4);g.setLineDash([1.6,2.4]);net(n-1,'#5b6478',1.5);g.setLineDash([]);g.globalAlpha=1}
 if(u<1){const i=n-1,b=v.dau?0:Math.sin(t*3)*1.6-3,px=i<4?-7.6+i*4.9:-11+21*u,py=i<4?-3.6+10.4*u:5.4-8.4*u;g.translate(px+1,py+b);g.rotate(.62);R(g,INK,-2,-19,4.6,18);R(g,'#b9c1d2',-1.2,-18,3,12);R(g,'#eef1f6',-1.2,-18,1,12);R(g,'#8892a4',-1.2,-7,3,3.4);R(g,INK,-.5,-3,1.6,3)}g.restore()}
/* mũi tên ở mép màn hình: đỏ là còn quái, trắng là lối đi, tím là mảnh ký ức chưa nhặt */
function muiTen(g,tr,t){if(tr.ngung()||!tr.cong.length||tr.boss&&(tr.boss.hien||tr.boss.chet))return;const P=tr.P,z=tr.zone,u=vh/cv.clientHeight,ve=(x,y,c)=>{x-=tr.cx;y-=tr.cy;if(x>6&&x<LW-6&&y>10&&y<LH-4)return;const cx=LW/2,cy=LH/2,dx=x-cx,dy=y-cy,k=Math.min((LW/2-11)/Math.abs(dx||.01),(dy<0?cy-104*u:LH-cy-76*u)/Math.abs(dy||.01)),b=1.5*Math.sin(t*5);g.save();g.translate(cx+dx*k,cy+dy*k);g.rotate(Math.atan2(dy,dx));g.translate(b,0);g.fillStyle=INK;g.beginPath();g.moveTo(9,0);g.lineTo(-6,-7.5);g.lineTo(-3,0);g.lineTo(-6,7.5);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(6.6,0);g.lineTo(-4,-5);g.lineTo(-1.4,0);g.lineTo(-4,5);g.fill();g.restore()};
 const v=tr.V.find(v=>v.z==z&&!v.dau);if(v)return ve(v.x,v.y,'#fff');let e=null,d=1e9;for(const q of tr.E)if(!q.chet&&!q.phu&&q.z==z){const w=Math.hypot(q.x-P.x,q.y-P.y);if(w<d){d=w;e=q}}if(e)return ve(e.x,e.y-8,'#ff5468');
 for(const i of tr.I)if(!i.lay&&i.z==z&&/[1-9P]/.test(i.k))ve(i.x,i.y-5,'#c9a7ff');const c=tr.cong[z];if(c&&!tr.I.some(i=>i.k=='P'&&!i.lay&&i.z==z))ve(c.x,c.y*T,'#fff')}
function veAstra(g,tr,t){const P=tr.P;if(P.chet&&(t*10|0)%2)return;const mv=(P.dx||P.dy)&&!tr.ngung()||tr.chay,fr=mv?(P.buoc|0)%2+1:0,tk=tr.co(P.x,P.y)=='u';if(P.i>0&&P.i<1.9&&(t*16|0)%2&&!P.chet&&P.lu<=0)g.globalAlpha=.45;if(P.an>0)g.globalAlpha=.4;if(tk)g.globalAlpha=.5;R(g,'rgba(23,19,28,.28)',P.x-6,P.y-1,12,3);const k=tr.o.co||1;
 const v=VK[tr.vkhi()],gd=P.da>0?P.gda:null,vkhi=()=>{if(gd!=null&&!v.xa){const u=1-P.da/.16,a=gd-1.2+u*2.4;g.save();g.translate(P.x,P.y-8);g.rotate(a);g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=v.sat>4?4:2.5;g.beginPath();g.arc(0,0,v.tam*.8,-.9*u-.3,.15);g.stroke();g.translate(v.tam*.72,0);g.rotate(Math.PI/2);g.scale(v.sat>4?1:.8,v.sat>4?1:.8);hinhVK(g,v.pic,0,0);g.restore()}else if(gd!=null){g.save();g.translate(P.x+Math.cos(gd)*9,P.y-8+Math.sin(gd)*9);g.scale(.8,.8);hinhVK(g,v.pic,0,0);g.restore()}};
 if(P.dir=='up')vkhi();g.drawImage(sprite(tr.o.ao||'suit',P.dir,fr),P.x-11*k,P.y-26*k,22*k,30*k);if(P.dir!='up')vkhi();g.globalAlpha=1;if(P.nhanh>0&&(t*6|0)%2){g.fillStyle='#ffd34a';g.font='8px "Itim"';g.fillText('♪',P.x+10,P.y-20-(t*9%6))}if(P.dongbang>0){g.strokeStyle='#8a6248';g.lineWidth=3;g.strokeRect(P.x-12,P.y-29,24,34)}}
function veBan(g,q,t,tr){if(q.t<0)return;if(q.ve){g.globalAlpha=Math.min(.85,q.t*3,(q.T-q.t)*2);const c=netChi('jarvis',(t*5|0)%2);g.drawImage(c,q.x-11,q.y-26,22,30);g.globalAlpha=1;return}g.globalAlpha=Math.min(1,q.t*5,(q.T-q.t)*3);R(g,'rgba(23,19,28,.25)',q.x-6,q.y-1,12,3);g.drawImage(sprite(q.w,'down',0),q.x-11,q.y-26,22,30);if(q.w=='harris')hinhVK(g,'guitar',q.x+1,q.y-7);g.globalAlpha=1}
const nc_={};function netChi(w,f){const k=w+f;if(nc_[k])return nc_[k];const s=sprite(w,'down',f),c=nc_[k]=mk(44,60),g=c.getContext('2d');g.drawImage(s,0,0);const d=g.getImageData(0,0,44,60);for(let i=0;i<d.data.length;i+=4)if(d.data[i+3]){const l=d.data[i]*.3+d.data[i+1]*.55+d.data[i+2]*.15,v=l<70?40:l<130&&(i/4%3==0)?120:248;d.data[i]=v;d.data[i+1]=v;d.data[i+2]=v+4}g.putImageData(d,0,0);return c}
function veVung(g,z,t){const u=Math.min(1,z.t/z.T);if(z.ve)return z.ve(g,z,u,t);g.save();g.globalAlpha=z.no?1-z.tn/.32:.2+.35*u;g.fillStyle=z.no?'#fff':z.c||'#e8334a';g.strokeStyle=z.c||'#e8334a';g.lineWidth=1;g.beginPath();if(z.w){g.rect(z.x-z.w/2*(z.no?1:u),z.y-z.h/2,z.w*(z.no?1:u),z.h);g.fill();g.globalAlpha=.8;g.strokeRect(z.x-z.w/2,z.y-z.h/2,z.w,z.h)}else{g.ellipse(z.x,z.y,z.r*(z.no?1:u),z.r*.8*(z.no?1:u),0,0,7);g.fill();g.globalAlpha=.8;g.beginPath();g.ellipse(z.x,z.y,z.r,z.r*.8,0,0,7);g.stroke()}g.restore();z.roi&&!z.no&&z.roi(g,z,u,t)}
function veMon(g,i,t,o){const b=Math.sin(t*3+i.x)*1.5;if(i.k=='+'){R(g,INK,i.x-5,i.y-8+b,10,9);R(g,'#ff5c8a',i.x-4,i.y-7+b,8,7);R(g,'#fff',i.x-1,i.y-6+b,2,5);R(g,'#fff',i.x-2.5,i.y-4.5+b,5,2);return}if(i.k=='n'){R(g,INK,i.x-5,i.y-7+b,10,9);R(g,'#dfe6ee',i.x-4,i.y-6+b,8,7);R(g,INK,i.x-4,i.y-3+b,8,4);R(g,INK,i.x-2,i.y-10+b,4,3);return}
 g.save();g.globalAlpha=.35+.2*Math.sin(t*4);g.fillStyle=VISOR;g.beginPath();g.ellipse(i.x,i.y,11,6,0,0,7);g.fill();g.restore();const v=o.hinhmanh&&o.hinhmanh[i.k];if(v)return v(g,i.x,i.y+b,t);R(g,INK,i.x-5,i.y-11+b,10,12);R(g,PAPER,i.x-4,i.y-10+b,8,10);R(g,'#b9ad9c',i.x-2.5,i.y-8+b,5,1);R(g,'#b9ad9c',i.x-2.5,i.y-5.5+b,4,1)}
function veQuai(g,e,t,tr){if(e.ve)return e.ve(g,e,t,tr);const s=e.co||30,f=calm?0:Math.floor(t*4+e.pha)%3,tt=e.chet&&e.tinh?'tinh':e.choang>0?'':(e.hinh?e.hinh(e):'');if(e.chet&&!e.tinh){const u=Math.min(1,e.ts/.45);g.globalAlpha=1-u;const c=hinhQuai(e.k,'',f,s);g.drawImage(c,e.x-s/2*(1+u*.3),e.y-s*.82*(1-u*.5),s*(1+u*.3),s*(1-u*.5));g.globalAlpha=1;return}
 const nh=e.chet?0:e.nhun?Math.abs(Math.sin(t*e.nhun+e.pha))*3:0;if(!e.bay||1)R(g,'rgba(23,19,28,.25)',e.x-e.r*.9,e.y-1,e.r*1.8,3);const c=hinhQuai(e.k,tt,f,s),q=e.st=='lay'?Math.sin(t*50)*1.4:0;g.save();g.translate(e.x+q,e.y-nh-(e.bay?8+Math.sin(t*4+e.pha)*2:0));if(e.lat!==0&&e.dir<0)g.scale(-1,1);if(e.xoay)g.translate(0,-s*.38),g.rotate(e.xoay),g.translate(0,s*.38);g.drawImage(c,-s/2,-s*.86,s,s);if(e.vang>0){g.globalCompositeOperation='lighter';g.globalAlpha=.7;g.drawImage(c,-s/2,-s*.86,s,s)}g.restore();
 if(e.choang>0){for(let i=0;i<3;i++){const a=t*5+i*2.1;R(g,'#ffe07a',e.x+Math.cos(a)*9-1,e.y-s*.8+Math.sin(a)*3,2,2)}}if(!e.chet&&e.hp<e.max){R(g,INK,e.x-9,e.y+3,18,3);R(g,'#ff5c8a',e.x-8,e.y+3.5,16*Math.max(0,e.hp/e.max),2)}}
function veBoss(g,b,t,tr){if(!b.hien&&!b.lo)return;const d=b.d;if(b.chet){const u=Math.min(1,b.ts/1.3);g.globalAlpha=Math.max(0,1-u);if(u>=1){g.globalAlpha=1;return}}if(d.ve)d.ve(g,b,t,tr);else{const s=d.co||100,f=calm?0:Math.floor(t*4)%3,c=hinhQuai(d.hinh,d.canh?d.canh(b):'',f,s),nh=d.nhun?Math.sin(t*d.nhun)*2.5:0;R(g,'rgba(23,19,28,.3)',b.x-s*.28,b.y-2,s*.56,6);g.save();g.translate(b.x+(b.ldx||0),b.y-nh-(b.bayl||0));if(b.nghieng)g.rotate(b.nghieng);if(b.lat)g.scale(-1,1);g.globalAlpha*=b.mo??1;g.drawImage(c,-s/2,-s*.94,s,s);if(b.vang>0){g.globalCompositeOperation='lighter';g.globalAlpha=.55;g.drawImage(c,-s/2,-s*.94,s,s)}g.restore()}
 if(b.choang>0)for(let i=0;i<4;i++){const a=t*5+i*1.6;R(g,'#ffe07a',b.x+Math.cos(a)*18-1,b.y-(d.co||60)*.9+Math.sin(a)*5,3,3)}g.globalAlpha=1}
/* hình quái vẽ bằng chì màu, nướng sẵn ba khung rung */
const hq_={};function hinhQuai(n,tt,f,s){const k=n+'|'+tt+'|'+f+'|'+s;if(hq_[k])return hq_[k];const c=mk(Math.round(s*2),Math.round(s*2)),g0=G,s0=seed,c0=cnt,h0=hk;G=c.getContext('2d');const u=s>60?200:64;G.scale(s*2/u,s*2/u);seed=f;cnt=0;HINHQ[n](tt);G=g0;seed=s0;cnt=c0;hk=h0;return hq_[k]=c}
/* ---- công cụ cho đòn của boss ---- */
const DON={
 tron(tr,x,y,n,v,k,o={}){const a0=o.a??Math.random()*6.3;for(let i=0;i<n;i++){const a=a0+i/n*Math.PI*2;if(o.ho&&Math.abs(((a-o.ho+Math.PI*3)%(Math.PI*2))-Math.PI)<.5)continue;tr.B.push({x:x+Math.cos(a)*(o.r0||10),y:y+Math.sin(a)*(o.r0||10),vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:o.r||4,t:o.t||4,k,...(o.them||{})})}},
 nham(tr,x,y,n,xoe,v,k,o={}){const a0=Math.atan2(tr.P.y-7-y,tr.P.x-x);for(let i=0;i<n;i++){const a=a0+(n>1?(i/(n-1)-.5)*xoe:0);tr.B.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:o.r||4,t:o.t||4,k,...(o.them||{})})}},
 roi(tr,x,y,o={}){const z={x,y,r:o.r||13,t:0,T:o.T||.95,sat:o.sat||1,c:o.c,...o};tr.Z.push(z);return z},
 quanh(tr,d=46){let x,y,i=0;do{const a=Math.random()*6.3,r=Math.random()*d;x=tr.P.x+Math.cos(a)*r;y=tr.P.y+Math.sin(a)*r*.8}while((tr.chan(x,y)||tr.boss&&tr.boss.hien&&!trongPhong(tr,x,y))&&++i<24);return[x,y]},
 toi(b,x,y,T,ease=1){b.mv={x0:b.x,y0:b.y,x1:x,y1:y,t:0,T,ease};b.lat=b.d.quay&&x<b.x?1:0;return T},
 nói(b,t,ms=1700){noi(b.x,b.y-(b.d.co||60)*.95,t,ms,'boss')},
 gioihan(tr,x,y,r=24){const q=tr.phong;return[Math.max(q.x0*T+r,Math.min((q.x1+1)*T-r,x)),Math.max((q.y0+1)*T+r,Math.min((q.y1+1)*T-r,y))]}
};
const trongPhong=(tr,x,y)=>{const q=tr.phong;return x>q.x0*T&&x<(q.x1+1)*T&&y>q.y0*T&&y<(q.y1+1)*T};
/* ---- nết của quái ---- */
const AI={
 /* áp sát rồi lao */
 rinh:(v=34,o={})=>(e,tr,dt,dx,dy,d)=>{const q=Math.hypot(dx,dy)||1;if(e.st=='di'){if(d>400){return}const w=Math.sin(tr.t*2+e.pha)*.5,a=Math.atan2(dy,dx)+w;e.dir=dx<0?-1:1;tr.dich(e,Math.cos(a)*v*dt,Math.sin(a)*v*dt,e.bay);if(d<(o.gan||38)&&e.ts>.6){e.st='lay';e.ts=0;e.ax=dx/q;e.ay=dy/q}}else if(e.st=='lay'){if(e.ts>(o.cho||.42)){e.st='lao';e.ts=0}}else if(e.st=='lao'){tr.dich(e,e.ax*(o.vl||150)*dt,e.ay*(o.vl||150)*dt,e.bay);if(e.ts>.26){e.st='nghi';e.ts=0}}else if(e.st=='nghi'&&e.ts>(o.nghi||.8)){e.st='di';e.ts=0}},
 /* giữ khoảng cách và bắn */
 ban:(v=26,o={})=>(e,tr,dt,dx,dy,d)=>{const q=Math.hypot(dx,dy)||1;e.dir=dx<0?-1:1;if(d>400)return;if(e.st=='di'){const s=d<(o.xa||64)?-1:d>100?1:0,a=Math.atan2(dy,dx)+(s?0:1.57*(e.pha>3?1:-1));tr.dich(e,Math.cos(a)*v*(s||.7)*dt,Math.sin(a)*v*(s||.7)*dt,e.bay);if(e.ts>(o.nhip||1.9)){e.st='lay';e.ts=0}}else if(e.ts>.45){DON.nham(tr,e.x,e.y-10,o.n||1,o.xoe||.5,o.vd||78,o.k||'vien');blip(58,.07,.05);e.st='di';e.ts=Math.random()*.6}},
 /* ngắm một hướng rồi phóng thẳng tới khi đụng tường */
 xe:(v=170,o={})=>(e,tr,dt,dx,dy,d)=>{if(e.st=='di'){if(d>130)return;e.dir=dx<0?-1:1;if(e.ts>.7){e.st='lay';e.ts=0;const n=Math.abs(dx)>Math.abs(dy);e.ax=n?Math.sign(dx):0;e.ay=n?0:Math.sign(dy);if(o.cheo){const q=Math.hypot(dx,dy)||1;e.ax=dx/q;e.ay=dy/q}}}else if(e.st=='lay'){if(e.ts>.5){e.st='lao';e.ts=0;blip(34,.3,.07,'sawtooth')}}else if(e.st=='lao'){if(tr.dich(e,e.ax*v*dt,e.ay*v*dt)||e.ts>1.3){e.st='nghi';e.ts=0;e.yeu=1.6}}else if(e.ts>1.1){e.st='di';e.ts=0;e.yeu=1}},
 /* đóng nắp thì không đánh được, bật ra thì bắn vòng */
 hop:(o={})=>(e,tr,dt,dx,dy,d)=>{if(e.st=='di'){e.hien_lanh=1;if(d<110&&e.ts>1.1){e.st='lay';e.ts=0}}else if(e.st=='lay'){if(e.ts>.5){e.st='mo';e.ts=0;e.hien_lanh=0;blip(80,.12,.08);DON.tron(tr,e.x,e.y-10,o.n||7,70,o.k||'vien')}}else if(e.ts>1.7){e.st='di';e.ts=0}},
 /* lăn và nảy */
 lan:(v=70)=>(e,tr,dt)=>{if(!e.vx&&!e.vy){const a=Math.atan2(tr.P.y-e.y,tr.P.x-e.x)+(Math.random()-.5);e.vx=Math.cos(a)*v;e.vy=Math.sin(a)*v}const va=tr.dich(e,e.vx*dt,e.vy*dt);if(va&1)e.vx*=-1;if(va&2)e.vy*=-1;e.xoay=(e.xoay||0)+Math.sign(e.vx)*dt*5},
 /* chỉ tới gần khi không bị nhìn */
 quay:(v=46)=>(e,tr,dt,dx,dy,d)=>{const P=tr.P,nh=(Math.cos(P.goc)*-dx+Math.sin(P.goc)*-dy)/(Math.hypot(dx,dy)||1)>.35&&d<130;e.nhin=nh;e.dir=dx<0?-1:1;if(!nh&&d<160){const q=Math.hypot(dx,dy)||1;tr.dich(e,dx/q*v*dt,dy/q*v*dt,e.bay)}}
};

/* chỗ đứng đợi (@) của từng khu, tính từ dưới lên */
const choDoi=ban=>{const G=ban.map((r,y)=>r.includes('G')?y:-1).filter(y=>y>=0),L=[];ban.forEach((r,y)=>{const x=r.indexOf('@');if(x>=0)L[G.filter(g=>y<g).length]=[x,y]});return L};
/* đường đi trên bản đồ, tránh tường và vực */
function timDuong(tr,x,y,tx,ty){const s=[x/T|0,y/T|0],e=[tx/T|0,ty/T|0],ok=(a,b)=>!'# ~G'.includes((tr.M[b]||[])[a]||' '),pr={[s]:null},q=[s];while(q.length){const c=q.shift();if(c+''==e+''){const L=[];let n=c;while(n){L.unshift([n[0]*T+8,n[1]*T+10]);n=pr[n]}return L.slice(1)}for(const[a,b]of[[0,-1],[1,0],[-1,0],[0,1],[1,-1],[-1,-1],[1,1],[-1,1]]){const k=[c[0]+a,c[1]+b];if(k in pr||!ok(...k)||a&&b&&!(ok(c[0]+a,c[1])&&ok(c[0],c[1]+b)))continue;pr[k]=c;q.push(k)}}return[[tx,ty]]}
/* người đi trước: đứng chờ ở từng khu, cổng mở và lại gần thì chạy tiếp. D = [[x,y] theo ô] */
function nguoiTruoc(who,D,o={}){const A={who,i:0,x:D[0][0]*T+8,y:D[0][1]*T+12,dir:'up',di:0,an:0,st:'cho',mo:1};
 A.buoc=(tr,dt)=>{const P=tr.P,d=Math.hypot(P.x-A.x,P.y-A.y),c=tr.cong[A.i];if(A.st=='cho'){if(tr.zone>A.i)A.st='het';else if(d<84){if(!A.noi&&o.loi&&o.loi[A.i]){A.noi=1;o.gui?o.gui(tr,A,o.loi[A.i]):noi(A.x,A.y-30,o.loi[A.i],1700,'nho')}if(c&&c.mo==1&&d<74||!c){A.st='chay';A.L=c?timDuong(tr,A.x,A.y,c.x,(c.y-1)*T+8):[[A.x,A.y-60]];blip(74,.06,.05)}}}
  if(A.st=='chay'){A.di=1;const[tx,ty]=A.L[0],a=Math.atan2(ty-A.y,tx-A.x),v=Math.min((o.v||210)*dt,Math.hypot(tx-A.x,ty-A.y));A.dir=Math.abs(Math.cos(a))>.75?(Math.cos(a)>0?'right':'left'):'up';A.x+=Math.cos(a)*v;A.y+=Math.sin(a)*v;if(Math.hypot(tx-A.x,ty-A.y)<4){A.L.shift();if(!A.L.length)A.st='bien'}}
  if(A.st=='bien'){A.dir='up';A.y-=(o.v||210)*dt;A.mo-=dt*3;if(A.mo<=0)A.st='het'}
  if(A.st=='het'){A.i++;const n=D[A.i];A.di=0;A.noi=0;if(!n){A.an=1;A.st='xong';return}A.x=n[0]*T+8;A.y=n[1]*T+12;A.mo=1;A.dir='down';A.st='cho'}};return A}
