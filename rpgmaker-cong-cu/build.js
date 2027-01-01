// Dựng dữ liệu dự án RPG Maker MV (Chapter 1)
const fs=require('fs'),path=require('path');const OUT=path.resolve(__dirname,'../out'),ROOT=path.resolve(__dirname,'..');
const put=(f,s)=>{const p=path.join(OUT,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
// ---------- tên công tắc và biến số (đúng thứ tự hiện trong RPG Maker)
const SW=['','Lớp: đã qua cảnh Jarvis','Lớp: đã chào Harris','Lớp: đã chào Takeru','Lớp: đã chào Molly','Có bóng phi hành gia ở cửa sổ','Lớp: hiện mũi tên chỗ Jarvis','Đêm: được lên giường','Đêm: đã nhắn tin','Đêm: đã xem lịch','Đêm: đã ra cửa sổ','Mơ: đủ bảy vạch','Mơ: phi hành gia chờ ở hàng rào','Mơ: đã qua hàng rào','Đã nhắn cho Harris','Đã nhắn cho Takeru','Đã nhắn cho Jarvis','Đã nhắn cho Molly','Ngày 2: đã nghĩ về quyển sách','Ngày 2: mang theo quyển sách','Lớp 2: xong Harris','Lớp 2: xong Takeru','Lớp 2: xong Molly','Lớp 2: xong Jarvis','Lớp 2: cây đàn nằm dưới đất','Lớp 2: cô giáo chạy vào','Lớp 2: đã nói với cả bốn','Harris đã chạy mất','Tối: đã xem món 1','Tối: đã xem món 2','Tối: phi hành gia gõ cửa sổ','Đã nhớ ra chuyện của ba','Thứ Năm: đã lấy thư','Thứ Năm: đã cất thư','Thứ Năm: đã gặp Takeru','Thứ Năm: Harris vào lớp','Hậu trường: đã giúp một người','Hậu trường: đã hỏi Harris','Hậu trường: đã hỏi Takeru','Hậu trường: đã hỏi Jarvis','Hậu trường: đã hỏi Molly','Sau diễn: đã nói với Harris','Sau diễn: băng tay cho Harris'];
const VA=['','Thân thiết với Harris','Thân thiết với Takeru','Thân thiết với Jarvis','Thân thiết với Molly','Tên bài hát (0 Bảy ngày, 1 Mèo, 2 Harris)','Số người đã chào','Số vạch đã nhặt','Người nhận tin 2 giờ sáng','Đêm: số việc đã làm','Người nhận tin thứ hai','Người về cùng Astra','Đếm (dùng chung)','Người được giúp ở hậu trường','Takeru ngồi cạnh Astra'];
const S=n=>{const i=SW.indexOf(n);if(i<1)throw 'switch '+n;return i},V={har:1,tak:2,jar:3,mol:4,song:5,chao:6,vach:7,nhan:8,dem:9,nhan2:10,ve:11,xem:12,giup:13,canh:14};
const WHO={astra:'Astra',harris:'Harris',takeru:'Takeru',jarvis:'Jarvis',molly:'Molly',astro:'PhiHanhGia',dad:'Ba',kid:'Astra_Be'},NAME={girlA:'Bạn cùng khối',girlB:'Bạn cùng khối',teacher:'Cô giáo'},M=['ok','smile','worry','down','panic','blank','cold','shut'];
// ---------- viết lệnh sự kiện
const c=(code,...parameters)=>[{code,indent:0,parameters}],seq=(...a)=>a.flat(9),ind=l=>l.map(x=>({...x,indent:x.indent+1}));
const wrap=(t,n=56)=>{const o=[];let cur='';for(const w of t.split(' ')){const s=cur?cur+' '+w:w;if(cur&&s.length>n){o.push(cur);cur=w}else cur=s}o.push(cur);return o};
const say=(who,mood,text)=>{const f=WHO[who],L=wrap(text);if(!f&&who)L[0]=`\\n<${NAME[who]}>`+L[0];if(L.length>4)throw 'dài quá '+text;return seq(c(101,f||'',f?Math.max(0,M.indexOf(mood||'ok')):0,0,2),L.map(l=>c(401,l)))};
const talk=(...L)=>seq(L.map(l=>typeof l=='string'?say(null,'',l):say(...l)));
const giua=t=>seq(c(101,'',0,2,1),c(401,t)); // chữ giữa màn hình đen
const ask=(who,mood,text,list,then=()=>[])=>seq(say(who,mood,text),c(102,list,-1,0,2,0),list.map((t,i)=>seq(c(402,i,t),ind(seq(then(i))),[{code:0,indent:1,parameters:[]}])),c(404));
const cong=(v,n=1)=>c(122,v,v,1,0,n),dat=(v,n)=>c(122,v,v,0,0,n),bat=n=>c(121,S(n),S(n),0),tat=n=>c(121,S(n),S(n),1),tuBat=ch=>c(123,ch,0);
const pick=(who,mood,text,key,list,then=()=>[])=>ask(who,mood,text,list.map(l=>l[0]),i=>{const[,pt,...re]=list[i];return seq(pt?cong(V[key]):[],talk(...re),then(i))});
const neu=(p,a,b)=>seq(c(111,...p),ind(seq(a)),[{code:0,indent:1,parameters:[]}],b?seq(c(411),ind(seq(b)),[{code:0,indent:1,parameters:[]}]):[],c(412));
const laBat=n=>[0,S(n),0],laTat=n=>[0,S(n),1],bien=(v,op,n)=>[1,v,0,n,{'==':0,'>=':1,'<=':2,'>':3,'<':4}[op]];
const doi=ms=>c(230,Math.max(1,Math.round(ms/16.7))),nhac=n=>c(241,{name:n,volume:90,pitch:100,pan:0}),tatNhac=(s=1)=>c(242,s),se=(n,pitch=100,volume=90)=>c(250,{name:n,volume,pitch,pan:0});
const pl=s=>c(356,s),muc=t=>pl(('MucTieu '+t).trim()),toi=()=>c(221),sang=()=>c(222),di=(map,x,y,d=0,f=0)=>c(201,0,map,x,y,{'':0,down:2,left:4,right:6,up:8,0:0}[d],f);
const hinh=(n,name,x=408,y=214)=>c(231,n,name,1,0,x,y,86,86,255,0),boHinh=n=>c(235,n),an=on=>c(211,on?0:1);
const RC={down:1,left:2,right:3,up:4},QC={down:16,left:17,right:18,up:19};
const route=(who,steps,wait=true)=>{const list=steps.map(([code,...parameters])=>({code,parameters,indent:null}));return seq(c(205,who,{list:[...list,{code:0}],repeat:false,skippable:true,wait}),list.map(x=>({code:505,indent:0,parameters:[x]})))};
const buoc=(who,dirs,speed=4,wait=true,end)=>route(who,[[29,speed],[37],...dirs.split(' ').map(d=>[RC[d]]),[38],...(end?[[QC[end]]]:[])],wait);
const quay=(who,d)=>route(who,[[QC[d]]],true);
const ME=-1;let ids={};const E=n=>ids[n]||1; // số thứ tự sự kiện theo tên, tính ở lượt dựng đầu
// ---------- sự kiện và bản đồ
const cond=(o={})=>({actorId:1,actorValid:false,itemId:1,itemValid:false,selfSwitchCh:o.self||'A',selfSwitchValid:!!o.self,switch1Id:o.sw?S(o.sw):1,switch1Valid:!!o.sw,switch2Id:o.sw2?S(o.sw2):1,switch2Valid:!!o.sw2,variableId:o.v?o.v[0]:1,variableValid:!!o.v,variableValue:o.v?o.v[1]:0});
const D4={down:2,left:4,right:6,up:8},TR={bam:0,cham:1,chamSuKien:2,tuChay:3,song:4};
const page=(o,list=[])=>({conditions:cond(o.khi),directionFix:!!o.yen,image:{tileId:0,characterName:o.anh||'',direction:D4[o.huong||'down'],pattern:1,characterIndex:0},list:[...seq(list),{code:0,indent:0,parameters:[]}],moveFrequency:3,moveRoute:{list:[{code:0,parameters:[]}],repeat:true,skippable:false,wait:false},moveSpeed:o.toc||4,moveType:0,priorityType:o.lop??1,stepAnime:!!o.nhip,through:!!o.xuyen,trigger:TR[o.kieu||'bam'],walkAnime:o.nhip!==undefined?true:!o.dungYen});
const ev=(name,x,y,...pages)=>({name,x,y,note:'',pages}),to=(name,x,y,w,h,...pages)=>({name,x,y,note:w*h>1?`<rong:${w}x${h}>`:'',pages});
const vat=(name,x,y,w,h,...L)=>to(name,x,y,w,h,page({},L)),muiTen=(name,x,y,khi)=>ev(name,x,y,...(khi?[page({lop:2,xuyen:1})]:[]),page({anh:'!$MuiTen',lop:2,xuyen:1,nhip:1,khi}));
const nhac_=n=>({name:n||'',pan:0,pitch:100,volume:90});
function map(id,name,w,h,o,make){let L=make();ids={};L.forEach((e,i)=>{if(ids[e.name])throw 'trùng '+e.name;ids[e.name]=i+1});L=make();
 const data=new Array(w*h*6).fill(0),chan=(x,y)=>y<(o.tuong??0)||(o.chan||[]).some(([a,b,c,d])=>x>=a&&y>=b&&x<a+c&&y<b+d);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){data[y*w+x]=chan(x,y)?1537:1536;if(o.rao===y)data[2*w*h+y*w+x]=1}
 const m={autoplayBgm:!!o.nhac,autoplayBgs:false,battleback1Name:'',battleback2Name:'',bgm:nhac_(o.nhac),bgs:nhac_(),disableDashing:!!o.diCham,displayName:'',encounterList:[],encounterStep:30,height:h,note:o.note||'',parallaxLoopX:false,parallaxLoopY:false,parallaxName:o.nen||'',parallaxShow:true,parallaxSx:0,parallaxSy:0,scrollType:0,specifyBattleback:false,tilesetId:1,width:w,data,events:[null,...L.map((e,i)=>({id:i+1,...e}))]};
 put(`data/Map${String(id).padStart(3,'0')}.json`,JSON.stringify(m).replace(/"events":\[null,/,'"events":[\nnull,').replace(/\},\{"id":/g,'},\n{"id":'));infos[id]={id,expanded:false,name,order:id,parentId:0,scrollX:0,scrollY:0}}
const infos=[null];
const mo=(...L)=>[page({kieu:'tuChay',lop:0},[pl('TuLuu'),...L,tuBat('A')]),page({lop:0,xuyen:1,khi:{self:'A'}})]; // chạy một lần khi vào bản đồ

const B4_=['Harris','Takeru','Jarvis','Molly'];
// nhắc lại khi vào thẳng chapter 2 hoặc 3
const NHAC2=()=>[talk('Nhắc lại Chapter 1 một chút.'),ask('astra','ok','Với Harris, Astra đã…',['khen cậu ấy không tiếc lời.','chọc cậu ấy là chính.'],i=>dat(V.har,i?0:3)),ask('astra','ok','Với Takeru, Astra đã…',['trêu cho cậu ấy đỏ tai.','chỉ nói chuyện bình thường.'],i=>dat(V.tak,i?0:3)),ask('astra','ok','2 giờ 14 sáng. Astra nhắn cho…',B4_,i=>dat(V.nhan,i+1)),toi(),an(0),c(322,1,'!$Astra_Nam',0,'Astra',0,''),di(7,1,4,'down')];
const NHAC3=()=>[talk('Nhắc lại Chapter 2 một chút.'),dat(V.har,1),dat(V.tak,1),dat(V.mol,1),ask('astra','ok','Đêm đó, Astra nhắn cho ai trước?',B4_,i=>{const L=[0,1,2,3].filter(k=>k!=i);return[dat(V.nhan,i+1),bat('Đã nhắn cho '+B4_[i]),ask('astra','ok','Rồi nhắn tiếp cho ai?',L.map(k=>B4_[k]),j=>[dat(V.nhan2,L[j]+1),bat('Đã nhắn cho '+B4_[L[j]])])]}),ask('astra','ok','Trong bốn người, Astra thân nhất với ai?',B4_,i=>dat([V.har,V.tak,V.jar,V.mol][i],3)),toi(),an(0),c(322,1,'$Astra_2',0,'Astra',0,''),di(15,4,7,'down')];
/* ==================== 1. MỞ ĐẦU ==================== */
map(1,'1. Mở đầu',17,13,{},()=>[ev('Lời nhắc trước khi vào game',0,0,page({kieu:'tuChay'},[giua('Game có yếu tố nhạy cảm, có thể không phù hợp với một số người chơi.'),c(102,['Mình sẵn sàng','Để hôm khác'],-1,0,2,2),c(402,0,'Mình sẵn sàng'),ind(seq(c(102,['Chapter 1','Chapter 2','Chapter 3'],-1,0,2,2),c(402,0,'Chapter 1'),ind(seq(an(0),di(2,4,7,'down'))),[{code:0,indent:1,parameters:[]}],c(402,1,'Chapter 2'),ind(seq(NHAC2())),[{code:0,indent:1,parameters:[]}],c(402,2,'Chapter 3'),ind(seq(NHAC3())),[{code:0,indent:1,parameters:[]}],c(404))),[{code:0,indent:1,parameters:[]}],c(402,1,'Để hôm khác'),ind(c(354)),[{code:0,indent:1,parameters:[]}],c(404)]))]);

/* ==================== 2. PHÒNG ASTRA, SÁNG ==================== */
const PHONG={tuong:3,chan:[[0,3,3,4],[6,3,4,2],[0,9,2,2]]};
map(2,'2. Phòng Astra (sáng)',10,11,{...PHONG,nen:'!PhongNgu_Sang',nhac:'BuoiSang'},()=>[
 ev('Mở cảnh',0,0,...mo(muc('Chuẩn bị đi học'),doi(500),talk('6 giờ 40 sáng.'))),
 vat('Bàn học, lịch, gương',6,3,4,2,ask(null,'','Xem gì đây?',['Cuốn lịch','Bàn học','Cái gương'],i=>[
  talk('Bảy vạch bút bạc.',['astra','down','…Bảy.']),
  talk('Blog vẫn mở. Một tấm ảnh bầu trời, 212 lượt thích.','Bình luận mới nhất: “ảnh đẹp, bạn là ai vậy?”','Ngăn kéo bàn hé ra một chút. Astra đẩy nó vào.'),
  [c(231,2,'Tranh_guong',0,0,0,0,100,100,255,0),doi(500),talk('Kẻ mắt từ hôm qua. Trông như cố ý.',['astra','ok','Cũng ngầu. Nếu đừng nhìn lâu quá.']),boHinh(2)]][i])),
 vat('Cửa sổ',4,1,2,2,talk('Trời sáng, gió nhẹ. Dưới đường có người dắt chó đi dạo.')),
 vat('Poster',0,1,4,2,talk('Poster một ban nhạc mà cả trường chỉ có Astra và Harris nghe.',['astra','smile','Harris bảo tháng sau sẽ chơi được đoạn solo.'],['astra','smile','Cậu ấy nói câu đó bốn tháng rồi.'])),
 vat('Giường',0,3,3,4,talk(['astra','down','Nằm thêm năm phút là thành năm tiếng mất.'])),
 vat('Kệ sách',0,9,2,2,talk('Truyện tranh, đĩa CD cũ, một quyển Molly cho mượn từ học kỳ trước.',['astra','worry','Phải trả cho Molly thôi.'])),
 to('Cửa phòng',4,10,2,1,page({kieu:'cham',lop:0},[talk(['astra','ok','Rồi.'],['astra','smile','…'],['astra','ok','Được rồi. Đi thôi.']),muc(''),di(3,1,5,'right')])),
 muiTen('Mũi tên ra cửa',5,10)]);

/* ==================== 3. HÀNH LANG ==================== */
map(3,'3. Hành lang',22,8,{tuong:3,chan:[[9,3,1,1],[15,3,2,1]],nen:'!HanhLang',nhac:'TruongHoc'},()=>{
 const noi=[talk(['girlA','','…cả đống khuyên như vậy mà cô cũng không nói gì.'],['girlB','','Suỵt.']),pick('girlA','','A, Astra! Khuyên xinh ghê nha.','',[['Cảm ơn.',0,['girlA','','Ừ, hợp với cậu lắm.']],['Muốn đeo thử không?',0,['girlA','','Ơ… thôi. Tai tớ dễ bị dị ứng.']],['(Gật đầu rồi đi tiếp)',0,['girlB','','…Thấy chưa.']]]),talk('Phía sau có tiếng cười.')];
 const sau=talk(['girlB','','Tụi mình đang nói chuyện bài tập ấy mà.']),tu=id=>c(355,`$gameSelfSwitches.setValue([this._mapId, ${id}, 'A'], true);`);
 const ban=(n,x,a,h)=>ev(n,x,4,page({anh:a,huong:h,yen:1},[noi,tu(E('Bạn cùng khối 1')),tu(E('Bạn cùng khối 2'))]),page({anh:a,huong:h,yen:1,khi:{self:'A'}},sau));
 return[ev('Mở cảnh',0,0,...mo(muc('Tới lớp ở cuối hành lang'))),
 ban('Bạn cùng khối 1',5,'$BanCungKhoi1','right'),ban('Bạn cùng khối 2',6,'$BanCungKhoi2','left'),
 vat('Tủ của Astra',4,0,2,3,talk('Tủ của Astra. Có một mẩu giấy ghi “kỳ”. Ai đó đã vẽ thêm vào cho thành một con mèo.',['astra','smile','Nét này quen.'])),
 vat('Bảng tin CLB Guitar',11,0,3,3,talk('CLB Guitar: đêm nhạc cuối tháng. Chữ HARRIS to gấp đôi những cái tên còn lại. Mép giấy còn dính bút dạ.')),
 vat('Chậu cây',9,3,1,1,talk('Chậu cây của trường. Đất khô, nhưng lá mới vẫn mọc.')),
 vat('Ghế dài',15,3,2,1,talk('Ghế dài. Có một vệt sữa đậu khô, tròn đúng bằng đáy hộp.')),
 ev('Bóng ở cửa sổ',16,1,page({lop:0,xuyen:1}),page({anh:'!$BongHanhLang',lop:0,xuyen:1,yen:1,khi:{sw:'Có bóng phi hành gia ở cửa sổ'}})),
 to('Chỗ nhìn thấy bóng',15,4,1,4,page({kieu:'cham',lop:0},[tatNhac(1),bat('Có bóng phi hành gia ở cửa sổ'),doi(1100),talk(['astra','panic','…']),tat('Có bóng phi hành gia ở cửa sổ'),doi(600),talk(['astra','down','…Trễ mất.']),nhac('TruongHoc'),tuBat('A')]),page({lop:0,xuyen:1,khi:{self:'A'}})),
 vat('Cửa lớp',19,2,2,1,[muc(''),di(4,11,4,'down')]),
 muiTen('Mũi tên vào lớp',20,1)]});

/* ==================== 4. LỚP HỌC ==================== */
const QUA='Lớp: đã qua cảnh Jarvis';
const GHE=[[2,6],[5,6],[8,6],[2,9],[5,9],[8,9],[10,6]],BANHOC=['Ai đó khắc một hình trái tim rồi gạch đi.','Hai quyển sách của Molly, kẹp đầy giấy nhớ, xếp thẳng với mép bàn.','Bàn của Harris: ba cái pick guitar, không có bút.','Một hộp sữa đậu còn lạnh, đặt trên bàn Astra.','Bàn trống.','Sổ vẽ của Jarvis. Cậu ấy đang canh.','Bàn trống.'];
map(4,'4. Lớp học',13,12,{tuong:3,chan:[[5,3,3,1],[12,3,1,1],...GHE.map(([x,y])=>[x,y,1,1])],nen:'!LopHoc',nhac:'TruongHoc'},()=>{
 const chao=n=>[bat('Lớp: đã chào '+n),cong(V.chao),neu(bien(V.chao,'>=',3),[muc('Lại chỗ Jarvis'),bat('Lớp: hiện mũi tên chỗ Jarvis')],[muc(`Chào mọi người (\\v[${V.chao}]/3)`)])];
 const nguoi=(n,x,y,huong,lan1,lan2,sau1,sau2)=>ev(n,x,y,page({anh:'$'+n,huong},[lan1,chao(n)]),page({anh:'$'+n,huong,khi:{sw:'Lớp: đã chào '+n}},lan2),page({anh:'$'+n,huong,khi:{sw:QUA}},[sau1,tuBat('A')]),page({anh:'$'+n,huong,khi:{sw:QUA,self:'A'}},sau2));
 const lon=[tat('Lớp: hiện mũi tên chỗ Jarvis'),muc(''),talk(['jarvis','cold','Astra. Xem này.'],'Một con chó nằm sát hàng rào. Hàng rào rất thấp.',['astra','ok','Sao nó không bước qua?'],['jarvis','cold','Tớ vừa đọc về cái này. “Learned helplessness”.'],['harris','ok','Tên ban nhạc hả?']),
  buoc(E('Takeru'),'down down right right right',5,false,'right'),buoc(E('Harris'),'right down down',5,true,'left'),doi(500),quay(E('Molly'),'down'),
  talk(['jarvis','cold','Người ta làm nó đau, ở chỗ nó không trốn được. Nhiều lần.'],['jarvis','cold','Xong rồi mở cửa.'],['jarvis','cold','Nó vẫn nằm yên.'],['harris','worry','…Trời, đang giờ ra chơi mà ông.'],['jarvis','cold','Dạo này cậu có ổn không?']),
  ask('astra','ok','(Trả lời đi.)',['~Ổn mà.','~Tớ ổn, thật đấy.','Không.']),
  tatNhac(1),doi(600),talk(['astra','blank','Không.']),doi(900),talk(['takeru','worry','…Astra?'],['harris','worry','Khoan. “Không” là sao?'],['takeru','panic','Từ bao giờ? Cậu có ngủ được không? Cậu ăn gì chưa?'],['harris','worry','Kể đi. Tụi tớ nghe nè.'],['astra','panic','…']),
  nhac('HoangSo'),pl('AnhMat'),nhac('TruongHoc'),
  talk(['astra','smile','Trời ơi, mặt mấy cậu kìa! Ý tớ là bài kiểm tra Toán.']),ask('astra','smile','(Nói thêm gì đó đi.)',['Tớ được ba điểm.','Ai cho tớ chép với.','Haha.']),
  talk(['harris','smile','Làm hết hồn! Toán thì tớ cũng không ổn từ năm lớp sáu.'],['takeru','worry','À… Toán. Tớ kèm cậu nhé.'],['harris','ok','Kèm tớ luôn đi. À mà đêm nhạc ấy…']),quay(E('Molly'),'left'),doi(500),talk(['astra','smile','Molly, cậu cũng đi chứ?'],['molly','cold','…'],['molly','ok','Sắp vào tiết rồi.']),doi(500),talk(['takeru','worry','…']),
  bat(QUA),muc('Nói thêm với mọi người, hoặc ra cửa để về')];
 return[ev('Mở cảnh',0,0,...mo(muc(`Chào mọi người (\\v[${V.chao}]/3)`),doi(400),talk('Giờ ra chơi.'))),
 nguoi('Harris',8,5,'down',[
  pick('harris','smile','Astra! Đúng lúc. Tớ vừa viết xong bài hay nhất thập kỷ.','har',[['Thập kỷ này á? Tớ tin.',1,['harris','smile','Thấy chưa! Cả trường này chỉ có cậu là có gu.']],['Tuần trước cậu cũng viết xong bài hay nhất thập kỷ.',0,['harris','ok','Đó là thập kỷ trước.']],['Có lời chưa, hay mới có tên cậu?',0,['harris','ok','Có tên tớ là coi như xong một nửa rồi.']]]),
  se('DanHarris'),doi(1700),
  pick('harris','ok','Sao? Nói thật đi, tớ chịu được.','har',[['Hay nhất trường luôn.',1,['harris','smile','Trường thôi hả? Thôi được, từ từ rồi lên.']],['Đoạn giữa bị hụt một nhịp.',0,['harris','ok','Hụt là cố ý. Nghệ thuật đó.'],'Harris viết lên cổ tay: “đoạn giữa”.'],['Ngón tay cậu dán ba miếng băng rồi kìa.',0,['harris','ok','Rockstar mà.'],['harris','worry','…'],['harris','ok','Nghe lại đoạn đầu không?']]]),
  pick('harris','ok','Đặt tên bài giùm tớ đi. Cậu chọn là tớ dùng thật.','har',[['“Bảy ngày”',0,['harris','ok','Nghe buồn mà hay. Bảy ngày gì vậy?'],['astra','smile','Nghe xuôi tai thôi.']],['“Mèo trên tủ sắt”',0,['harris','smile','Ha! Bài này phải có tiếng mèo thật.']],['“Harris vĩ đại”',1,['harris','smile','Cuối cùng cũng có người nói ra.']]],i=>dat(V.song,i))],
  talk(['harris','ok','Khoan, đừng làm phiền. Thiên tài đang tìm vần.']),
  pick('harris','ok','Đêm nhạc cuối tháng, cậu ngồi hàng đầu nha. Tớ để dành ghế rồi.','har',[['Tớ sẽ là người hét to nhất.',1,['harris','smile','Đó! Phải có người hiểu chuyện như vậy chứ.']],['Có ghế nào gần cửa không?',0,['harris','ok','Gần cửa thì chỉ nghe được tiếng trống thôi.'],['harris','worry','…Mà thôi, để tớ xem.']],['Để xem đã.',0,['harris','ok','“Để xem đã” là “có” nói chậm. Chốt nha.']]]),
  talk(['harris','worry','Mà này. Có gì thì cứ gọi. Tớ thức khuya lắm.'])),
 nguoi('Takeru',3,6,'right',[
  pick('takeru','worry','A, Astra. Chào. Hôm nay… trời hôm nay… có trời.','tak',[['Trời đẹp vậy mà cậu nhìn đi đâu thế?',1,['takeru','panic','Tớ nhìn… tớ nhìn trời mà.'],'Takeru quay ra cửa sổ.'],['Ừ. Trời thì ngày nào cũng có.',0,['takeru','ok','Ừ nhỉ. May ghê.']],['Cậu tập câu đó bao lâu rồi?',0,['takeru','worry','Từ… từ cổng trường.']]]),
  pick('takeru','ok','À, có ai để sữa đậu trên bàn cậu ấy. Tớ không biết ai. Tớ chỉ thấy vậy thôi.','tak',[['Người đó nhớ đúng vị tớ thích. Để ý kỹ ghê.',1,['takeru','smile','Chắc… chắc người ta nhớ lâu.'],['takeru','worry','Cậu… cậu uống đi kẻo hết lạnh.']],['Cảm ơn cậu nhé, Takeru.',0,['takeru','smile','Tớ đâu có… à. Ừ. Không có gì.']],['Chắc ai đó để nhầm.',0,['takeru','down','Ừ… chắc vậy. Nhưng mà, cậu cứ uống đi.']]]),
  talk('Trên bàn Takeru là một quyển thiên văn, mở ở trang có hành tinh màu xanh.',['takeru','ok','Cái này toàn nước. Cách mình hơn một trăm năm ánh sáng.']),
  pick('takeru','ok','Không có đất liền luôn.','tak',[['Nếu đi được thì cậu rủ ai?',1,['takeru','panic','Tàu… tàu chắc chỉ có hai chỗ.'],['astra','smile','Tớ có hỏi mấy chỗ đâu.']],['Ở đó thở bằng gì?',0,['takeru','smile','Thật ra là không thở được. Áp suất, nhiệt độ, với cả… à. Xin lỗi. Tớ nói nhiều quá.']],['Nghe yên tĩnh nhỉ.',0,['takeru','ok','Ừ.'],['takeru','worry','…']]])],
  talk(['takeru','ok','Hành tinh này quay một vòng mất ba mươi ba ngày. Một tháng chỉ có một buổi sáng.']),
  pick('takeru','worry','Tớ không hỏi gì đâu. Chỉ là hộp sữa đậu, cậu nhớ uống nhé.','tak',[['Uống chung không? Có hai ống hút mà.',1,['takeru','panic','Hai… à. Ừ. Hai ống hút.'],['takeru','smile','…']],['Tớ uống rồi. Ngon lắm.',0,['takeru','smile','Vậy à. Vậy thì tốt.']],['Để mai.',0,['takeru','ok','Ừ. Mai cũng được. Hạn tới thứ Năm.']]]),
  talk(['takeru','worry','Cậu… về cẩn thận nhé.'])),
 nguoi('Molly',5,7,'up',[
  pick('molly','ok','Chào cậu. Khuyên mới à?','mol',[['Cái này tớ đeo từ hè rồi.',0,['molly','ok','Vậy à. Ai cũng khen ha.']],['Cậu đeo thử không? Hợp với cậu đó.',1,['molly','worry','Tớ á?'],['molly','smile','…'],['molly','cold','Thôi. Người ta nhìn.']],['Ừ, mới.',0,['molly','ok','Hè cậu cũng nói là mới.']]]),
  pick('astra','ok','(Molly giữ một ngón tay ở trang đang đọc.)','mol',[['Cậu đang đọc gì thế?',1,['molly','ok','Chuyện một cô gái không ai nhớ tên.'],['astra','ok','Cuối cùng có ai nhớ không?'],['molly','smile','Cậu là người đầu tiên hỏi khúc cuối đó.'],['molly','ok','Tớ không kể đâu.']],['Quyển sách mượn cậu, mai tớ trả nhé.',0,['molly','ok','Không vội đâu. Tớ cũng quên mất rồi.'],['molly','ok','Trang 41 có giấy nhớ, đừng làm rơi.']],['Cậu lúc nào cũng đọc ha. Giỏi ghê.',0,['molly','ok','Ừm.'],['molly','cold','Giỏi gì đâu.']]])],
  talk(['molly','ok','Ừm. Tớ đọc nốt chương này đã.']),
  pick('molly','ok','Cậu đỡ chưa?','mol',[['Đỡ gì cơ?',0,['molly','ok','Toán ấy.']],['Ừ. Cảm ơn cậu đã hỏi.',1,['molly','ok','…Không có gì.'],['molly','worry','…'],['molly','ok','Cậu che mất đèn rồi.']],['Lúc nãy cậu thấy ồn hả?',0,['molly','cold','Tớ nói gì đâu.']]]),
  talk('Molly lật sang trang khác. Rồi lật lại.')),
 ev('Jarvis',8,8,page({anh:'$Jarvis',yen:1},[pick('astra','ok','(Jarvis đang vẽ dở.)','jar',[['(Đứng xem, không nói gì)',1,'Một lúc sau, quyển sổ nhích qua một chút.'],['Vẽ gì thế?',0,['jarvis','cold','Chưa biết.']],['Vẽ tớ đi.',0,['jarvis','cold','Cậu không ngồi yên được đâu.'],['jarvis','ok','…Để hôm khác.']]]),tuBat('A')]),
  page({anh:'$Jarvis',yen:1,khi:{self:'A'}},talk('Jarvis vẫn đang vẽ.')),page({anh:'$Jarvis',yen:1,khi:{v:[V.chao,3]}},lon),page({anh:'$Jarvis',yen:1,khi:{sw:QUA}},talk(['jarvis','cold','…Toán hả.'],['astra','smile','Toán.'],['jarvis','cold','Ừ.']))),
 ...GHE.map(([x,y],i)=>vat('Bàn học '+(i+1),x,y,1,1,talk(BANHOC[i]))),
 vat('Bảng',3,0,7,3,talk('Trên bảng còn nguyên đồ thị của tiết trước.')),vat('Bàn giáo viên',5,3,3,1,talk('Bàn giáo viên. Một chồng bài kiểm tra úp mặt xuống.')),
 ev('Cửa ra về',12,4,page({lop:0,xuyen:1}),page({kieu:'cham',lop:0,khi:{sw:QUA}},[talk('Bốn tiết học trôi qua.'),muc(''),di(5,5,9,'up')])),
 muiTen('Mũi tên chỗ Jarvis',8,7,{sw:'Lớp: hiện mũi tên chỗ Jarvis'}),muiTen('Mũi tên ra cửa',12,4,{sw:QUA})]});

/* ==================== 5. PHÒNG ASTRA, ĐÊM ==================== */
const LEN='Đêm: được lên giường',BONG='Có bóng phi hành gia ở cửa sổ';
map(5,'5. Phòng Astra (đêm)',10,11,{...PHONG,nen:'!PhongNgu_Dem',nhac:'BanDem',diCham:1},()=>{
 const xong=n=>neu(laTat(n),[bat(n),cong(V.dem),neu(bien(V.dem,'>=',2),[muc('Lại gần giường'),bat(LEN)])]);
 return[ev('Mở cảnh',0,0,...mo(c(231,1,'BongToi_PhongNgu',0,0,0,0,100,100,255,0),muc('Về nhà'),doi(500),talk('11 giờ đêm.'))),
 vat('Bàn học, lịch, gương',6,3,4,2,ask(null,'','Xem gì đây?',['Cuốn lịch','Bàn học','Cái gương'],i=>[
  [talk('Bảy vạch. Còn một tiếng nữa là tám.','Cây bút bạc nằm ngay đó.'),xong('Đêm: đã xem lịch')],
  [talk('Nhóm chat “4 người và 1 con mèo”.',['harris','smile','“ai làm toán chưa cho xin tinh thần”'],['takeru','worry','“Astra về nhà chưa? Cậu về tới thì nhắn một chữ thôi cũng được.”']),ask('astra','down','(Gõ gì đó đi.)',['“tớ về rồi”','“tớ về rồi :)))”','~“thật ra hôm nay tớ không đùa”']),talk('Đã gửi.','Hai giây sau, Takeru thả tim.'),xong('Đêm: đã nhắn tin')],
  talk(['astra','blank','…'],['astra','blank','Hôm nay làm tốt lắm.'])][i])),
 vat('Cửa sổ',4,1,2,2,[tatNhac(1),bat(BONG),doi(900),talk(['astra','worry','Cậu lại tới à.']),tat(BONG),doi(500),nhac('BanDem'),xong('Đêm: đã ra cửa sổ')]),
 ev('Bóng ở cửa sổ',4,1,page({lop:0,xuyen:1}),page({anh:'!$BongCuaSo',lop:0,xuyen:1,yen:1,khi:{sw:BONG}})),
 vat('Poster',0,1,4,2,talk('Trên poster, ban nhạc vẫn đang gào. Không có tiếng.')),vat('Kệ sách',0,9,2,2,talk('Quyển sách của Molly vẫn ở đó.')),
 vat('Cửa phòng',4,10,2,1,talk('Ngoài phòng khách chỉ có tiếng tủ lạnh.')),
 to('Giường',0,3,3,4,page({},talk(['astra','down','Chưa muốn nằm xuống.'])),page({khi:{sw:LEN}},[
  muc(''),tat(LEN),pl('DiToi 3 4'),c(322,1,'!$Astra_Nam',0,'Astra',0,''),di(5,1,4,'down',2),doi(900),talk(['astra','down','Tối nay ồn quá.']),tatNhac(2),doi(1600),talk(['astra','blank','…']),
  c(322,1,'$Astra',0,'Astra',0,''),di(5,3,4,'right',2),doi(500),pl('DiToi 6 5'),quay(ME,'up'),doi(700),se('KeoNganKeo'),hinh(2,'NganKeo'),doi(1800),
  talk('Con dao rọc giấy nằm dưới cùng.'),ask('astra','blank','…',['~Đóng ngăn kéo lại.','~Nhắn cho ai đó.','…']),doi(300),toi(),doi(900),boHinh(2),
  [0,1,2].map(i=>[pl(`TiengDong tách ${42+i*8} ${46+i%2*4}`),se('Tach'),doi(620)]),doi(2400),
  an(1),c(231,2,'Tranh_san',0,0,0,0,100,100,255,0),sang(),doi(900),talk(['astra','down','…'],['astra','down','Bảy.'],['astra','down','Được có bảy.']),
  toi(),boHinh(2),boHinh(1),doi(600),[0,1,2].map(i=>[pl(`TiengDong cốc ${38+i*11} ${30-i%2*5}`),se('GoCua'),doi(440)]),doi(760),an(0),di(6,8,24,'up')])),
 muiTen('Mũi tên chỗ giường',1,4,{sw:LEN})]});

/* ==================== 6. BIỂN TRONG MƠ ==================== */
const DU='Mơ: đủ bảy vạch',CHO='Mơ: phi hành gia chờ ở hàng rào',DA='Mơ: đã qua hàng rào';
const VACH=[[4,22,'Ngày một. Mưa cả ngày, có một con ốc sên bò qua cửa sổ.'],[12,23,'Ngày hai. Có ăn sáng.'],[2,18,'Ngày ba. Harris chơi sai nốt, cả bọn cười đến đau bụng.'],[14,19,'Ngày bốn.'],[7,17,'Ngày năm. Con mèo trên tủ có thêm râu.'],[11,16,'Ngày sáu. Molly để dành một chỗ cạnh cửa sổ trong thư viện.'],[3,25,'Ngày bảy. Một hộp sữa đậu còn lạnh.']];
map(6,'6. Biển trong mơ',17,28,{tuong:8,chan:[[13,21,1,1]],rao:13,nen:'!Bien',nhac:'Bien',note:'<phanChieu>\n<rung>',diCham:1},()=>[
 ev('Mở cảnh',0,0,...mo(doi(300),sang(),talk('Nước chỉ sâu tới mắt cá chân.',['astra','panic','…Đây là đâu?'],['astro','','… rè … rè … nghe rõ không? Tốt.'],['astro','','Cậu làm rơi bảy thứ.']),muc(`Nhặt lại các vạch bút (\\v[${V.vach}]/7)`))),
 ev('Phi hành gia',8,21,page({anh:'$PhiHanhGia'},talk(['astro','','… rè … cậu làm rơi mấy thứ.'])),
  page({anh:'$PhiHanhGia',khi:{sw:DU}},[talk(['astra','down','Mấy vạch này… không tính nữa đâu.'],['astro','','… rè … có ốc sên không?'],['astra','ok','Hả?'],['astro','','Ngày một.'],['astra','ok','…Có. Nó bò qua cửa sổ.'],['astro','','Vậy là có ngày một.']),
   pick('astra','ok','(Nói gì đây?)','',[['Cậu là ai?',0,['astro','','… rè … rè …'],['astra','worry','Tớ nghe không rõ.']],['Sáng nay ở hành lang là cậu à?',0,['astro','','Cậu đi nhanh quá.']],['(Không nói gì)',0,['astro','','…'],['astro','','Ừ.']]]),
   muc('Đi theo'),buoc(0,'right '+'up '.repeat(7).trim(),5,true,'down'),bat(CHO)]),
  page({anh:'$PhiHanhGia',khi:{sw:CHO}},talk(['astro','','… rè … thấp mà.'])),page({anh:'$PhiHanhGia',khi:{sw:DA}},talk(['astro','','Cái đó không phải gọi tớ.']))),
 to('Hàng rào',0,13,17,1,page({},talk('Hàng rào chỉ cao tới đầu gối.',['astra','down','…'])),
  page({khi:{sw:CHO}},[muc(''),talk('Hàng rào chỉ cao tới đầu gối.'),buoc(E('Phi hành gia'),'up up',3,true,'down'),talk(['astro','','Không được thì ngồi đây một lúc.']),doi(700),buoc(ME,'up up',3),bat(DA),tat(CHO),talk(['astra','panic','…Ơ.']),doi(400),buoc(E('Con chó'),'up up',5,true,'right'),c(231,2,'Tranh_bien',0,0,0,0,100,100,255,0),doi(4200),boHinh(2),muc('Có gì đó sáng ở phía chân trời')]),
  page({khi:{sw:DA}},talk(['astra','ok','…Thấp thật.']))),
 ev('Con chó',6,14,page({anh:'!$Cho_Nam',yen:1},talk('Con chó nằm sát hàng rào, mắt mở.')),page({anh:'!$Cho',huong:'right',yen:1,khi:{sw:DA}},talk('Nó vẫy đuôi, nước bắn tung toé.'))),
 ev('Điện thoại sáng',8,9,page({lop:0,xuyen:1}),page({anh:'!$DienThoai',nhip:1,khi:{sw:DA}},[muc(''),talk('Màn hình vẫn sáng. Con trỏ vẫn nhấp nháy.',['astra','down','…'],['astro','','… rè … đang sáng kìa.']),c(117,1)])),
 ...VACH.map(([x,y,t],i)=>ev('Vạch ngày '+(i+1),x,y,page({anh:'!$VachBut',kieu:'cham',lop:0,nhip:1},[tuBat('A'),cong(V.vach),se('NhatVach',80+i*10),muc(`Nhặt lại các vạch bút (\\v[${V.vach}]/7)`),talk(t),i==3?talk(['astra','down','…']):[],neu(bien(V.vach,'>=',7),[muc('Nói chuyện với phi hành gia'),bat(DU)])]),page({lop:0,xuyen:1,khi:{self:'A'}}))),
 ev('Bàn học chìm',13,21,page({anh:'!$BanChim'},talk('Một cái bàn học, chìm một nửa. Trên mặt bàn có hình trái tim đã bị gạch đi. Nét gạch đang nhoè dần.'))),
 muiTen('Mũi tên chỗ hàng rào',9,13,{sw:CHO}),muiTen('Mũi tên chỗ điện thoại',8,8,{sw:DA})]);
infos.forEach(m=>{if(m)m.expanded=false});

/* ==================== CHAPTER 2 VÀ 3: CÔNG CỤ ==================== */
const B4=['Harris','Takeru','Jarvis','Molly'],W4=['harris','takeru','jarvis','molly'],K4=['har','tak','jar','mol'];
const NHAN=w=>'Đã nhắn cho '+w,co=w=>laBat(NHAN(w)),mini=s=>pl('Mini '+s),tang=(n,name)=>c(231,n,name,0,0,0,0,100,100,255,0),bo=()=>[1,2,3].map(boHinh);
const mat=(a='$Astra_2')=>c(322,1,a,0,'Astra',0,''),than=(k,n=2)=>bien(V[k],'>=',n),doiAnh=(who,a)=>route(who,[[41,a,0]]);
const theo=(v,f)=>[1,2,3,4].map(i=>neu(bien(v,'==',i),seq(f(i,B4[i-1],W4[i-1])))),knocks=()=>[[0,1,2].map(i=>[pl(`TiengDong cốc ${38+i*11} ${30-i%2*5}`),se('GoCua'),doi(440)]),doi(260)];
const toiDem=()=>tang(1,'BongToi_PhongNgu');
const DO=['','!$Do_Dan','!$Do_MocKhoa','!$Do_Tranh','!$Do_Sach'];
const mon=(i,x,y,f,o={})=>ev('Món quà '+i,x,y,page({lop:0,xuyen:1}),...[1,2,3,4].map(k=>page({anh:o.boDan&&k==1?'':DO[k],lop:o.boDan&&k==1?0:1,nhip:k==2?1:undefined,khi:{v:[i==1?V.nhan:V.nhan2,k]}},f(k,W4[k-1]))));
const het=(n,L,ten,...toi_)=>[toi(),bo(),doi(300),giua('Hết Chapter '+n),L.map(giua),muc(''),c(102,[ten,'Về màn hình chính'],-1,0,2,2),c(402,0,ten),ind(seq(toi_)),[{code:0,indent:1,parameters:[]}],c(402,1,'Về màn hình chính'),ind(c(354)),[{code:0,indent:1,parameters:[]}],c(404)];
const DEM={...PHONG,nhac:'BanDem',diCham:1},BONGE=()=>ev('Bóng ở cửa sổ',4,1,page({lop:0,xuyen:1}),page({anh:'!$BongCuaSo',lop:0,xuyen:1,yen:1,khi:{sw:BONG}}));
const ban_=(ten,...L)=>vat('Bàn học, lịch, gương',6,3,4,2,ask(null,'','Xem gì đây?',L.map(l=>l[0]),i=>L[i][1]));
// nhân vật chỉ có mặt khi công tắc bật (co=true) hoặc tắt
const khach=(n,a,x,y,h,sw,list)=>ev(n,x,y,page({lop:0,xuyen:1}),page({anh:a,huong:h,yen:1,khi:{sw}},list));

/* ==================== 7. PHÒNG ASTRA, 2 GIỜ SÁNG ==================== */
map(7,'7. Phòng Astra (2 giờ sáng)',10,11,{...DEM,nen:'!PhongNgu_Dem_2'},()=>[BONGE(),
 ev('Mở cảnh',0,0,...mo(muc(''),toiDem(),tang(2,'Tranh_nem'),sang(),doi(3200),boHinh(2),doi(300),mini('chat1'),doi(700),tatNhac(1),bat(BONG),doi(1500),tat(BONG),nhac('BanDem'),doi(500),talk('2 giờ 31.','Màn hình chưa tắt.'),mini('chat2'),
  [1,2,3,4].map(i=>[neu(bien(V.nhan,'==',i),bat(NHAN(B4[i-1]))),neu(bien(V.nhan2,'==',i),bat(NHAN(B4[i-1])))]),talk(['astra','down','…'],['astra','ok','Ngủ thôi.']),
  neu(co('Jarvis'),[tatNhac(1),toi(),giua('3 giờ sáng.'),sang(),mini('bagio'),hinh(2,'HoDen'),doi(4200),boHinh(2),doi(400)]),toi(),bo(),mat(),di(8,4,7,'down')))]);

/* ==================== 8. PHÒNG ASTRA, SÁNG HÔM SAU ==================== */
const NGHI='Ngày 2: đã nghĩ về quyển sách',MANG='Ngày 2: mang theo quyển sách';
map(8,'8. Phòng Astra (sáng hôm sau)',10,11,{...PHONG,nen:'!PhongNgu_Sang_2',nhac:'BuoiSang'},()=>{
 const sach=()=>[ask('astra','ok','(Quyển sách mượn của Molly.)',['Bỏ vào cặp','Để lại trên kệ'],i=>i?[tat(MANG),talk('Quyển sách nằm lại chỗ cũ.')]:[bat(MANG),talk('Cặp nặng thêm một chút.')]),bat(NGHI)];
 return[ev('Mở cảnh',0,0,...mo(bo(),sang(),muc('Đi học'),talk('6 giờ 40 sáng.'))),
 ban_('',['Cuốn lịch',talk('Lịch đã lật sang trang mới. Chưa có vạch nào.')],['Bàn học',talk('Blog có một bình luận mới. “dạo này bạn không đăng ảnh bầu trời nữa à?”','Ngăn kéo dán hai lớp băng keo.')],['Cái gương',talk(['astra','ok','Kẻ mắt đậm lên là được.'],'Astra kéo tay áo xuống. Rồi kéo thêm chút nữa.')]),
 vat('Cửa sổ',4,1,2,2,talk('Trên kính chỉ có bụi.',['astra','worry','…'])),vat('Poster',0,1,4,2,talk('Một góc poster bong ra. Astra ấn nó lại. Nó lại bong ra.')),vat('Giường',0,3,3,4,talk('Chăn vẫn còn ấm.')),
 vat('Kệ sách',0,9,2,2,neu(co('Molly'),sach(),talk('Quyển sách của Molly vẫn ở đó.'))),
 to('Cửa phòng',4,10,2,1,page({kieu:'cham',lop:0},[neu(co('Molly'),neu(laTat(NGHI),sach())),talk('Trên bồn rửa có một cái bát, một đôi đũa, một hộp băng cá nhân mở nắp.',['astra','ok','Con đi đây.'],'Tiếng tủ lạnh.'),muc(''),di(9,1,5,'right')])),muiTen('Mũi tên ra cửa',5,10)]});

/* ==================== 9. HÀNH LANG, NGÀY 2 ==================== */
const KM=NHAN('Molly'),KJ=NHAN('Jarvis'),KH=NHAN('Harris'),KT=NHAN('Takeru');
const thoang=(n,a,x,y,h,list)=>ev(n,x,y,page({anh:a,huong:h,yen:1},list),page({lop:0,xuyen:1,khi:{sw:KM}})); // có mặt khi KHÔNG nhắn Molly
const vung=(n,x,list)=>to(n,x,3,1,5,page({lop:0,xuyen:1}),page({kieu:'cham',lop:0,khi:{sw:KM}},[tuBat('A'),list]),page({lop:0,xuyen:1,khi:{self:'A'}}));
map(9,'9. Hành lang (ngày 2)',22,8,{tuong:3,chan:[[9,3,1,1],[15,3,2,1]],nen:'!HanhLang',nhac:'TruongHoc'},()=>{
 const g=()=>talk(['girlA','','Chào Astra.'],['girlB','','Ê, mày làm bài Sử chưa?']),D=(n,a,x,y,h,t)=>khach(n,a,x,y,h,KM,talk(['girlA','',t]));
 return[ev('Mở cảnh',0,0,...mo(muc('Tới lớp'))),
 vat('Tủ của Astra',4,0,2,3,neu(co('Jarvis'),talk('Con mèo trên tủ hôm nay có thêm một cái vòng tròn quanh đầu. Mực còn ướt.'),talk('Con mèo trên tủ vẫn ở đó. Ai đó đã gỡ mất chữ “kỳ”, chỉ chừa lại con mèo.'))),
 vat('Bảng tin CLB Guitar',11,0,3,3,talk('Đêm nhạc cuối tháng. Có người đã khoanh tròn hàng ghế đầu bằng bút dạ.')),vat('Chậu cây',9,3,1,1,talk('Hôm nay đất ướt. Có người vừa tưới.')),vat('Ghế dài',15,3,2,1,talk('Ghế dài. Trống.')),
 vat('Cửa lớp',19,2,2,1,[muc(''),di(10,11,4,'down')]),muiTen('Mũi tên vào lớp',20,1),
 thoang('Bạn 1','$Ban1',11,5,'right',g()),thoang('Bạn 2','$Ban2',12,5,'left',g()),thoang('Bạn 3','$Ban3',18,5,'up',talk(['girlA','','Cho hỏi, có thấy thẻ học sinh của mình rơi đâu không?'],['astra','ok','Không thấy.'],['girlA','','Chết rồi.'])),
 D('Đám đông A1','$Ban1',5,4,'right','Ủa, chào Astra.'),D('Đám đông A2','$Ban2',6,4,'down','Trời hôm nay mát ghê.'),D('Đám đông A3','$Ban3',5,6,'up','Tao đi lấy nước đây.'),D('Đám đông A4','$Ban4',6,5,'left','…Căng tin mở chưa nhỉ?'),
 D('Đám đông B1','$Ban5',10,4,'down','Mai có kiểm tra Sử không mày?'),D('Đám đông B2','$Ban6',11,4,'down','Mai Chủ nhật mà.'),D('Đám đông B3','$Ban7',10,5,'up','Ờ. Chủ nhật.'),D('Đám đông B4','$Ban8',11,6,'up','Giày mới hả? Đẹp đó.'),
 D('Đám đông C1','$Ban8',18,4,'right','…'),D('Đám đông C2','$Ban4',19,4,'left','Vào lớp thôi.'),D('Đám đông C3','$Ban9',20,4,'left','Chuông reo chưa vậy?'),D('Đám đông C4','$Ban6',19,5,'up','…'),
 vung('Chỗ đám đông A né',3,[buoc(E('Đám đông A1'),'up',4,false,'down'),buoc(E('Đám đông A2'),'up',4,false,'down'),buoc(E('Đám đông A3'),'down',4,false,'up'),buoc(E('Đám đông A4'),'down down',4,true,'up')]),
 vung('Chỗ đám đông B né',8,[[1,2,3,4].map(i=>quay(E('Đám đông B'+i),'left')),doi(900),talk(['girlA','','…Mai có kiểm tra Sử không mày?'],['girlB','','Mai Chủ nhật mà.']),buoc(E('Đám đông B1'),'up',4,false,'down'),buoc(E('Đám đông B2'),'up',4,false,'down'),buoc(E('Đám đông B3'),'down down',4,false,'up'),buoc(E('Đám đông B4'),'down',4,true,'up')]),
 vung('Chỗ đám đông C né',15,[[1,2,3,4].map(i=>quay(E('Đám đông C'+i),'left')),doi(600),buoc(E('Đám đông C1'),'down down down',4,false,'left'),buoc(E('Đám đông C2'),'down down down',4,false,'left'),buoc(E('Đám đông C3'),'right',4,false,'left'),buoc(E('Đám đông C4'),'left left down',4,true,'right')])]});

/* ==================== 10. LỚP HỌC, NGÀY 2 ==================== */
const XH='Lớp 2: xong Harris',XT='Lớp 2: xong Takeru',XM='Lớp 2: xong Molly',XJ='Lớp 2: xong Jarvis',DAN='Lớp 2: cây đàn nằm dưới đất',CO2='Lớp 2: cô giáo chạy vào',DU4='Lớp 2: đã nói với cả bốn',V2='Harris đã chạy mất';
map(10,'10. Lớp học (ngày 2)',13,12,{tuong:3,chan:[[5,3,3,1],[12,3,1,1],...GHE.map(([x,y])=>[x,y,1,1])],nen:'!LopHoc_2',nhac:'TruongHoc'},()=>{
 const xong=s=>[bat(s),cong(V.xem),neu(bien(V.xem,'>=',4),[muc('Về chỗ ngồi'),bat(DU4)],muc(`Nói chuyện với mọi người (\\v[${V.xem}]/4)`))];
 const ng=(n,x,y,h,l1,l2,...them)=>ev(n,x,y,page({anh:'$'+n,huong:h},l1),page({anh:'$'+n,huong:h,khi:{sw:'Lớp 2: xong '+n}},l2),...them);
 const ms=['Hình trái tim vẫn bị gạch. Ai đó vừa khắc lại một hình mới, nhỏ hơn.','Sách của Molly, xếp thẳng với mép bàn.','Bàn của Harris. Trên mặt bàn có vết băng keo cá nhân.',0,'Bàn của Takeru. Bút chì xếp theo độ dài.','Vụn tẩy của Jarvis, gom thành một ngọn núi nhỏ.','Bàn trống.'];
 const harris=neu(co('Harris'),[
  neu(than('har'),talk(['harris','smile','Khán giả số một tới rồi! Đứng đây, chỗ này nghe hay nhất.'],['harris','ok','Hôm qua nói rồi nha. Có tớ là khỏi lo.']),talk(['harris','ok','À, tối qua tớ ngủ quên mất. Sorry nha.'],['harris','smile','Mà thôi, nghe cái này đã.'])),
  pl('DiToi 6 4'),quay(ME,'right'),route(0,[[35],[41,'$Harris_Dan',0],[QC.left]]),talk(['harris','smile','“Playing God”. Polyphia. Ai chơi được bài này thì khỏi cần đi học nữa.'],['takeru','worry','Cậu… có xin phép cô chưa?'],['harris','ok','Nghệ thuật không xin phép.']),
  tatNhac(1),doi(400),se('DanHarris2'),doi(3200),talk(['harris','ok','…Đoạn đó tớ cố ý.']),se('DanHarris3'),doi(2000),
  pick('harris','worry','…','har',[['(Vỗ tay)',1,'Bộp. Bộp. Bộp.',['harris','smile','Cảm ơn, cảm ơn. Ngồi xuống đi mọi người.']],['Chậm lại một chút thử coi.',0,['harris','ok','Chậm thì ai chẳng chơi được.'],['harris','worry','…']],['(Cắn môi để khỏi cười)',0,['harris','cold','…'],['harris','ok','Loa hôm nay bị sao ấy.']]]),
  bat(CO2),talk(['teacher','','HARRIS!']),nhac('HoangSo'),buoc(E('Cô giáo'),'left down '+'left '.repeat(10)+'down down down '+'right '.repeat(10)+'up',5,false),doi(260),
  route(0,[[41,'$Harris',0]]),bat(DAN),muc('“Giờ này mà mở loa!”'),talk(['harris','panic','Thôi chết.']),muc('“Tôi đã nhắc em bao nhiêu lần rồi!”'),buoc(0,'left '.repeat(7)+'down down down '+'right '.repeat(10)+'up up up up',5,true,'left'),
  talk(['harris','panic','Astra! Cầm đàn về hộ tớ nha! Đừng để nó ngủ dưới đất!']),muc('“Đứng lại!”'),buoc(0,'right',5),route(0,[[39]]),doi(900),buoc(E('Cô giáo'),'up up up right',5),route(E('Cô giáo'),[[39]]),doi(500),nhac('TruongHoc'),
  talk('Tiếng chân xa dần ở cuối hành lang.'),neu(laTat(XM),talk(['molly','cold','…Ồn thật.'])),talk(['takeru','ok','Cậu ấy chạy giỏi hơn chơi.']),muc('Cầm cây guitar'),bat(V2)],
  [talk(['harris','ok','Tối qua tớ tập tới hai giờ sáng. Mở loa hết cỡ luôn.'],['astra','ok','Không ai la hả?'],['harris','smile','Không ai la.']),
   pick('harris','ok','Sướng không?','har',[['Nhà cậu thích thật.',0,['harris','ok','Ừ. Rộng lắm.']],['Hôm nào cho tớ qua nghe với.',1,['harris','smile','Thật hả? Để tớ dọn. Khỏi cần báo trước.']],['Hai giờ sáng mà hàng xóm cũng không la à?',0,['harris','ok','…Chắc họ quen rồi.'],'Harris bấm một hợp âm, không gảy.']]),xong(XH)]);
 const takeru=[talk('Một tờ giấy rơi ra khỏi vở Takeru.','“1. Thời tiết. 2. Sữa đậu. 3. Đừng nói về thời tiết nữa.”',['takeru','panic','Đó là… bài tập. Môn… môn nói.']),
  pick('takeru','worry','Cậu đọc hết chưa?','tak',[['Mục ba cậu làm tốt hơn rồi đó.',0,['takeru','smile','Thật hả? Hôm nay tớ chưa nói chữ “trời” lần nào.'],['takeru','worry','…Vừa nói mất rồi.']],['Với tớ thì cậu khỏi cần danh sách.',1,['takeru','panic','…'],['takeru','smile','Vậy tớ… tớ giữ lại làm kỷ niệm.']],['Chưa, tớ chỉ thấy số thôi.',0,['takeru','smile','À. May quá.']]]),xong(XT)];
 const molly=neu(co('Molly'),[
  neu(laBat(MANG),talk(['astra','ok','Sách của cậu nè. Xin lỗi, tớ giữ lâu quá.'],['molly','smile','Thôi, cậu giữ luôn đi. Tớ tặng cậu.']),talk(['astra','worry','Quyển sách… tớ để quên ở nhà rồi.'],['molly','smile','Không sao. Cậu giữ luôn đi. Tớ tặng cậu.'])),
  pick('molly','ok','Dù gì cậu cũng cầm nó lâu hơn tớ rồi.','mol',[['Cậu thích quyển này lắm mà.',1,['molly','cold','…'],['molly','smile','Tớ thuộc rồi.']],['Hôm nay hành lang đông ghê.',0,['molly','ok','Thế à? Tớ đọc sách nên không để ý.']],['Hôm qua… cái ảnh chụp màn hình…',0,['molly','smile','Máy tớ hay bị vậy mà.']]]),xong(XM)],
  [talk('Báo tường tháng này có một bài thơ ngắn. Bên dưới ghi: “Mollie, lớp 11A3”.',['astra','ok','Ủa, in sai tên cậu rồi.'],['molly','ok','Ừm. In xong mới thấy.']),
   pick('molly','ok','Không sao đâu, cũng gần đúng.','mol',[['Để tớ đi nói với ban báo.',1,['molly','worry','Đừng.'],['molly','ok','…Cậu nói thì họ sửa liền đó. Nên đừng.']],['Bài thơ hay mà.',0,['molly','ok','Cậu đọc rồi hả?'],['astra','worry','Ờ… đang đọc.'],['molly','smile','Có bốn câu thôi.']],['Viết tay thêm vào là được.',0,['molly','ok','Viết rồi. Sáng nay ai lau mất.']]]),xong(XM)]);
 const jarvis=neu(co('Jarvis'),[tatNhac(1),mini('sotay'),nhac('TruongHoc'),
  pick('astra','worry','(…)','jar',[['Tối qua cậu gửi tớ…',0,['jarvis','cold','Ừ.']],['Cậu vẽ lúc ba giờ sáng à?',0,['jarvis','cold','Lúc đó yên.']],['Sao cậu ta lại bị kẹt?',1,['jarvis','cold','Cậu thấy là kẹt à.']]]),
  talk(['astra','ok','Vì sao cậu vẽ cái đó?'],['jarvis','cold','Vì nghệ thuật thôi.'],'Cậu ấy rút một tờ giấy từ cuối sổ ra, đẩy qua bàn.'),hinh(2,'HoDen'),doi(300),talk(['jarvis','ok','Cầm đi. Tớ nhớ rồi.']),boHinh(2),xong(XJ)],
  [talk('Jarvis đang vẽ cả lớp. Trong tranh ai cũng quay lưng.',['astra','ok','Sao không vẽ mặt?'],['jarvis','cold','Quay mặt lại là người ta bắt đầu diễn.']),
   pick('jarvis','ok','…','jar',[['Tớ ngồi đâu trong này?',0,'Jarvis chỉ vào một chỗ trống.',['jarvis','ok','Chưa vẽ. Khó.']],['(Kéo ghế ngồi xuống cạnh cậu ấy)',1,'Jarvis đặt một cây bút chì sang phía Astra.'],['Harris quay lưng mà vẫn thấy ồn.',0,['jarvis','ok','…Ừ.']]]),xong(XJ)]);
 const tang_=[pl('DiToi 7 7'),quay(ME,'left'),buoc(E('Takeru'),'down right right right up',4,true,'right'),talk(['takeru','worry','Astra. Cậu… cậu ngủ được không?'],['takeru','worry','Cậu mặc áo dài tay à. Hôm nay nóng.'],['astra','ok','Tớ lạnh.'],['takeru','worry','…Ừ.']),
  neu(than('tak'),say('takeru','worry','Tớ định nhắn thêm mà sợ làm cậu thức.'),say('takeru','worry','Hôm qua tớ nói hơi dở. Xin lỗi cậu.')),
  pick('takeru','worry','Tối qua cậu… ngủ được chứ?','tak',[['Được. Nhờ nói chuyện với cậu đó.',1,['takeru','smile','Nhờ… tớ á.']],['Được vài tiếng.',0,['takeru','worry','Vài là ba hay là năm?'],['takeru','ok','…Ba cũng được. Ba là có ngủ.']],['Cậu thức à? Mắt thâm kìa.',0,['takeru','panic','Không! Cái này là… bóng của gọng kính.']]]),
  neu(than('tak',3),talk(['takeru','ok','Hôm trước cậu hỏi nếu đi được thì tớ rủ ai.'],['takeru','worry','Tớ có câu trả lời rồi. Nhưng mà… nhưng mà sắp vào tiết rồi.']),neu(than('tak'),talk(['takeru','ok','Phòng tư vấn mở tới năm giờ. Tớ chỉ nói vậy thôi. Tớ không có ép.']),talk(['takeru','ok','Hôm nay căng tin có cháo. Ăn cháo thì… dễ ăn.']))),
  tatNhac(1),doi(500),talk('Takeru chìa tay ra. Trong lòng bàn tay là một chiếc móc khoá.'),hinh(2,'MocKhoa'),se('Ting',90),doi(300),neu(than('tak'),talk(['takeru','worry','Tớ đi ngang qua thấy nó. Rồi đi ngang lại. Bốn lần.']),talk(['takeru','worry','Cái này… tớ thấy hợp với cậu. Với chìa khoá của cậu.'])),boHinh(2),
  quay(E('Harris'),'down'),quay(E('Molly'),'right'),quay(E('Jarvis'),'up'),doi(1300),talk(['harris','smile','Ồ…'],['takeru','panic','Chỉ là móc khoá thôi.'],['molly','cold','Dễ thương ghê.']),ask('astra','ok','(Cả lớp đang nhìn.)',['Cảm ơn cậu.','Tớ móc vào cặp luôn nè.','…Đẹp ghê.']),talk(['takeru','smile','Ừ.']),nhac('TruongHoc'),
  buoc(E('Takeru'),'down left left left up',4,true,'right'),quay(E('Molly'),'up'),xong(XT)];
 return[ev('Mở cảnh',0,0,...mo(dat(V.xem,0),muc(`Nói chuyện với mọi người (\\v[${V.xem}]/4)`),
   neu(co('Molly'),[doi(500),[1,2,3,4].map(i=>quay(E('Đám đông '+i),'right')),doi(800),buoc(E('Đám đông 1'),'right down down down down down',4,false,'right'),buoc(E('Đám đông 2'),'right down down down down down',4,false,'left'),buoc(E('Đám đông 3'),'down down down down',4,false,'right'),buoc(E('Đám đông 4'),'right right down down down down',4,true,'left')]),neu(co('Takeru'),tang_))),
 ng('Harris',8,5,'down',harris,neu(than('har'),talk(['harris','ok','Đêm nhạc đừng ngồi chỗ khác nha. Chỗ cậu là ở trước mặt tớ.']),talk(['harris','ok','Còn hai tuần nữa. Dư sức.'],'Trên cổ tay cậu ấy vẫn còn chữ “đoạn giữa”.')),page({lop:0,xuyen:1,khi:{sw:V2}})),
 ng('Takeru',3,7,'right',takeru,neu(co('Takeru'),talk(['takeru','ok','Cái đó… để trong tối thì thích hơn.'],'Cậu ấy nói xong thì cúi xuống xếp lại mấy cây bút chì.'),talk(['takeru','ok','Tớ viết thêm mục bốn rồi. Mục bốn là nghe.']))),
 ng('Molly',5,7,'up',molly,neu(co('Molly'),talk('Molly đang đọc một quyển khác.'),talk('Molly cắt tờ báo tường ra, kẹp vào sách. Cắt rất thẳng.'))),
 ng('Jarvis',8,10,'up',jarvis,neu(co('Jarvis'),talk('Jarvis đã lật sang một trang trắng.'),talk('Jarvis tẩy thêm một người nữa.'))),
 ev('Cô giáo',12,4,page({lop:0,xuyen:1}),page({anh:'$CoGiao',huong:'left',xuyen:1,khi:{sw:CO2}}),page({lop:0,xuyen:1,khi:{sw:V2}})),
 ev('Cây đàn',8,5,page({lop:0,xuyen:1}),page({anh:'!$Do_Dan',lop:0,xuyen:1,khi:{sw:DAN}}),page({anh:'!$Do_Dan',khi:{sw:V2}},[tuBat('A'),mat('$Astra_2_Dan'),se('DanHarris',60),talk('Cây đàn nặng hơn vẻ ngoài.'),xong(XH)]),page({lop:0,xuyen:1,khi:{self:'A'}})),
 ev('Cái ampli',9,4,page({lop:0,xuyen:1}),page({anh:'!$Do_Ampli',khi:{sw:KH}},talk('Cái ampli. Núm âm lượng dán băng keo đen ở vạch số 10.'))),
 ...[['$Ban5',9,5,'right','Ê, trưa nay ăn gì?'],['$Ban1',10,5,'down','Mình đang tính đi vệ sinh.'],['$Ban2',10,7,'up','Chào cậu nha.'],['$Ban7',9,7,'up','…Ừ thì, trời đẹp.']].map(([a,x,y,h,t],i)=>khach('Đám đông '+(i+1),a,x,y,h,KM,talk(['girlA','',t]))),
 ...GHE.map(([x,y],i)=>i==3?ev('Bàn của Astra',x,y,page({},talk('Bàn của Astra.')),page({khi:{sw:DU4}},[muc(''),talk('Chuông reo.'),di(11,2,10,'up')])):vat('Bàn học '+(i+1),x,y,1,1,talk(ms[i]))),
 vat('Bảng',3,0,7,3,talk('Ai đó vẽ một cái mặt cười ở góc bảng. Người khác đã xoá mất cái miệng.')),vat('Bàn giáo viên',5,3,3,1,talk('Bàn giáo viên.')),
 ev('Mũi tên chỗ cây đàn',8,4,page({lop:0,xuyen:1}),page({anh:'!$MuiTen',lop:2,xuyen:1,nhip:1,khi:{sw:V2}}),page({lop:0,xuyen:1,khi:{sw:XH}})),muiTen('Mũi tên chỗ ngồi',2,8,{sw:DU4})]});

/* ==================== 11. GIỜ HỌC ==================== */
map(11,'11. Giờ học',13,12,{tuong:3,chan:GHE.map(([x,y])=>[x,y,1,1]),nen:'!LopHoc_2',nhac:'TruongHoc'},()=>[
 ev('Cô giáo',8,3,page({anh:'$CoGiao',yen:1})),ev('Molly',5,7,page({anh:'$Molly',huong:'up',yen:1})),ev('Takeru',5,10,page({anh:'$Takeru',huong:'up',yen:1})),ev('Jarvis',8,10,page({anh:'$Jarvis',huong:'up',yen:1})),ev('Harris',8,7,page({anh:'$Harris',huong:'up',yen:1}),page({lop:0,xuyen:1,khi:{sw:KH}})),
 khach('Bạn 1','$Ban1',10,7,'left',KM,[]),khach('Bạn 2','$Ban5',11,8,'left',KM,[]),ev('Bóng ở cửa sổ',1,1,page({lop:0,xuyen:1}),page({anh:'!$BongHanhLang',lop:0,xuyen:1,yen:1,khi:{sw:BONG}})),
 ev('Mở cảnh',0,0,...mo(mat(),muc(''),doi(400),talk(['teacher','','Ngôi sao trong hình này cách chúng ta hai trăm năm ánh sáng.'],['teacher','','Nghĩa là tối nay, cái các em nhìn thấy là nó của hai trăm năm trước.'],['takeru','ok','Vậy… lỡ nó tắt rồi thì sao ạ?'],['teacher','','Thì mình vẫn thấy nó sáng.']),
  ask('astra','ok','(Còn hai mươi phút nữa.)',['Chép bài','Nhìn ra cửa sổ','Vẽ bậy bên lề vở'],i=>[talk('Astra chép đúng một câu.'),[quay(ME,'left'),tatNhac(1),bat(BONG),doi(1500),tat(BONG),doi(400),quay(ME,'up')],talk('Một vòng tròn. Astra tô đen nó lại.')][i]),toi(),giua('Hết tiết.'),di(12,5,9,'up')))]);

/* ==================== 12. PHÒNG ASTRA, TỐI (ĐỒ ĐƯỢC TẶNG) ==================== */
const TOI_='Tối: phi hành gia gõ cửa sổ';
map(12,'12. Phòng Astra (đồ được tặng)',10,11,{...DEM,nen:'!PhongNgu_Dem_2'},()=>{
 const chu=(k,w)=>k==4?neu(laBat(MANG),talk('Quyển sách của Molly.'),talk('Quyển sách của Molly, vẫn ở trên kệ từ hôm trước. Giờ nó là của Astra.')):talk({harris:'Cây đàn được dựng vào tường. Nó không ngủ dưới đất.',takeru:'Chiếc móc khoá.',jarvis:'Tờ giấy vẫn còn mùi chì.'}[w]);
 const xem=i=>(k,w)=>[neu(laTat('Tối: đã xem món '+i),chu(k,w)),mini('qua '+i),neu(laTat('Tối: đã xem món '+i),[bat('Tối: đã xem món '+i),neu(laBat('Tối: đã xem món '+(3-i)),[tatNhac(1),doi(500),muc(''),knocks(),bat(BONG),bat(TOI_),quay(ME,'up'),doi(700)],muc('Xem món còn lại'))])];
 return[ev('Mở cảnh',0,0,...mo(toiDem(),sang(),muc('Xem lại đồ được tặng'),talk('7 giờ tối.'))),mon(1,3,7,xem(1)),mon(2,7,7,xem(2)),BONGE(),
 ban_('',['Cuốn lịch',talk('Chưa có vạch nào.')],['Bàn học',talk('Nhóm chat có 46 tin chưa đọc. 31 tin là của Harris.')],['Cái gương',talk(['astra','ok','…Chào.'])]),
 vat('Poster',0,1,4,2,talk('Góc poster lại bong ra.')),vat('Giường',0,3,3,4,talk(['astra','ok','Chưa buồn ngủ.'])),vat('Kệ sách',0,9,2,2,talk('Kệ sách.')),vat('Cửa phòng',4,10,2,1,talk('Ngoài phòng khách tối om.')),
 to('Cửa sổ',4,1,2,2,page({},talk('Cửa sổ. Trên kính chỉ có bụi.')),page({khi:{sw:TOI_}},[tat(TOI_),se('LenTieng'),doi(900),talk(['astra','worry','…'],['astro','','… rè … tớ có mang theo cái này.']),nhac('ManHinhChinh'),mini('domu'),talk(['astra','ok','Sao lại có cỡ của tớ?'],['astro','','Có lâu rồi.']),
  tang(2,'Tranh_mu'),tatNhac(1),[0,1].map(()=>[se('GoCua',50,40),doi(900),se('GoCua',60,30),doi(900)]),talk(['astra','worry','Trong này nghe ồn ghê.'],['astro','','Cậu đang thở đó.']),ask('astro','','…',['Nắm tay']),toi(),boHinh(2),tat(BONG),mini('bay'),bo(),c(322,1,'!$Astra_Nam',0,'Astra',0,''),di(14,1,4,'down')])),
 muiTen('Mũi tên chỗ cửa sổ',5,2,{sw:TOI_})]});

/* ==================== 13. CHUYỆN CỦA BA ==================== */
const NHO='Đã nhớ ra chuyện của ba';
map(13,'13. Chuyện của ba',10,11,{tuong:3,chan:[[0,3,3,4]],nen:'!PhongBe',nhac:'ChuyenCuaBa'},()=>[
 ev('Bé Astra',1,4,page({anh:'!$Be_Nam',yen:1})),ev('Ba',3,5,page({anh:'$Ba',huong:'left',toc:3}),page({lop:0,xuyen:1,khi:{self:'A'}})),
 ev('Mở cảnh',0,0,...mo(an(1),tang(1,'Den_PhongBe'),muc(''),sang(),doi(700),knocks(),talk(['kid','smile','Ai đó?'],['dad','','Phi hành gia đây. Cho tôi hạ cánh nhờ.'],['kid','smile','Hôm nay hạ cánh ở đâu?'],['dad','','Để xem bản đồ nào… À. Hành tinh socola.']),
  hinh(2,'CoTich_1'),talk(['dad','','Ở đó núi là socola. Mưa cũng là socola. Người ta ra đường không mang dù, mang bánh mì.'],['kid','smile','Để chấm!'],['dad','','Để chấm.']),
  hinh(2,'CoTich_2'),talk(['dad','','Phi hành gia chèo thuyền bánh quy qua sông. Tới giữa sông thì đói bụng.'],['kid','panic','Đừng ăn thuyền!'],['dad','','Ăn mất một nửa rồi.']),
  hinh(2,'CoTich_3'),talk(['kid','smile','Rồi sao nữa?'],['dad','','Thì vừa bơi vừa uống.']),
  hinh(2,'CoTich_4'),talk(['dad','','Trước khi về, phi hành gia bẻ một miếng núi, gói lại, bỏ vào túi áo.'],['kid','ok','Để ăn dọc đường hả ba?'],['dad','','Không. Ở nhà có người đang đợi.']),
  boHinh(2),doi(500),talk(['kid','ok','Nó có chảy mất không?'],['dad','','Có. Vẫn phải mang về.'],['kid','smile','Vậy mang về cho con nha.'],['dad','','Ừ. Cho con.']),
  tatNhac(1),se('ChuongDienThoai'),doi(1100),se('ChuongDienThoai'),doi(1000),quay(E('Ba'),'down'),doi(900),talk(['dad','','Ba nghe điện thoại một chút.'],['kid','worry','Còn hành tinh đồ chơi nữa mà.'],['dad','','Mai. Mai ba kể tiếp.']),
  buoc(E('Ba'),'right down down down down',3),c(355,`$gameSelfSwitches.setValue([this._mapId, ${E('Ba')}, 'A'], true);`),tang(1,'Toi_PhongBe'),se('GoCua',80),doi(1700),knocks(),doi(1900),bat(NHO),toi(),bo(),an(0),di(14,5,9,'up')))]);

/* ==================== 14. PHÒNG ASTRA, GẦN SÁNG ==================== */
map(14,'14. Phòng Astra (gần sáng)',10,11,{...DEM,nhac:'',nen:'!PhongNgu_Dem_2'},()=>{
 const cu=k=>talk({1:'Cây đàn dựa vào tường.',2:'Nó vẫn còn sáng mờ mờ.',4:'Quyển sách của Molly.',3:'Bức tranh của Jarvis.'}[k]);
 return[ev('Mở cảnh',0,0,page({kieu:'tuChay',lop:0},[pl('TuLuu'),toiDem(),muc(''),sang(),doi(900),se('Ting',50),mat(),di(14,3,4,'up',2),talk(['astra','panic','…!']),doi(700),quay(ME,'down'),doi(700),talk('4 giờ 12.',['astra','panic','…'],['astra','down','…']),nhac('BanDem'),muc('Áo khoác'),tuBat('A')]),page({lop:0,xuyen:1,khi:{self:'A'}}),
   page({kieu:'tuChay',lop:0,khi:{sw:NHO}},[pl('TuLuu'),toiDem(),nhac('BanDem'),sang(),doi(900),talk(['astra','down','…']),muc('Cuốn lịch'),tuBat('B')]),page({lop:0,xuyen:1,khi:{self:'B'}})),
 ev('Áo khoác',5,8,page({anh:'!$Do_AoKhoac'},[muc(''),talk('Trong túi áo khoác có một tờ giấy bạc, gấp nhỏ.'),mini('giaybac'),toi(),bo(),di(13,4,6,'down')]),page({anh:'!$Do_AoKhoac',khi:{sw:NHO}},talk('Tờ giấy bạc đã gấp lại như cũ.'))),
 mon(1,3,7,cu),mon(2,7,7,cu),
 ban_('',['Cuốn lịch',neu(laBat(NHO),[muc(''),talk('Cây bút bạc nằm dưới sàn. Astra nhặt nó lên.'),c(284,'!PhongNgu_Dem_3',false,false,0,0),se('NhatVach',130),doi(1600),het(2,['Trên lịch có một vạch.',`Astra đã nhắn cho \\TEN[${V.nhan}] và \\TEN[${V.nhan2}].`],'Sang Chapter 3',mat(),di(15,4,7,'down'))],talk('Chưa có vạch nào.'))],['Bàn học',talk('Băng keo trên ngăn kéo vẫn còn nguyên.')],['Cái gương',talk(['astra','ok','…'])]),
 vat('Cửa sổ',4,1,2,2,talk('Cửa sổ đóng. Chốt cài bên trong.')),vat('Poster',0,1,4,2,talk('Góc poster bong hẳn ra rồi.')),vat('Giường',0,3,3,4,talk(['astra','ok','Lát nữa.'])),vat('Kệ sách',0,9,2,2,talk('Kệ sách.')),vat('Cửa phòng',4,10,2,1,talk('Ngoài phòng khách chỉ có tiếng tủ lạnh.')),
 muiTen('Mũi tên',7,2,{sw:NHO})]});

/* ==================== CHAPTER 3 ==================== */
/* ==================== 15. SÁNG THỨ NĂM ==================== */
const THU='Thứ Năm: đã lấy thư',CAT='Thứ Năm: đã cất thư';
map(15,'15. Phòng Astra (sáng thứ Năm)',10,11,{...PHONG,nen:'!PhongNgu_Sang_3',nhac:'BuoiSang'},()=>{
 const q=i=>(k,w)=>[talk({1:'Cây đàn vẫn dựa vào tường.',2:'Ban ngày nó chỉ là một miếng nhựa màu xanh.',4:'Quyển sách của Molly.',3:'Bức tranh của Jarvis.'}[k]),mini('qua '+i)];
 return[ev('Mở cảnh',0,0,...mo(bo(),sang(),muc('Đi học'),talk('Thứ Năm.'),se('Rung'),doi(700),se('Rung'),doi(700),talk('Điện thoại rung. Bốn lần liền.'),mini('moi'))),mon(1,3,7,q(1)),mon(2,7,7,q(2)),
 ban_('',['Cuốn lịch',talk('Bốn vạch.')],['Máy tính',talk('Harris gửi thêm mười một tin nữa. Tin nào cũng là giờ diễn.')],['Ngăn kéo',neu(laBat(THU),neu(laTat(CAT),[muc(''),talk('Hai lớp băng keo. Astra bóc một bên ra.'),mini('cat'),bat(CAT),muc('Đi học')],talk('Hai lớp băng keo.')),talk('Hai lớp băng keo.'))],['Cái gương',talk(['astra','ok','Chỉ là một ngày thôi.'],['astra','blank','…'],['astra','ok','Ừ.'])]),
 vat('Cửa sổ',4,1,2,2,talk('Trời sáng. Dưới đường có người dắt chó.')),vat('Poster',0,1,4,2,talk('Góc poster được dán lại bằng băng keo trong.')),vat('Giường',0,3,3,4,talk('Chăn gấp làm tư.')),vat('Kệ sách',0,9,2,2,talk('Kệ sách.')),
 to('Cửa phòng',4,10,2,1,page({kieu:'cham',lop:0},[toi(),giua('Hòm thư dưới cầu thang.'),tatNhac(1),bat(THU),di(15,5,9,'up',2),sang(),mini('thu'),nhac('BuoiSang'),muc('Cất phong bì vào ngăn kéo')]),page({kieu:'cham',lop:0,khi:{sw:THU}},[talk(['astra','down','Cất đi đã.']),buoc(ME,'up')]),
  page({kieu:'cham',lop:0,khi:{sw:CAT}},[neu(co('Harris'),[talk('Astra đeo cây đàn lên vai.'),mat('$Astra_2_Dan')]),muc(''),di(16,1,5,'right')])),
 ev('Mũi tên ra cửa',5,10,page({anh:'!$MuiTen',lop:2,xuyen:1,nhip:1}),page({lop:0,xuyen:1,khi:{sw:THU}}),page({anh:'!$MuiTen',lop:2,xuyen:1,nhip:1,khi:{sw:CAT}})),ev('Mũi tên chỗ ngăn kéo',7,2,page({lop:0,xuyen:1}),page({anh:'!$MuiTen',lop:2,xuyen:1,nhip:1,khi:{sw:THU}}),page({lop:0,xuyen:1,khi:{sw:CAT}}))]});

/* ==================== 16. HÀNH LANG ĐẦY POSTER ==================== */
const GAP='Thứ Năm: đã gặp Takeru';
map(16,'16. Hành lang (poster của Harris)',22,8,{tuong:3,chan:[[9,3,1,1],[15,3,2,1]],nen:'!HanhLang_3',nhac:'TruongHoc'},()=>{
 const b=(n,a,x,y,co_,khong)=>ev(n,x,y,page({anh:a,huong:'up',yen:1},talk(['girlA','',khong])),page({anh:a,huong:'down',yen:1,khi:{sw:KM}},talk(['girlA','',co_])));
 const nhin=(n,x,L)=>vung(n,x,[L.map(()=>[se('Ting'),doi(260)]),doi(500),L.map(k=>quay(E(k),'left')),doi(900),L.map(k=>quay(E(k),'down')),doi(300)]);
 return[ev('Mở cảnh',0,0,...mo(muc('Tới lớp'))),
 vat('Poster lớn',0,0,4,3,talk('HARRIS. THỨ SÁU. 7 GIỜ.','Ở dưới, chữ nhỏ: “một mình”.')),vat('Tủ của Astra',4,0,2,3,neu(co('Jarvis'),talk('Con mèo trên tủ giờ ngồi một mình. Cái vòng tròn quanh đầu đã được tô đen.'),talk('Con mèo trên tủ có thêm một cây guitar.'))),vat('Bảng tin',11,0,3,3,talk('Tờ poster này dán đè lên tờ poster khác. Cả hai đều là Harris.')),vat('Chậu cây',9,3,1,1,talk('Lá mới đã to bằng lá cũ.')),vat('Ghế dài',15,3,2,1,talk('Ghế dài. Trống.')),
 b('Bạn 1','$Ban1',4,6,'Chào Astra.','Mai Astra ngồi hàng đầu hả? Sướng nha.'),b('Bạn 2','$Ban4',5,6,'…Wifi trường chán ghê.','Ê, chụp chung tấm poster không?'),b('Bạn 3','$Ban5',10,4,'Mai có đi không mày?','Nghe nói ổng sẽ chơi bài tự viết.'),khach('Bạn 4','$Ban9',11,4,'down',KM,talk(['girlA','','Chắc có.'])),
 nhin('Chỗ điện thoại kêu 1',3,['Bạn 1','Bạn 2']),nhin('Chỗ điện thoại kêu 2',8,['Bạn 3','Bạn 4']),
 ev('Takeru',14,5,page({anh:'$Takeru',huong:'up',yen:1},[
  neu(co('Molly'),[quay(0,'up'),mini('mayTakeru'),quay(0,'left'),talk(['takeru','panic','A!'],['astra','ok','Gì đó?'],['takeru','worry','Quảng cáo. Dạo này nhiều… nhiều quảng cáo lắm.'],['astra','ok','Chặn đi.'],['takeru','worry','Tớ đang chặn.'])],talk(['takeru','smile','Chào cậu. Hôm nay cậu tới sớm bốn phút.'],['astra','ok','Cậu đếm à?'],['takeru','panic','Không! Tại… đồng hồ trường to quá.'])),
  neu(co('Takeru'),talk('Takeru đưa ra một hộp sữa đậu.',['astra','ok','Trong túi cậu còn một hộp nữa kìa.'],['takeru','worry','Cái đó… cái đó cũng của cậu. À không. Của tớ. Tớ uống.'],['takeru','smile','…'])),
  pick('takeru','ok','Đêm nhạc ấy. Cậu có tới không?','tak',[['Có. Cậu ngồi cạnh tớ nha.',1,['takeru','panic','Cạnh…'],['takeru','smile','Ừ. Cạnh.']],['Chắc tớ đứng gần cửa.',0,['takeru','ok','Gần cửa thì… tớ cũng đứng được.']],['Ồn quá thì tớ về.',0,['takeru','ok','Vậy tớ về cùng.'],['takeru','panic','Nếu cùng đường!']]]),muc('Tới lớp'),bat(GAP)]),page({anh:'$Takeru',yen:1,khi:{sw:GAP}},talk(['takeru','ok','Mai… bảy giờ. Tớ tới lúc sáu giờ.']))),
 to('Cửa lớp',19,2,2,1,page({},talk('Takeru đang đứng một mình ở giữa hành lang.')),page({khi:{sw:GAP}},[muc(''),di(17,11,4,'down')])),
 ev('Mũi tên chỗ Takeru',14,4,page({anh:'!$MuiTen',lop:2,xuyen:1,nhip:1}),page({lop:0,xuyen:1,khi:{sw:GAP}})),muiTen('Mũi tên vào lớp',20,1,{sw:GAP})]});

/* ==================== 17. LỚP HỌC: VÉ MỜI ==================== */
const HV='Thứ Năm: Harris vào lớp';
map(17,'17. Lớp học (vé mời)',13,12,{tuong:3,chan:[[5,3,3,1],[12,3,1,1],...GHE.map(([x,y])=>[x,y,1,1])],nen:'!LopHoc_3',nhac:'TruongHoc'},()=>[
 ev('Mở cảnh',0,0,...mo(muc('Về chỗ ngồi'))),
 ev('Molly',5,7,page({anh:'$Molly',huong:'up',yen:1},[talk(['molly','ok','Chào cậu.']),neu(co('Molly'),talk(['molly','smile','Hôm nay cậu vui ha.']),talk(['molly','smile','Cậu chưa uống nước à? Môi khô kìa.']))])),ev('Takeru',5,10,page({anh:'$Takeru',huong:'up',yen:1},talk(['takeru','smile','Cậu… vào lớp rồi.'],['takeru','panic','Ý tớ là chào cậu.']))),ev('Jarvis',8,10,page({anh:'$Jarvis',huong:'up',yen:1},talk('Jarvis ngẩng lên, nhìn một lúc, rồi cúi xuống vẽ tiếp.'))),
 ev('Harris',11,4,page({lop:0,xuyen:1}),page({anh:'$Harris',xuyen:1,khi:{sw:HV}})),
 ev('Chỗ của Astra',2,9,page({},[muc(''),pl('DiToi 2 10'),quay(ME,'up'),talk('Hết tiết bốn.'),bat(HV),nhac('BuoiSang'),doi(300),talk(['harris','smile','Không ai được về! Đứng lại hết!']),buoc(E('Harris'),'down left left left left left left left left down down down down',5,true,'left'),
  buoc(E('Takeru'),'left',4,false,'up'),buoc(E('Molly'),'left down',4,false,'left'),buoc(E('Jarvis'),'down left left left',4,true,'left'),
  neu(co('Harris'),[talk(['harris','smile','Trước hết. Đàn của tớ.']),mat(),doiAnh(E('Harris'),'$Harris_Dan'),se('DanHarris',80),talk(['harris','ok','Dây số 1 chùng rồi. Cậu gảy à?'],['astra','ok','Gảy thử.'],['harris','ok','Để tớ căng lại. Dây cũ rồi, hơi giòn.'])]),
  talk(['harris','smile','Mai. Bảy giờ tối. Hội trường. Tớ.'],['takeru','ok','Sáng nay cậu nhắn rồi mà…'],['harris','ok','Nhắn là báo. Đây mới là mời.'],'Harris đặt bốn tấm vé lên bàn Astra. Hàng đầu.',['molly','ok','Bài có lời cậu đang viết đó hả?'],['harris','ok','Bỏ lời rồi. Hát thì người ta nhìn miệng.'],['harris','smile','Solo. Sáu phút. Không nghỉ.'],['jarvis','cold','Sáu phút.'],['harris','smile','Sáu phút.'],
   'Ba đầu ngón tay trái của cậu ấy quấn băng cá nhân.',['takeru','worry','Cậu… hay là tối nay nghỉ tay một hôm?'],['harris','ok','Nghỉ thì ai chơi?']),
  pick('harris','ok','Sao? Khán giả số một nói gì đi.','har',[['Tớ sẽ ngồi đúng hàng đầu.',1,['harris','smile','Đương nhiên. Ghế đó tên cậu mà.']],['Tay cậu ổn không?',0,['harris','smile','Nhìn ngầu mà.'],['astra','ok','Tớ hỏi có ổn không.'],['harris','ok','…Nhìn ngầu mà.']],['Nếu dở thì tớ về sớm nha.',0,['harris','ok','Dở? Từ đó nghĩa là gì?'],['harris','worry','…Cậu đùa đúng không?']]]),
  neu(co('Molly'),talk(['molly','smile','Tớ giữ chỗ cho cậu nhé. Như mọi khi.']),talk(['molly','smile','Tớ bán vé ở cửa. Nên chắc tớ vào sau.'])),neu(co('Jarvis'),talk(['jarvis','cold','Phông tớ vẽ. Gần xong.']),talk(['jarvis','cold','Tớ vẽ phông.'])),talk(['takeru','ok','Tớ… tớ lo ghế ngồi.'],['harris','smile','Thấy chưa. Cả đội luôn. Mai gặp!']),
  buoc(E('Harris'),'right',4),buoc(E('Harris'),'up up up up right right right right right right right right up',5),route(E('Harris'),[[39]]),doi(400),talk('Trên mỗi tấm vé, tên HARRIS được tô đậm bằng tay.'),toi(),giua('Hôm sau.'),giua('5 giờ chiều.'),di(18,11,10,'up')])),
 ...GHE.filter((_,i)=>i!=3).map(([x,y],i)=>vat('Bàn học '+(i+1),x,y,1,1,[])),
 vat('Bảng',3,0,6,3,talk('Bài hôm qua chưa ai lau.')),vat('Poster',9,0,2,3,talk('Poster của Harris dán đè lên góc bảng.')),vat('Bàn giáo viên',5,3,3,1,talk('Bàn giáo viên.')),
 ev('Mũi tên chỗ ngồi',2,8,page({anh:'!$MuiTen',lop:2,xuyen:1,nhip:1}),page({lop:0,xuyen:1,khi:{sw:HV}}))]);

/* ==================== 18. HẬU TRƯỜNG ==================== */
const GIUP='Hậu trường: đã giúp một người',HT={tuong:3,nen:'!HauTruong'};
const gap=n=>'Hậu trường: đã hỏi '+n,dang=i=>bien(V.giup,'==',i),ghe=(t,t2)=>[6,7,8,9].map((x,i)=>ev('Ghế '+(i+1),x,9,page({anh:'!$Do_Ghe',yen:1},t)));
map(18,'18. Hậu trường',15,11,{...HT,nhac:'TruongHoc'},()=>{
 const nho=(i,w,text,...viec)=>ask(w,'ok',text,['Để tớ giúp.','Lát tớ quay lại.'],k=>k?[]:[viec,dat(V.giup,i),cong(V[K4[i-1]]),bat(GIUP),muc('Vào chỗ ngồi')]);
 const ng=(i,x,y,h,a,dau,nho_,sau)=>ev(B4[i-1],x,y,page({anh:a,huong:h,yen:1},[neu(laTat(gap(B4[i-1])),[bat(gap(B4[i-1])),dau]),nho_]),page({anh:a,huong:h,yen:1,khi:{sw:GIUP}},sau));
 return[ev('Mở cảnh',0,0,...mo(bo(),sang(),dat(V.giup,0),muc('Giúp một người chuẩn bị'))),
 ng(1,3,5,'down','$Harris_Dan',[talk(['harris','ok','Hai trăm người. Hai trăm luôn đó. Hôm qua tớ nói một trăm đúng không? Hai trăm.']),neu(co('Harris'),neu(than('har'),talk(['harris','smile','Mà tớ chỉ chơi cho một người nghe thôi. Biết ai không?'],['astra','smile','Ai?'],['harris','smile','Lên đó rồi biết.']))),talk('Tay cậu ấy đang rung trên cần đàn.',['harris','ok','Tớ không run. Đây là rung kiểu kỹ thuật.']),
   pick('harris','ok','Nhìn chuyên nghiệp không?','har',[['Ngầu đó.',1,['harris','smile','Biết mà. Nói lại lần nữa coi.'],['astra','smile','Ngầu đó.'],['harris','smile','Đó.']],['Nhìn tớ thôi, đừng nhìn khán giả.',1,['harris','ok','…Ừ.'],['harris','smile','Mà khán giả vẫn phải nhìn tớ chứ.']],['Bố mẹ cậu có tới không?',0,['harris','ok','…'],'Harris chỉnh lại một sợi dây đã chuẩn.',['harris','ok','Ghế đó tớ để túi đàn.']]])],
  nho(1,'harris','Lên dây giùm tớ với. Tớ phải giữ tay.',mini('len'),talk(['harris','smile','Chuẩn. Cậu có tai đó. Gần bằng tớ.'],['astra','ok','Dây số 1 mòn rồi. Thay không?'],['harris','ok','Không kịp. Sáu phút thôi mà.'],'Harris gỡ băng cá nhân trên ba đầu ngón tay. “Vướng lắm.”')),talk(['harris','ok','Nhớ vỗ tay nha. Đoạn cuối ấy. Vỗ to vào.'])),
 ng(2,5,9,'right','$Takeru',[talk(['takeru','smile','Cậu tới rồi.'],['takeru','ok','Hàng đầu có năm ghế. Harris nói ghế cuối phải chừa ra.']),neu(co('Takeru'),talk(['takeru','worry','Cậu uống sữa đậu chưa?'],['astra','ok','Rồi.'],['takeru','smile','Ừ. Tớ thấy vỏ hộp rồi.']))],
  nho(2,'takeru','Cậu dán bảng tên với tớ nha?',mini('ten'),talk(['astra','ok','Sao nhiều tấm ghi tên tớ vậy?'],['takeru','panic','Tớ viết hỏng mấy tấm!'],['astra','ok','Tấm nào cũng đẹp mà.'],['takeru','worry','…Tấm này thì được.']),neu(bien(V.canh,'==',1),talk(['takeru','smile','Ơ. Mình ngồi cạnh nhau. Ngẫu nhiên ghê.']),talk(['takeru','worry','Cái này hơi lệch. Để tớ dán lại.'],'Khi cậu ấy xong, hai bảng tên đã nằm cạnh nhau.'))),
  neu(dang(2),talk(['takeru','ok','Cậu đừng lo mấy tấm kia. Tớ… tớ cất rồi.']),talk(['takeru','ok','Tớ dán xong rồi. Chỗ cậu ở giữa.'],'Bên cạnh là bảng tên của Takeru.'))),
 ng(3,8,4,'up','$Jarvis',neu(co('Jarvis'),talk(['astra','ok','Trời này không có sao à?'],['jarvis','cold','Không.'],['astra','ok','Cậu quên hay cố ý?'],['jarvis','ok','Cậu thích có không?']),talk(['astra','ok','Đẹp ghê.'],['jarvis','cold','Xanh quá. Thiếu đen.'])),
  nho(3,'jarvis','Còn một góc.',mini('son'),talk(['jarvis','cold','Đứng yên đó.'],['astra','worry','…Sao vậy?'],['jarvis','cold','Ba mươi giây.']),tatNhac(1),se('ButChi'),doi(1800),hinh(2,'PhacThao'),doi(700),talk(['astra','worry','Cậu vẽ tớ hả?'],['jarvis','cold','Lúc nào cậu cũng chọn chỗ nhìn thấy cửa.'],['astra','ok','…Vậy à.'],['jarvis','ok','Ừ. Đừng đổi.']),boHinh(2),nhac('TruongHoc')),
  neu(dang(3),talk(['jarvis','ok','Khô rồi.']),talk('Jarvis nhìn sang, rồi cúi xuống sổ.',['jarvis','cold','Đứng đó thêm chút.'],['astra','ok','Hả?'],['jarvis','cold','Xong rồi.']))),
 ng(4,12,6,'down','$Molly',neu(co('Molly'),talk(['molly','smile','Astra. Tớ để quyển sách lên ghế giữ chỗ cho cậu rồi đó.'],['astra','ok','Cảm ơn nha.'],['molly','smile','Có gì đâu. Bạn bè mà.']),talk(['molly','ok','Tớ ngồi đây từ ba giờ. Bán được bốn vé.'],['astra','ok','Bốn là nhiều mà.'],['molly','smile','Ừm.'])),
  nho(4,'molly','Cậu đứng đây bán với tớ một lát nhé?',mini('ve'),neu(co('Molly'),talk(['molly','smile','Cậu nghỉ đi. Để tớ bán nốt cho.'],['astra','ok','Tớ làm gì sai à?'],['molly','smile','Không. Chắc mọi người quen tớ hơn.']),talk(['astra','smile','Sáu vé rồi nè.'],['molly','ok','Ừ. Năm phút.'],['molly','smile','Cậu giỏi ghê ha.'],'Molly vuốt phẳng mấy tờ tiền. Từng tờ một.'))),
  neu(co('Molly'),talk(['molly','ok','Tớ giữ chỗ cho cậu rồi. Như mọi khi.']),talk(['molly','ok','Bán hết rồi. Chắc nhờ cậu đứng gần.']))),
 ev('Cái loa',0,3,page({anh:'!$Do_Loa',nhip:1},talk('Cái loa cao gần bằng Astra.'))),ev('Cái ampli',1,3,page({anh:'!$Do_Ampli',yen:1},talk('Dây loa quấn băng keo đen ba chỗ.'))),...ghe(neu(dang(2),talk('Ghế đã có tên.'),talk('Ghế chưa có tên.'))),ev('Ghế 5',10,9,page({anh:'!$Do_Ghe',yen:1},talk('Trên ghế có một cái túi đàn rỗng.'))),
 ev('Bàn bán vé',11,7,{...page({anh:'!$Do_BanVe',yen:1},talk('Xấp vé màu hồng, xếp rất thẳng.'))}),vat('Bàn bán vé (phần còn lại)',12,7,2,1,talk('Xấp vé màu hồng, xếp rất thẳng.')),vat('Phông nền',6,0,5,3,neu(co('Jarvis'),talk('Bầu trời. Không có ngôi sao nào.'),talk('Bầu trời đêm, còn một góc chưa sơn.'))),
 to('Cửa ra sân khấu',12,2,2,1,page({},talk('Cửa ra sân khấu. Chưa tới giờ.')),page({khi:{sw:GIUP}},[muc(''),neu(laTat(KM),[pl('DiToi 12 4'),quay(ME,'down'),buoc(E('Molly'),'up',3,true,'up'),talk(['molly','ok','Astra này.'],['molly','smile','Dạo này cậu hay thức khuya ha.']),
   ask('molly','ok','Cậu kể với ai rồi?',[`\\TEN[${V.nhan}] với \\TEN[${V.nhan2}].`,'Kể gì cơ?','(Nhìn sang chỗ khác)'],i=>talk(...[[['molly','smile','À.'],['molly','cold','…'],['molly','smile','Không có gì. Tớ hỏi vậy thôi.']],[['molly','ok','Không. Tớ tưởng có chuyện gì.'],['molly','smile','Không có thì tốt.']],[['molly','cold','…'],['molly','ok','Ừm. Vào thôi, sắp tới giờ rồi.']]][i]))]),
   tatNhac(1),toi(),giua('6 giờ 58.'),mini('solo'),di(19,7,6,'left')])),muiTen('Mũi tên ra sân khấu',13,1,{sw:GIUP})]});

/* ==================== 19. SAU BUỔI DIỄN ==================== */
const HOI='Sau diễn: đã nói với Harris',QUAN='Sau diễn: băng tay cho Harris';
map(19,'19. Hậu trường (sau buổi diễn)',15,11,{...HT,nhac:'ManHinhChinh'},()=>{
 const chon=(i,w,text,dong)=>ask(w,'ok',text,['Về cùng tớ nhé.','Lát nữa.'],k=>k?[]:[dat(V.ve,i),cong(V[K4[i-1]]),muc(''),talk(dong),
  [[1,talk(['harris','ok','Ờ, về trước đi. Chắc lát có người xin chụp hình.'],'Harris nhìn ra cửa. Không có ai.')],[2,talk(['takeru','ok','Ừ. Vậy… cậu về cẩn thận.'],'Takeru cất cái ô thứ hai lại vào cặp.')],[4,talk(['molly','smile','Hai người về chung à?'],['molly','ok','Vui nhỉ.'])],[3,talk('Jarvis gấp sổ lại.')]].filter(r=>r[0]!=i).map(([j,l])=>neu(co(B4[j-1]),l)),toi(),c(129,i+1,0,1),c(216,0),di(20,2,5,'right')]);
 const ng=(i,x,y,h,l1,l2)=>ev(B4[i-1],x,y,page({anh:'$'+B4[i-1],huong:h,yen:1},l1),page({anh:'$'+B4[i-1],huong:h,yen:1,khi:{sw:HOI}},l2));
 return[ev('Mở cảnh',0,0,...mo(bo(),sang(),muc('Lại chỗ Harris'))),
 ng(1,3,5,'right',[muc(''),talk('Harris giấu bàn tay trái xuống dưới đùi.',['harris','smile','Sao?'],['harris','ok','Hay không?']),tat(QUAN),
  pick('harris','ok','Nói đi. Tớ chơi hay không?','har',[['Hay.',1,['harris','smile','Thật không?']],['Đoạn sau cậu chơi sai nhiều.',0,['harris','cold','…'],['harris','ok','Mấy người ngồi dưới có nhận ra không?']],['Tay cậu chảy máu kìa.',0,['harris','ok','Tớ hỏi bài cơ mà.']]],i=>[
   pick('harris','ok','Đoạn nào hay?','har',[['Đoạn đầu.',0,['harris','ok','…Ừ. Đoạn đầu.'],['harris','smile','Đoạn đầu thì hay thật.']],['Đoạn sau.',1,['harris','worry','Đoạn sau tớ sai mười bốn nốt.'],['astra','ok','Cậu đếm à?'],['harris','ok','Cậu không đếm à?']],['Cả bài.',0,['harris','smile','Biết mà!'],['harris','ok','…Cậu nói vậy để tớ vui đúng không?']]]),
   pick('harris','ok','Mười bốn nốt thôi mà.','har',[['Chắc họ không nhận ra đâu.',1,['harris','smile','Đúng không? Họ vỗ tay mà.']],['Có người nhận ra chứ.',0,['harris','cold','Ai?'],['harris','ok','…Thôi, đừng nói.']],['Họ nhận ra thì sao?',0,['harris','ok','Thì họ sẽ nhớ cái đó.'],['harris','worry','Người ta toàn nhớ cái đó.']]]),
   pick('harris','ok','Dây đứt thôi. Chuyện nhỏ.','har',[['Sao cậu không dừng lại?',0,['harris','ok','Dừng thì người ta nhớ là tớ dừng.']],['Đưa tay đây.',1,['harris','worry','…']],['Hay. Bài hay lắm.',1,['harris','smile','Đó. Vậy từ đầu có phải nhanh không.']]],j=>j==1?bat(QUAN):[])][i]),
  neu(laTat(QUAN),ask('astra','ok','(Tay cậu ấy vẫn chưa băng.)',['Đưa tay đây.','Cậu nhớ băng lại nha.'],j=>j?talk(['harris','ok','Lát tớ băng. Nhìn vậy cho ngầu.']):[bat(QUAN),talk(['harris','worry','…'])])),
  neu(laBat(QUAN),[mini('bang'),talk(['harris','ok','Cậu quấn nhanh ghê.'],['harris','smile','Khéo tay dữ. Học ở đâu vậy?'],['astra','blank','…'],['astra','smile','Trên mạng.'])]),bat(HOI),muc('Chọn một người để về cùng')],chon(1,'harris','Tớ ngồi thêm chút cũng được. Mà về cũng được.',['harris','smile','Khán giả số một đưa tớ về hả? Đi.'])),
 ng(2,5,9,'up',talk(['takeru','worry','Lúc nãy cậu có sao không?'],['astra','ok','Có sao đâu.'],['takeru','ok','Ừ. Tại… cậu ngồi yên lâu quá.']),chon(2,'takeru','Muộn rồi. Cậu… cậu về bằng gì?',['takeru','panic','Tớ á? Tớ… đi chứ!'])),
 ng(3,8,4,'down',talk('Trong sổ là một hàng ghế. Cả hàng đang vỗ tay, trừ một người.',['jarvis','cold','Chưa xong.']),chon(3,'jarvis','Tớ về đây.',['jarvis','cold','Ừ.'])),
 ng(4,12,6,'down',talk(['molly','ok','Ồn ghê ha. Cậu ngồi im suốt.'],['molly','smile','Tớ tưởng cậu không thích.']),chon(4,'molly','Cậu về một mình à?',['molly','smile','Ừ. Đợi tớ cất tiền vé.'])),
 ev('Cái loa',0,3,page({anh:'!$Do_Loa',yen:1},talk('Loa đã tắt. Sờ vào vẫn còn nóng.'))),ev('Cái ampli',1,3,page({anh:'!$Do_Ampli',yen:1},talk('Cái ampli.'))),ev('Cây đàn',2,6,page({anh:'!$Do_Dan',yen:1},talk('Trên đàn còn năm sợi dây. Ai đó đã lau mặt đàn, lau chưa sạch.'))),...ghe(talk('Ghế đã xếp lại.')),ev('Ghế 5',10,9,page({anh:'!$Do_Ghe',yen:1},talk('Túi đàn rỗng vẫn nằm trên ghế.'))),
 ev('Bàn bán vé',11,7,page({anh:'!$Do_BanVe',yen:1},talk('Còn lại một tấm vé.'))),vat('Bàn bán vé (phần còn lại)',12,7,2,1,talk('Còn lại một tấm vé.')),vat('Phông nền',6,0,5,3,talk('Bầu trời của Jarvis.')),vat('Cửa',12,2,2,1,neu(laBat(HOI),talk('Về với ai đó đi.'),talk('Harris vẫn còn ngồi đằng kia.'))),
 ev('Mũi tên chỗ Harris',3,4,page({anh:'!$MuiTen',lop:2,xuyen:1,nhip:1}),page({lop:0,xuyen:1,khi:{sw:HOI}}))]});

/* ==================== 20. ĐƯỜNG VỀ ==================== */
map(20,'20. Đường về',34,8,{tuong:4,chan:[[0,7,34,1]],nen:'!DuongVe',nhac:'ManHinhChinh'},()=>{
 const L={2:[talk(['takeru','ok','Tớ đi cùng đường.'],['astra','ok','Nhà cậu hướng kia mà.'],['takeru','ok','Ừ. Tớ đi cùng đường.']),
   pick('takeru','ok','…','tak',[['Cậu muốn hỏi gì thì hỏi đi.',0,['takeru','worry','Tớ có viết ra mấy câu.'],['takeru','ok','Mà thôi. Hôm khác.']],['(Đi chậm lại)',1,'Takeru cũng đi chậm lại.'],['Lạnh không?',0,['takeru','panic','Không!'],'Takeru hắt hơi.']]),
   talk(['takeru','ok','Cậu lên đi. Đèn cầu thang hỏng, cậu đi sát bên phải.'],['astra','ok','Ừ.'],['takeru','smile','Mọi hôm giờ này cửa sổ phòng cậu sáng rồi.'],['astra','worry','…Mọi hôm?'],['takeru','panic','Tớ… tớ đoán vậy!'])],
  1:[talk(['harris','ok','Hai trăm người. Cậu thấy không?'],['harris','ok','À không. Trừ mấy đứa về sớm. Một trăm chín mươi.']),
   pick('harris','ok','Mai trường mình sẽ nói gì về tớ?','har',[['Nói cậu chơi hay.',1,['harris','smile','Ừ. Cậu nói với họ vậy nha.']],['Nói cậu lì.',0,['harris','smile','Lì nghe cũng được.'],['harris','ok','Hay thì tốt hơn.']],['Mai Chủ nhật mà. Không ai nói gì đâu.',0,['harris','ok','Mai thứ Bảy.'],['harris','worry','…Vậy tới thứ Hai họ quên hết rồi.']]]),
   talk(['harris','ok','Cái ghế cuối hàng đầu ấy.'],['astra','ok','Ghế để túi đàn?'],['harris','smile','Ừ. Túi đàn ngồi ngoan ghê.'],['harris','ok','…Ngủ ngon nha, khán giả số một.'])],
  4:[talk(['molly','ok','Lúc Harris bị thương, ai cũng nhìn lên sân khấu.'],['molly','ok','Có mấy người lại nhìn cậu.'],['astra','worry','…Vậy à.'],['molly','smile','Tớ ngồi ngay cạnh nên tớ thấy.']),
   pick('molly','ok','Không phải tớ trách gì đâu.','mol',[['Tớ có thấy cậu mà.',1,['molly','worry','…'],['molly','smile','Cậu có quay sang đâu.']],['Tớ đâu muốn họ nhìn.',0,['molly','cold','…Ừm.'],['molly','ok','Chắc vậy.']],['Xin lỗi.',0,['molly','smile','Sao cậu lại xin lỗi.']]]),
   talk(['molly','ok','Tớ rẽ ở đây.'],['molly','smile','Thứ Hai mọi người sẽ hỏi tớ về cậu cho coi.'],['astra','worry','Cậu sẽ nói gì?'],['molly','smile','Nói là cậu mệt.'])],
  3:[talk('Jarvis đi bên phía lòng đường.',['jarvis','cold','…'],['astra','ok','Gì vậy?'],['jarvis','cold','Đừng đi vội. Chỗ đèn đó.'],['astra','worry','…'],['jarvis','ok','Rồi. Đi tiếp đi.']),
   pick('jarvis','cold','…','jar',[['Lúc đó sao cậu không nhìn sân khấu?',0,['jarvis','cold','Hai trăm người vỗ tay. Có mỗi cậu không.']],['(Im lặng đi tiếp)',1,'Jarvis cũng im lặng.'],['Cậu đang vẽ tớ trong đầu hả?',0,['jarvis','cold','Ừ.']]]),
   talk(['jarvis','ok','Mai tớ xong bức kia.'],['astra','ok','Bức nào?'],['jarvis','cold','Một người đang ngồi yên.'],['jarvis','ok','…Ngủ ngon.'])]};
 const cho=(n,x,...l)=>to(n,x,4,1,3,page({kieu:'cham',lop:0},[tuBat('A'),l]),page({lop:0,xuyen:1,khi:{self:'A'}}));
 return[ev('Mở cảnh',0,0,...mo(sang(),muc('Về nhà'))),vat('Máy bán nước',14,2,2,2,talk('Máy bán nước. Hàng sữa đậu báo đèn đỏ.')),vat('Poster 1',9,2,2,2,talk('HARRIS. THỨ SÁU. 7 GIỜ.')),vat('Poster 2',21,2,2,2,talk('Poster bị gió xé một góc.')),
 cho('Chặng 1',10,theo(V.ve,i=>L[i][0])),cho('Chặng 2',19,theo(V.ve,(i,_,w)=>[tang(2,'Tranh_duong_'+w),doi(3200),boHinh(2),L[i][1]])),cho('Chặng 3: tới nhà',29,theo(V.ve,i=>L[i][2]),muc(''),doi(200),buoc(ME,'right right',3),toi(),se('GoCua',70),tatNhac(1),doi(900),[2,3,4,5].map(i=>c(129,i,1,0)),c(216,1),giua('Đèn cầu thang không sáng.'),di(21,5,9,'up')),muiTen('Mũi tên về nhà',29,5)]});

/* ==================== 21. PHÒNG ASTRA, ĐÊM SAU BUỔI DIỄN ==================== */
map(21,'21. Phòng Astra (sau buổi diễn)',10,11,{...DEM,nen:'!PhongNgu_Dem_4'},()=>[
 ev('Mở cảnh',0,0,...mo(toiDem(),sang(),muc('Đi ngủ'),talk('10 giờ 20.'))),
 vat('Giường',0,3,3,4,[muc(''),pl('DiToi 3 4'),mat('!$Astra_Nam'),di(21,1,4,'down',2),doi(900),talk(['astra','down','…']),tatNhac(2),doi(900),talk('Tiếng đàn vẫn còn trong tai cô.','Rồi nhỏ dần.'),doi(900),toi(),bo(),tang(2,'Tranh_cua'),sang(),doi(3200),toi(),boHinh(2),mini('dochoi'),c(322,1,'$Astra_Be_Tho',0,'Astra_Be',0,''),di(22,2,5,'right')]),
 ban_('',['Cuốn lịch',talk('Năm vạch.',['astra','down','Mai là sáu.'])],['Máy tính',talk('Nhóm chat đổi tên thành “HARRIS LIVE”. 38 tin nhắn. 30 tin là của Harris.')],['Ngăn kéo',talk('Ngăn kéo đóng. Một góc băng keo bong ra.')],['Cái gương',talk('Trên tay áo có một vệt đỏ nhỏ. Của Harris.',['astra','blank','…'],'Astra thay áo.')]),
 vat('Cửa sổ',4,1,2,2,talk('Ngoài cửa sổ không có ai.')),vat('Poster',0,1,4,2,talk('Poster ban nhạc. Người chơi guitar cũng không cười.')),vat('Kệ sách',0,9,2,2,talk('Kệ sách.')),vat('Cửa phòng',4,10,2,1,talk('Ngoài phòng khách chỉ có tiếng tủ lạnh.')),muiTen('Mũi tên chỗ giường',1,4)]);

/* ==================== 22. TRƯỚC CỬA PHÒNG BA ==================== */
map(22,'22. Trước cửa phòng ba',10,7,{tuong:3,nen:'!HanhLangBe',diCham:1},()=>[
 ev('Mở cảnh',0,0,...mo(tang(1,'Toi_HanhLang'),tang(2,'KheSang'),dat(V.xem,0),sang(),muc(`Gõ cửa (\\v[${V.xem}]/3)`))),
 vat('Tấm ảnh',1,1,2,2,talk('Một tấm ảnh. Ba người.')),vat('Phòng của Astra',7,0,2,3,talk('Phòng của Astra.')),
 to('Cửa phòng ba',4,1,2,2,page({},[pl('TiengDong cốc 50 42'),se('GoCua'),cong(V.xem),muc(`Gõ cửa (\\v[${V.xem}]/3)`),doi(500),neu(bien(V.xem,'>=',3),[muc(''),doi(1300),talk(['kid','ok','Ba ơi.']),doi(900),talk(['kid','smile','Hôm nay ba kể tiếp nha?']),doi(900),talk(['kid','worry','Ba nói mai mà.']),doi(700),
  c(231,3,'BongChan',0,0,342,285,100,100,255,0),c(232,3,0,0,0,402,285,100,100,255,0,80,true),doi(1900),talk(['dad','','Khuya rồi.']),doi(700),boHinh(2),boHinh(3),se('GoCua',70),doi(2600),toi(),bo(),mat('!$Astra_Nam'),di(23,1,4,'down')])])),muiTen('Mũi tên',4,1)]);

/* ==================== 23. 3 GIỜ SÁNG ==================== */
map(23,'23. Phòng Astra (3 giờ sáng)',10,11,{...DEM,nhac:'',nen:'!PhongNgu_Dem_4'},()=>{
 const q=i=>(k,w)=>k==1?talk('Chỗ dựng đàn còn một vệt bụi.'):[talk({2:'Trong tối, chiếc móc khoá phát sáng mờ mờ.',4:'Quyển sách.',3:'Bức tranh.'}[k]),mini('qua '+i)];
 return[ev('Mở cảnh',0,0,...mo(toiDem(),muc(''),sang(),doi(600),talk('3 giờ sáng.'),mat(),di(23,3,4,'down',2),doi(700),talk('Hai bàn tay cô đang nắm chặt. Bên trong không có gì.',['astra','worry','…']),nhac('BanDem'),muc('Ngăn kéo'))),mon(1,3,7,q(1),{boDan:1}),mon(2,7,7,q(2),{boDan:1}),
 ban_('',['Ngăn kéo',[muc(''),mini('lay'),talk(['astra','blank','…'],['astra','down','…']),tatNhac(1),toi(),bo(),doi(300),giua('Hết Chapter 3'),giua('Chưa cái nào được mở.'),giua(`Người đi cùng Astra về nhà: \\TEN[${V.ve}].`),mat('$Astra'),c(354)]],['Cuốn lịch',talk('Năm vạch.')],['Máy tính',talk('Harris vẫn đang thức. “có ai quay lại đoạn đầu không”')],['Cái gương',talk(['astra','blank','…'])]),
 vat('Cửa sổ',4,1,2,2,talk('Ngoài cửa sổ không có ai.')),vat('Poster',0,1,4,2,talk('Poster.')),vat('Giường',0,3,3,4,talk(['astra','down','Chưa ngủ lại được.'])),vat('Kệ sách',0,9,2,2,talk('Kệ sách.')),vat('Cửa phòng',4,10,2,1,talk('Ngoài phòng khách chỉ có tiếng tủ lạnh.')),muiTen('Mũi tên chỗ ngăn kéo',7,2)]});


/* ==================== SỰ KIỆN CHUNG ==================== */
const TIN='cậu có tin là có phi hành gia không. hôm nay tớ không đùa đâu';
const CE=[null,{id:1,name:'Nhắn tin lúc 2 giờ 14',switchId:1,trigger:0,list:[...seq(pl('DienThoai MO'),pl('DienThoai NHAP '+TIN),ask(null,'','(Gửi cho ai?)',B4,i=>[dat(V.nhan,i+1),pl(`DienThoai MO ${B4[i]} 2:14`)]),doi(400),pl('DienThoai TOI '+TIN),nhac('ManHinhChinh'),doi(900),pl('DienThoai DANGNHAP'),doi(2800),toi(),pl('DienThoai DONG'),doi(500),giua(`\\TEN[${V.nhan}] đang nhập…`),doi(400),het(1,[],'Sang Chapter 2',c(322,1,'!$Astra_Nam',0,'Astra',0,''),di(7,1,4,'down'))),{code:0,indent:0,parameters:[]}]}];
/* ==================== CƠ SỞ DỮ LIỆU ==================== */
const fx={animationId:0},dmg={critical:false,elementId:0,formula:'0',type:0,variance:20},J=(f,a)=>put('data/'+f+'.json',Array.isArray(a)?'[\n'+a.map(x=>JSON.stringify(x)).join(',\n')+'\n]':JSON.stringify(a));
J('CommonEvents',CE);J('MapInfos',infos);
J('Actors',[null,{id:1,battlerName:'',characterIndex:0,characterName:'$Astra',classId:1,equips:[0,0,0,0,0],faceIndex:0,faceName:'Astra',traits:[],initialLevel:1,maxLevel:99,name:'Astra',nickname:'',note:'',profile:''},...B4.map((n,i)=>({id:i+2,battlerName:'',characterIndex:0,characterName:'$'+n,classId:1,equips:[0,0,0,0,0],faceIndex:0,faceName:n,traits:[],initialLevel:1,maxLevel:99,name:n,nickname:'',note:'',profile:''}))]);
J('Classes',[null,{id:1,expParams:[30,20,30,30],traits:[],learnings:[],name:'Học sinh',note:'',params:Array.from({length:8},()=>Array(100).fill(100))}]);
const skill=(id,name)=>({id,animationId:0,damage:dmg,description:'',effects:[],hitType:0,iconIndex:0,message1:'',message2:'',mpCost:0,name,note:'',occasion:1,repeats:1,requiredWtypeId1:0,requiredWtypeId2:0,scope:1,speed:0,stypeId:0,successRate:100,tpCost:0,tpGain:0});
J('Skills',[null,skill(1,'Attack'),skill(2,'Guard')]);
J('Items',[null,{id:1,animationId:0,consumable:true,damage:dmg,description:'',effects:[],hitType:0,iconIndex:0,itypeId:1,name:'',note:'',occasion:0,price:0,repeats:1,scope:0,speed:0,successRate:100,tpGain:0}]);
J('Weapons',[null,{id:1,animationId:0,description:'',etypeId:1,traits:[],iconIndex:0,name:'',note:'',params:Array(8).fill(0),price:0,wtypeId:0}]);
J('Armors',[null,{id:1,atypeId:0,description:'',etypeId:2,traits:[],iconIndex:0,name:'',note:'',params:Array(8).fill(0),price:0}]);
J('Enemies',[null,{id:1,actions:[{conditionParam1:0,conditionParam2:0,conditionType:0,rating:5,skillId:1}],battlerHue:0,battlerName:'',dropItems:[1,1,1].map(()=>({dataId:1,denominator:1,kind:0})),exp:0,traits:[],gold:0,name:'',note:'',params:[100,0,10,10,10,10,10,10]}]);
J('Troops',[null,{id:1,members:[],name:'',pages:[{conditions:{actorHp:50,actorId:1,actorValid:false,enemyHp:50,enemyIndex:0,enemyValid:false,switchId:1,switchValid:false,turnA:0,turnB:0,turnEnding:false,turnValid:false},list:[{code:0,indent:0,parameters:[]}],span:0}]}]);
J('States',[null,{id:1,autoRemovalTiming:0,chanceByDamage:100,traits:[],iconIndex:0,maxTurns:1,message1:'',message2:'',message3:'',message4:'',minTurns:1,motion:3,name:'Death',note:'',overlay:0,priority:100,releaseByDamage:false,removeAtBattleEnd:false,removeByDamage:false,removeByRestriction:false,removeByWalking:false,restriction:4,stepsToRemove:100}]);
J('Animations',[null,{id:1,animation1Hue:0,animation1Name:'',animation2Hue:0,animation2Name:'',frames:[[]],name:'',position:1,timings:[]}]);
const flags=Array(8192).fill(0);flags[0]=16;flags[1]=15;flags[1537]=15;
J('Tilesets',[null,{id:1,flags,mode:1,name:'Astra',note:'',tilesetNames:['','','','','Astra_O','Astra_DoVat','','','']}]);
const snd=n=>({name:n||'',pan:0,pitch:100,volume:90}),veh={bgm:snd(),characterIndex:0,characterName:'',startMapId:0,startX:0,startY:0};
const msg={actionFailure:'There was no effect on %1!',actorDamage:'%1 took %2 damage!',actorDrain:'%1 was drained of %2 %3!',actorGain:'%1 gained %2 %3!',actorLoss:'%1 lost %2 %3!',actorNoDamage:'%1 took no damage!',actorNoHit:'Miss! %1 took no damage!',actorRecovery:'%1 recovered %2 %3!',alwaysDash:'Luôn chạy nhanh',bgmVolume:'Nhạc nền',bgsVolume:'Tiếng nền',buffAdd:"%1's %2 went up!",buffRemove:"%1's %2 returned to normal!",commandRemember:'Nhớ lựa chọn',counterAttack:'%1 counterattacked!',criticalToActor:'A painful blow!!',criticalToEnemy:'An excellent hit!!',debuffAdd:"%1's %2 went down!",defeat:'%1 was defeated.',emerge:'%1 emerged!',enemyDamage:'%1 took %2 damage!',enemyDrain:'%1 was drained of %2 %3!',enemyGain:'%1 gained %2 %3!',enemyLoss:'%1 lost %2 %3!',enemyNoDamage:'%1 took no damage!',enemyNoHit:'Miss! %1 took no damage!',enemyRecovery:'%1 recovered %2 %3!',escapeFailure:'However, it was unable to escape!',escapeStart:'%1 has started to escape!',evasion:'%1 evaded the attack!',expNext:'To Next %1',expTotal:'Current %1',file:'Ô lưu',levelUp:'%1 is now %2 %3!',loadMessage:'Chơi tiếp từ ô nào?',magicEvasion:'%1 nullified the magic!',magicReflection:'%1 reflected the magic!',meVolume:'Nhạc hiệu',obtainExp:'%1 %2 received!',obtainGold:'%1\\G found!',obtainItem:'%1 found!',obtainSkill:'%1 learned!',partyName:"%1's Party",possession:'Possession',preemptive:'%1 got the upper hand!',saveMessage:'Lưu vào ô nào?',seVolume:'Âm thanh',substitute:'%1 protected %2!',surprise:'%1 was surprised!',useItem:'%1 uses %2!',victory:'%1 was victorious!'};
const so=['ConTro','Chon','Huy','KhongDuoc','','LuuGame','LuuGame'];
J('System',{airship:veh,armorTypes:['',''],attackMotions:[{type:0,weaponImageId:0}],battleBgm:snd(),battleback1Name:'',battleback2Name:'',battlerHue:0,battlerName:'',boat:veh,currencyUnit:'',defeatMe:snd(),editMapId:2,elements:['',''],equipTypes:['','Weapon','Shield','Head','Body','Accessory'],gameTitle:'Astra và phi hành gia',gameoverMe:snd(),locale:'en_US',magicSkills:[],menuCommands:[false,false,false,false,false,true],optDisplayTp:false,optDrawTitle:false,optExtraExp:false,optFloorDeath:false,optFollowers:false,optSideView:false,optSlipDeath:false,optTransparent:true,partyMembers:[1],ship:veh,skillTypes:['',''],sounds:Array.from({length:24},(_,i)=>snd(so[i])),startMapId:1,startX:8,startY:6,switches:[...SW,...Array(61-SW.length).fill('')],terms:{basic:['Level','Lv','HP','HP','MP','MP','TP','TP','EXP','EXP'],commands:['Fight','Escape','Attack','Guard','Item','Skill','Equip','Status','Formation','Lưu game','Thoát game','Tuỳ chỉnh','Weapon','Armor','Key Item','Equip','Optimize','Clear','Chơi từ đầu','Chơi tiếp',null,'Về màn hình chính','Quay lại',null,'Buy','Sell'],params:['Max HP','Max MP','Attack','Defense','M.Attack','M.Defense','Agility','Luck','Hit','Evasion'],messages:msg},testBattlers:[],testTroopId:1,title1Name:'ManHinhChinh',title2Name:'',titleBgm:snd('ManHinhChinh'),variables:[...VA,...Array(21-VA.length).fill('')],versionId:10000001,victoryMe:snd(),weaponTypes:['',''],windowTone:[0,0,0,0]});
// ---------- lõi chạy game, plugin, phông chữ
const cp=(a,b)=>{const p=path.join(OUT,b);fs.mkdirSync(path.dirname(p),{recursive:true});fs.copyFileSync(path.join(ROOT,a),p)};
for(const f of fs.readdirSync(ROOT+'/cs/js/libs'))cp('cs/js/libs/'+f,'js/libs/'+f);for(const n of['core','managers','objects','scenes','sprites','windows'])cp(`cs/dist/rpg_${n}.js`,`js/rpg_${n}.js`);
cp('cs/js/main.js','js/main.js');cp('src/Astra.js','js/plugins/Astra.js');require('./mini.js');cp('cs/LICENSE','js/LICENSE-corescript.txt');cp('package/400Regular/PatrickHand_400Regular.ttf','fonts/PatrickHand-Regular.ttf');cp('font-license.txt','fonts/LICENSE-PatrickHand.txt');
const ps={};fs.readFileSync(ROOT+'/src/Astra.js','utf8').replace(/@param (.+)\n \* @desc .*\n \* @default (.*)/g,(_,k,v)=>{ps[k.trim()]=v.trim()});
put('js/plugins.js',`// Generated by RPG Maker.\n// Do not edit this file directly.\nvar $plugins =\n[\n${JSON.stringify({name:'Astra',status:true,description:'Giao diện và hiệu ứng riêng của "Astra và phi hành gia".',parameters:ps})},
${JSON.stringify({name:'AstraMini',status:true,description:'Nhắn tin, xem đồ vật và các trò chơi nhỏ. Đặt dưới plugin Astra.',parameters:{}})}\n];\n`);
put('fonts/gamefont.css','@font-face {\n    font-family: GameFont;\n    src: url("PatrickHand-Regular.ttf");\n}\n');
put('index.html',fs.readFileSync(ROOT+'/cs/template/index.html','utf8').replace('<title></title>','<title>Astra và phi hành gia</title>'));
put('package.json',JSON.stringify({name:'astra',main:'index.html','js-flags':'--expose-gc',window:{title:'Astra và phi hành gia',toolbar:false,width:816,height:624,icon:'icon/icon.png'}},null,4));
put('Game.rpgproject','RPGMV 1.6.1');
for(const d of['audio/bgs','audio/me','img/animations','img/battlebacks1','img/battlebacks2','img/enemies','img/sv_actors','img/sv_enemies','img/titles2','movies','save'])fs.mkdirSync(path.join(OUT,d),{recursive:true});
console.log('sự kiện:',fs.readdirSync(OUT+'/data').filter(f=>/^Map\d/.test(f)).map(f=>f+':'+(JSON.parse(fs.readFileSync(OUT+'/data/'+f)).events.length-1)).join(' '),'param',Object.keys(ps).length);
