/* ==================== HƯỚNG DẪN ====================
   Mỗi cơ chế có một thẻ nhỏ, hiện ra đúng lúc gặp lần đầu, làm được rồi thì tự tắt.
   Thẻ có gap:1 là luật phải đọc ngay: trận đánh dừng lại chờ người chơi bấm.
   [J] là phím. pc: câu cho máy tính · dt: câu cho điện thoại (không ghi thì dùng chung) · khi: lúc nào hiện · xong: làm được chưa */
const tamNhin=(x,y,d)=>Math.hypot(TR.P.x-x,TR.P.y-y)<d,daThuc=k=>TR.E.some(e=>!e.chet&&e.st!='ngu'&&(!k||e.k==k));
const MOTAVK={dan:'Cây đàn bắn xa, nhẹ tay.',khoa:'Móc khoá đánh gần, chậm, rất đau.',sach:'Quyển sách đánh gần, nhanh.',tranh:'Bức tranh ném xa, chậm, đau.',cap:'Cặp sách đánh gần.',tay:'Tay không yếu nhất.'};
const BAIHD=[
 /* ---- đi lại trong phòng ---- */
 {k:'di',phong:1,ten:'Đi lại',pc:'[W][A][S][D] hoặc phím mũi tên. Bấm chuột vào chỗ muốn tới cũng được.',dt:'Giữ nút bốn hướng, hoặc chạm vào chỗ muốn tới.',khi:()=>1,bat:()=>HD.x0=[hero.x,hero.y]+'',xong:()=>HD.x0!=[hero.x,hero.y]+'',giay:14},
 {k:'xem',phong:1,ten:'Xem và nói chuyện',pc:'Đứng cạnh đồ vật hoặc người, bấm [E] hoặc [Space].',dt:'Đứng cạnh đồ vật hoặc người, bấm nút Xem. Chạm thẳng vào cũng được.',khi:()=>HD.da('di'),bat:()=>HD.thoai=0,xong:()=>HD.thoai,giay:16},
 {k:'dau',phong:1,ten:'Việc cần làm',pc:'Dòng chữ ở góc trên là việc tiếp theo. Mũi tên nhỏ chỉ chỗ cần tới.',khi:()=>HD.da('xem')&&marker,giay:8},
 {k:'banbe',phong:1,ten:'Bạn bè',pc:'Cách Astra nói chuyện làm mọi người thân hơn hoặc xa hơn. Xem ở nút Bạn bè.',khi:()=>S.scene=='klass'&&(S.f.har||S.f.tak||S.f.mol||S.f.jar),giay:9},
 /* ---- trong mơ ---- */
 {k:'chay',ten:'Chạy',pc:'[W][A][S][D] hoặc phím mũi tên.',dt:'Giữ nút bốn hướng.',khi:tr=>1,xong:tr=>tr.dd.di>.5,giay:12},
 {k:'vach',ten:'Vạch bút',pc:'Chạy ngang qua để gạch một nét. Máu đầy lại. Lỡ ngã thì dậy ở vạch gần nhất.',khi:tr=>tr.V.some(v=>!v.dau&&v.z<=tr.zone&&tamNhin(v.x,v.y,96)),xong:tr=>tr.dd.vach,giay:20},
 {k:'danh',ten:'Đánh',pc:'Giữ [J] hoặc [Space]. Đòn tự nhắm vào thứ gần nhất.',dt:'Giữ nút Đánh. Đòn tự nhắm vào thứ gần nhất.',khi:tr=>daThuc()||tr.boss&&tr.boss.hien,xong:tr=>tr.dd.trung>=3,giay:16},
 {k:'luot',ten:'Lướt',pc:'[K] hoặc [Shift]. Đang lướt thì không gì chạm được vào Astra.',dt:'Nút ≫. Đang lướt thì không gì chạm được vào Astra.',khi:tr=>tr.dd.trung>=3&&(daThuc()||tr.boss&&tr.boss.hien),xong:tr=>tr.dd.luot,giay:14},
 {k:'mau',ten:'Hộp cứu thương',pc:'Chạy qua để hồi máu.',khi:tr=>tr.P.hp<=tr.P.max-3&&tr.I.some(i=>i.k=='+'&&!i.lay&&i.z<=tr.zone&&tamNhin(i.x,i.y,150)),xong:tr=>tr.dd.mau||tr.P.hp>=tr.P.max,giay:9},
 {k:'manh',ten:'Mảnh ký ức',pc:'Chỗ sáng dưới sàn là thứ Astra từng thấy. Lại gần để nhặt.',khi:tr=>tr.I.some(i=>/[1-9P]/.test(i.k)&&!i.lay&&i.z<=tr.zone&&tamNhin(i.x,i.y,90)),xong:tr=>tr.dd.manh,giay:12},
 {k:'cong',ten:'Cổng',pc:'Cổng mở khi cả khu đã yên. Mũi tên đỏ ở mép màn hình chỉ chỗ còn sót, tím là ký ức, trắng là lối đi.',khi:tr=>{const c=tr.cong[tr.zone];return tr.dd.trung>=4&&c&&!c.mo},xong:tr=>tr.dd.cong,giay:12},
 {k:'doi',ten:'Đổi vũ khí',get pc(){return'[Q] để đổi. '+HD.vk()},get dt(){return'Nút hình vũ khí để đổi. '+HD.vk()},khi:tr=>tr.vk.length>1&&tr.dd.trung>=8&&!(tr.khoa>0),xong:tr=>tr.dd.doi,giay:14},
 {k:'ban',ten:'Gọi bạn',get pc(){return`Viền vàng là gọi được. Bấm [${1+TR.ban.findIndex(b=>b.cd<=0)}]. `+HD.ban()},get dt(){return'Chạm vào mặt bạn khi có viền vàng. '+HD.ban()},khi:tr=>(HD.da('doi')||tr.vk.length<2)&&tr.ban.some(b=>b.cd<=0)&&(daThuc()||tr.boss&&tr.boss.hien),xong:tr=>tr.dd.goi,giay:15},
 {k:'banxa',ten:'Gọi bạn',pc:'Ai thân với Astra hơn 60% thì gọi được vào đây. Xem ở nút Bạn bè.',khi:tr=>!tr.o.that&&!tr.ban.length&&tr.dd.trung>=12,giay:8},
 {k:'vong',ten:'Vòng đỏ',pc:'Đầy vòng là nổ. Chạy ra trước lúc đó.',khi:tr=>tr.Z.some(z=>!z.no&&z.c&&!z.ve&&tamNhin(z.x,z.y,70)),giay:7},
 {k:'rung',ten:'Sắp lao tới',pc:'Con nào rung lên là sắp lao. Né sang ngang, rồi đánh lúc nó khựng lại.',khi:tr=>tr.E.some(e=>!e.chet&&e.st=='lay'&&['keomut','keodeo','phongbi','manocanh','kien','ghe','gang'].includes(e.k)&&tamNhin(e.x,e.y,70)),giay:8},
 {k:'dan',ten:'Đập đạn',pc:'Vũ khí đánh gần đập rơi được đạn bay tới.',khi:tr=>!VK[tr.vkhi()].xa&&tr.B.some(b=>!b.me&&!b.lon&&tamNhin(b.x,b.y,60)),giay:7},
 {k:'boss',ten:'Trùm',pc:'Thanh đỏ ở trên là sức của nó. Chạy vòng quanh, chờ nó ngừng tay rồi hãy lại gần.',gap:1,khi:tr=>tr.boss&&tr.boss.hien&&!tr.o.that&&tr.boss.t>.2,giay:8},
 /* ---- từng loại quái ---- */
 {k:'q_hopbat',quai:'hopbat',ten:'Hộp bật',pc:'Đóng nắp thì đánh không ăn. Chờ nó bật ra.',khi:tr=>daThuc('hopbat')&&tr.E.some(e=>e.k=='hopbat'&&!e.chet&&tamNhin(e.x,e.y,90)),giay:8},
 {k:'q_xe',quai:'xe',ten:'Xe đồ chơi',pc:'Nó chỉ chạy thẳng. Để nó tông vào tường rồi đánh, lúc đó đau hơn.',khi:tr=>daThuc('xe')&&tr.E.some(e=>e.k=='xe'&&e.st!='ngu'&&!e.chet&&tamNhin(e.x,e.y,100)),giay:8},
 {k:'q_giay',quai:'nguoigiay',ten:'Người giấy',pc:'Nó chỉ bước khi không bị nhìn. Quay mặt về phía nó là nó đứng lại.',khi:tr=>daThuc('nguoigiay'),giay:9},
 {k:'q_co',quai:'co',ten:'Cây cọ',pc:'Nó phóng chéo. Để nó tông vào tường rồi đánh, lúc đó đau hơn.',khi:tr=>daThuc('co'),giay:8},
 {k:'q_tao',quai:'tao',ten:'Quả táo',pc:'Táo lăn mãi và nảy vào tường. Đón đầu chỗ nó sắp nảy tới.',khi:tr=>daThuc('tao'),giay:8},
 {k:'q_dep',quai:'dep',ten:'Chiếc dép',pc:'Rất trâu. Để nó tông vào tường rồi đánh, lúc đó đau hơn.',khi:tr=>daThuc('dep'),giay:8},
 /* ---- luật riêng của từng hành tinh ---- */
 {k:'gam',luat:1,ten:'Gầm bàn',pc:'Chui xuống gầm thì không ai thấy. Nhưng ở dưới đó không đánh được.',khi:tr=>{const a=tr.P.x/T|0,b=tr.P.y/T|0;for(let i=-3;i<4;i++)for(let j=-3;j<4;j++)if((tr.M[b+j]||[])[a+i]=='u')return 1},xong:tr=>tr.co(tr.P.x,tr.P.y)=='u',giay:12},
 {k:'go',luat:1,ten:'Ba tiếng gõ',pc:'Buông hết phím, đứng yên tới khi ánh đèn tắt. Ở dưới gầm thì cứ đi.',dt:'Buông hết nút, đứng yên tới khi ánh đèn tắt. Ở dưới gầm thì cứ đi.',gap:1,khi:tr=>tr.gc!=null||tr.soi>0,xong:tr=>tr.solan&&!(tr.soi>0)&&tr.gc==null,giay:9},
 {k:'khoa',luat:1,ten:'Bị tịch thu',pc:'Vũ khí bị lấy mất một lúc. Đánh tay không cho tới khi dấu gạch đỏ biến mất.',khi:tr=>tr.khoa>0,xong:tr=>!(tr.khoa>0),giay:11},
 {k:'cau',luat:1,ten:'Vẽ cầu',pc:'Quay mặt về phía giấy trắng, bấm [J] để vẽ ba ô cầu. Mỗi lần tốn một giọt mực.',dt:'Quay mặt về phía giấy trắng, bấm Đánh để vẽ ba ô cầu. Mỗi lần tốn một giọt mực.',khi:tr=>{if(!tr.o.vephia)return;const a=tr.P.x/T|0,b=tr.P.y/T|0;for(const[i,j]of[[0,-1],[0,-2],[1,0],[-1,0]])if((tr.M[b+j]||[])[a+i]=='~')return 1},xong:tr=>tr.dd.cau,giay:22},
 {k:'muc',luat:1,ten:'Lọ mực',pc:'Nhặt lọ mực trên sàn để vẽ tiếp. Lọ nào cũng đầy lại sau vài giây.',khi:tr=>tr.o.vephia&&tr.muc<=3&&tr.I.some(i=>i.k=='n'&&!i.lay&&i.z<=tr.zone),xong:tr=>tr.muc>3,giay:9},
 {k:'chup',luat:1,ten:'Đếm ngược',pc:'Đếm tới 1 thì phải đang chạy. Đứng yên là bị đóng khung.',gap:1,khi:tr=>tr.o.boss=='portrait'&&tr.boss&&tr.boss.hien,giay:8},
 {k:'chan',luat:1,ten:'Bóng trên sàn',pc:'Có người lớn sắp giẫm xuống. Ra khỏi cái bóng, hoặc chui xuống gầm.',gap:1,khi:tr=>tr.chan6!=null&&tr.Z.some(z=>!z.no&&z.ve&&z.r==25),giay:9},
 {k:'nhip',luat:1,ten:'Đúng nhịp',pc:'Vòng dưới chân sáng lên theo tiếng vỗ. Đánh đúng lúc đó thì đau hơn nhiều.',khi:tr=>tr.o.boss=='audience'&&tr.zone==0&&tr.dd.vach,xong:tr=>tr.dd.nhip>=3,giay:16},
 {k:'lech',luat:1,ten:'Lệch nhịp',pc:'Giờ thì đánh theo người vỗ lệch ở cuối phòng.',gap:1,khi:tr=>tr.lech,giay:8},
 /* ---- ngoài đời ---- */
 {k:'that',luat:1,ten:'Ngoài đời',pc:'Đây không phải giấc mơ. Không gọi được ai tới.',khi:tr=>tr.o.that&&tr.boss&&tr.boss.hien,giay:7},
 {k:'khung',luat:1,ten:'Khung tranh',pc:'Còn khung nào đứng thì đánh Jarvis gần như không đau. Xé khung trước.',gap:1,khi:tr=>tr.o.boss=='jarvis'&&(tr.vat||[]).some(v=>!v.chet),giay:9},
 {k:'bong',luat:1,ten:'Bóng người',pc:'Đánh vào bóng không ăn thua. Molly chỉ hiện ra lúc cậu ấy nói.',gap:1,khi:tr=>tr.o.boss=='molly'&&tr.boss&&tr.boss.hien,giay:9},
 {k:'song',luat:1,ten:'Sóng âm',pc:'Giữa hai sóng có khe hở. Đứng vào khe, hoặc lướt xuyên qua.',gap:1,khi:tr=>tr.o.boss=='harris'&&tr.boss&&tr.boss.hien&&tr.B.length,giay:8}
];
const HD={dang:null,dung:0,con:0,cho:0,nghi:0,thoai:0,
 da:k=>(S.f.hd||[]).includes(k),
 nho(k){(S.f.hd=S.f.hd||[]).includes(k)||S.f.hd.push(k)},
 vk:()=>TR.vk.slice(0,2).map(k=>MOTAVK[k]).join(' '),
 ban:()=>{const b=TR.ban.find(b=>b.cd<=0)||TR.ban[0];return b?NAME[b.w]+': '+KY[b.w].moc.replace(/^./,c=>c.toLowerCase()):''},
 chu:b=>((nhanhTay()||innerWidth<700)&&b.dt||b.pc).replace(/\[(.+?)\]/g,'<kbd>$1</kbd>'),
 che:()=>!$('dlg').hidden||!$('than').hidden||!$('item').hidden||!$('phone').hidden||!$('eyes').hidden||$('fade').classList.contains('on')||TR&&(TR.P.chet||TR.dung>HD.dung||TR.het)||!TR&&(busy||mini),
 tat(){if(this.dung){this.dung=0;if(TR)TR.dung--;if(adv==this.qua)adv=null}this.dang=null;const e=$('hd');e.hidden=true;e.className='';this.nghi=.9},
 step(dt){const e=$('hd'),b=this.dang;if(!room||$('hud').hidden){if(!e.hidden)this.tat();return}
  if(!$('dlg').hidden)this.thoai=1;const che=this.che();e.classList.toggle('an',che);
  if(b&&!!b.phong==!!TR){this.tat();return}
  if(this.dung)return;e.classList.toggle('nha',!TR);e.classList.toggle('tren',!!(TR&&TR.boss&&TR.boss.hien));
  if(b){if(this.ok>0){this.ok-=dt;if(this.ok<=0)this.tat();return}if(b.xong&&b.xong(TR)){e.classList.add('xong');this.nho(b.k);this.ok=1;if(TR)blip(84,.1,.03,'sine');return}if(!che&&(this.con-=dt)<=0){this.nho(b.k);this.tat()}
   /* việc gấp thì chen ngang */ if(this.dang&&!b.gap&&TR){const g=BAIHD.find(q=>q.gap&&!this.da(q.k)&&q.khi(TR));if(g)this.hien(g)}return}
  if(che||(this.nghi-=dt)>0||(this.cho-=dt)>0)return;this.cho=.2;const q=BAIHD.find(q=>!q.phong==!!TR&&!this.da(q.k)&&q.khi(TR));if(q)this.hien(q)},
 hien(b){const e=$('hd');this.dang=b;this.con=b.giay||8;this.ok=0;e.className='';e.innerHTML='<b></b><span></span>';e.firstChild.textContent=b.ten;e.lastChild.innerHTML=this.chu(b);b.bat&&b.bat();e.hidden=false;
  if(b.gap&&TR){this.dung=1;TR.dung++;held.length=0;held.danh=0;e.className='dung';const i=document.createElement('i');i.textContent=nhanhTay()||innerWidth<700?'Chạm để tiếp tục':'Bấm Space để tiếp tục';e.append(i);const t0=performance.now();blip(72,.12,.05,'sine');adv=this.qua=()=>{if(performance.now()-t0<550)return;this.nho(b.k);this.tat()}}}
};
$('hd').onclick=()=>{if(HD.dung)return;if(HD.dang){HD.nho(HD.dang.k);HD.tat()}};

/* ---- trang Hướng dẫn: xem lại lúc nào cũng được ---- */
function trangHD(){const t=$('than');if(!t.hidden){t.hidden=true;return}t.innerHTML='<h2>Hướng dẫn</h2>';t.scrollTop=0;const may=nhanhTay()||innerWidth<700,da=S.f&&S.f.hd||[];
 const muc=s=>{const h=document.createElement('h3');h.textContent=s;t.append(h)},hang=(ten,chu,ve)=>{const r=document.createElement('div'),c=mk(112,112),g=c.getContext('2d'),d=document.createElement('div');r.className='hang hd';g.scale(3.5,3.5);g.translate(16,16);ve(g);d.innerHTML='<b></b><small></small>';d.firstChild.textContent=ten;d.lastChild.innerHTML=chu.replace(/\[(.+?)\]/g,'<kbd>$1</kbd>');r.append(c,d);t.append(r)};
 const bai=k=>{const b=BAIHD.find(b=>b.k==k);return may&&b.dt||b.pc},giaTR=(f)=>{const c=TR;TR=c||{vk:['tay'],ban:[],P:{x:0,y:0}};try{return f()}finally{TR=c}},nguoi=(w,d='down',f=0)=>g=>g.drawImage(sprite(w,d,f),-11,-15,22,30),mon=(k,o={})=>g=>veMon(g,{k,x:0,y:5},0,o),vk=p=>g=>{g.scale(1.5,1.5);hinhVK(g,p,0,0)};
 const vachGia=(g,z,dau)=>veVach(g,{x:0,y:1,z,dau,t:-9},0,{t:0}),muiten=c=>g=>{g.scale(1.5,1.5);g.fillStyle=INK;g.beginPath();g.moveTo(9,0);g.lineTo(-6,-7.5);g.lineTo(-3,0);g.lineTo(-6,7.5);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(6.6,0);g.lineTo(-4,-5);g.lineTo(-1.4,0);g.lineTo(-4,5);g.fill()};
 muc('Ở nhà và ở trường');hang('Đi lại',bai('di'),nguoi('astraL','right',1));hang('Xem và nói chuyện',bai('xem'),nguoi('astraL'));hang('Bạn bè',bai('banbe'),nguoi('takeru'));
 muc('Trong giấc mơ');hang('Đánh',bai('danh'),vk('guitar'));hang('Lướt',bai('luot'),nguoi('suit','right',1));
 hang('Vạch bút',bai('vach')+' Game cũng lưu ở đó.',g=>vachGia(g,2,1));hang('Cổng và mũi tên',bai('cong'),muiten('#ff5468'));
 hang('Hộp cứu thương',bai('mau'),g=>{g.scale(1.6,1.6);veMon(g,{k:'+',x:0,y:3},0,{})});hang('Mảnh ký ức',bai('manh'),g=>{g.scale(1.3,1.3);veMon(g,{k:'1',x:0,y:5},0,{})});
 hang('Vòng đỏ',bai('vong'),g=>veVung(g,{x:0,y:0,r:13,t:.6,T:1},0));hang('Né đòn',bai('rung')+' '+bai('dan'),g=>g.drawImage(hinhQuai('keomut','',0,30),-15,-17,30,30));
 muc('Vũ khí');const co=S.f&&S.f.told&&S.f.told.length?vuKhi():[];for(const k of['dan','khoa','sach','tranh'])hang(VK[k].ten,MOTAVK[k].replace(/^(Cây đàn|Móc khoá|Quyển sách|Bức tranh) /,'').replace(/^./,c=>c.toUpperCase())+(co.includes(k)?' Đang mang theo.':''),vk(VK[k].pic));
 const p=document.createElement('p');p.textContent='Hai món mang theo là quà của hai người Astra nhắn đầu tiên.';t.append(p);
 muc('Gọi bạn');for(const w of BAN4)hang(`${NAME[w]}: ${KY[w].ten}`,KY[w].moc,nguoi(w));{const q=document.createElement('p');q.textContent='Thân hơn 60% thì gọi được. Gọi xong phải chờ một lúc mới gọi lại được.';t.append(q)}
 const L=BAIHD.filter(b=>(b.luat||b.quai)&&da.includes(b.k));if(L.length){muc('Đã gặp');for(const b of L){const r=document.createElement('div');r.className='hang hd tron';r.innerHTML='<div><b></b><small></small></div>';r.querySelector('b').textContent=b.ten;r.querySelector('small').innerHTML=giaTR(()=>HD.chu(b));t.append(r)}}
 const b=document.createElement('button');b.className='big';b.textContent='Đóng';b.onclick=()=>t.hidden=true;t.append(b);t.hidden=false;t.scrollTop=0}
