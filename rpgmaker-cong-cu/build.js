// Dựng dữ liệu dự án RPG Maker MV (Chapter 1)
const fs=require('fs'),path=require('path');const OUT=path.resolve(__dirname,'../out'),ROOT=path.resolve(__dirname,'..');
const put=(f,s)=>{const p=path.join(OUT,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
// ---------- tên công tắc và biến số (đúng thứ tự hiện trong RPG Maker)
const SW=['','Lớp: đã qua cảnh Jarvis','Lớp: đã chào Harris','Lớp: đã chào Takeru','Lớp: đã chào Molly','Có bóng phi hành gia ở cửa sổ','Lớp: hiện mũi tên chỗ Jarvis','Đêm: được lên giường','Đêm: đã nhắn tin','Đêm: đã xem lịch','Đêm: đã ra cửa sổ','Mơ: đủ bảy vạch','Mơ: phi hành gia chờ ở hàng rào','Mơ: đã qua hàng rào'];
const VA=['','Thân thiết với Harris','Thân thiết với Takeru','Thân thiết với Jarvis','Thân thiết với Molly','Tên bài hát (0 Bảy ngày, 1 Mèo, 2 Harris)','Số người đã chào','Số vạch đã nhặt','Người nhận tin 2 giờ sáng','Đêm: số việc đã làm'];
const S=n=>{const i=SW.indexOf(n);if(i<1)throw 'switch '+n;return i},V={har:1,tak:2,jar:3,mol:4,song:5,chao:6,vach:7,nhan:8,dem:9};
const WHO={astra:'Astra',harris:'Harris',takeru:'Takeru',jarvis:'Jarvis',molly:'Molly',astro:'PhiHanhGia'},NAME={girlA:'Bạn cùng khối',girlB:'Bạn cùng khối'},M=['ok','smile','worry','down','panic','blank','cold','shut'];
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

/* ==================== 1. MỞ ĐẦU ==================== */
map(1,'1. Mở đầu',17,13,{},()=>[ev('Lời nhắc trước khi vào game',0,0,page({kieu:'tuChay'},[giua('Game có yếu tố nhạy cảm, có thể không phù hợp với một số người chơi.'),c(102,['Mình sẵn sàng','Để hôm khác'],-1,0,2,2),c(402,0,'Mình sẵn sàng'),ind(seq(an(0),di(2,4,7,'down'))),[{code:0,indent:1,parameters:[]}],c(402,1,'Để hôm khác'),ind(c(354)),[{code:0,indent:1,parameters:[]}],c(404)]))]);

/* ==================== 2. PHÒNG ASTRA, SÁNG ==================== */
const PHONG={tuong:3,chan:[[0,3,3,4],[6,3,4,2],[0,9,2,2]]};
map(2,'2. Phòng Astra (sáng)',10,11,{...PHONG,nen:'!PhongNgu_Sang',nhac:'BuoiSang'},()=>[
 ev('Mở cảnh',0,0,...mo(muc('Chuẩn bị đi học'),doi(500),talk('6 giờ 40 sáng.'))),
 vat('Bàn học, lịch, gương',6,3,4,2,ask(null,'','Xem gì đây?',['Cuốn lịch','Bàn học','Cái gương'],i=>[
  talk('Bảy vạch bút bạc.',['astra','down','…Bảy.']),
  talk('Blog vẫn mở. Một tấm ảnh bầu trời, 212 lượt thích.','Bình luận mới nhất: “ảnh đẹp, bạn là ai vậy?”','Ngăn kéo bàn hé ra một chút. Astra đẩy nó vào.'),
  talk('Tóc wolfcut hơi lệch. Sáu cái khuyên. Kẻ mắt từ hôm qua.',['astra','ok','Trông cũng ngầu. Nếu đừng nhìn lâu quá.'])][i])),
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
  an(1),hinh(2,'SanNha'),sang(),doi(900),talk(['astra','down','…'],['astra','down','Bảy.'],['astra','down','Được có bảy.']),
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
  page({khi:{sw:CHO}},[muc(''),talk('Hàng rào chỉ cao tới đầu gối.'),buoc(E('Phi hành gia'),'up up',3,true,'down'),talk(['astro','','Không được thì ngồi đây một lúc.']),doi(700),buoc(ME,'up up',3),bat(DA),tat(CHO),talk(['astra','panic','…Ơ.']),doi(400),buoc(E('Con chó'),'up up',5,true,'right'),muc('Có gì đó sáng ở phía chân trời')]),
  page({khi:{sw:DA}},talk(['astra','ok','…Thấp thật.']))),
 ev('Con chó',6,14,page({anh:'!$Cho_Nam',yen:1},talk('Con chó nằm sát hàng rào, mắt mở.')),page({anh:'!$Cho',huong:'right',yen:1,khi:{sw:DA}},talk('Nó vẫy đuôi, nước bắn tung toé.'))),
 ev('Điện thoại sáng',8,9,page({lop:0,xuyen:1}),page({anh:'!$DienThoai',nhip:1,khi:{sw:DA}},[muc(''),talk('Màn hình vẫn sáng. Con trỏ vẫn nhấp nháy.',['astra','down','…'],['astro','','… rè … đang sáng kìa.']),c(117,1)])),
 ...VACH.map(([x,y,t],i)=>ev('Vạch ngày '+(i+1),x,y,page({anh:'!$VachBut',kieu:'cham',lop:0,nhip:1},[tuBat('A'),cong(V.vach),se('NhatVach',80+i*10),muc(`Nhặt lại các vạch bút (\\v[${V.vach}]/7)`),talk(t),i==3?talk(['astra','down','…']):[],neu(bien(V.vach,'>=',7),[muc('Nói chuyện với phi hành gia'),bat(DU)])]),page({lop:0,xuyen:1,khi:{self:'A'}}))),
 ev('Bàn học chìm',13,21,page({anh:'!$BanChim'},talk('Một cái bàn học, chìm một nửa. Trên mặt bàn có hình trái tim đã bị gạch đi. Nét gạch đang nhoè dần.'))),
 muiTen('Mũi tên chỗ hàng rào',9,13,{sw:CHO}),muiTen('Mũi tên chỗ điện thoại',8,8,{sw:DA})]);
infos.forEach(m=>{if(m)m.expanded=false});

/* ==================== SỰ KIỆN CHUNG ==================== */
const TIN='cậu có tin là có phi hành gia không. hôm nay tớ không đùa đâu',B4=['Harris','Takeru','Jarvis','Molly'];
const CE=[null,{id:1,name:'Nhắn tin lúc 2 giờ 14',switchId:1,trigger:0,list:[...seq(pl('DienThoai MO'),pl('DienThoai NHAP '+TIN),ask(null,'','(Gửi cho ai?)',B4,i=>[dat(V.nhan,i+1),pl(`DienThoai MO ${B4[i]} 2:14`)]),doi(400),pl('DienThoai TOI '+TIN),nhac('ManHinhChinh'),doi(900),pl('DienThoai DANGNHAP'),doi(2800),toi(),pl('DienThoai DONG'),doi(500),giua(`\\TEN[${V.nhan}] đang nhập…`),doi(400),giua('Hết Chapter 1'),c(354)),{code:0,indent:0,parameters:[]}]}];
/* ==================== CƠ SỞ DỮ LIỆU ==================== */
const fx={animationId:0},dmg={critical:false,elementId:0,formula:'0',type:0,variance:20},J=(f,a)=>put('data/'+f+'.json',Array.isArray(a)?'[\n'+a.map(x=>JSON.stringify(x)).join(',\n')+'\n]':JSON.stringify(a));
J('CommonEvents',CE);J('MapInfos',infos);
J('Actors',[null,{id:1,battlerName:'',characterIndex:0,characterName:'$Astra',classId:1,equips:[0,0,0,0,0],faceIndex:0,faceName:'Astra',traits:[],initialLevel:1,maxLevel:99,name:'Astra',nickname:'',note:'',profile:''}]);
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
J('System',{airship:veh,armorTypes:['',''],attackMotions:[{type:0,weaponImageId:0}],battleBgm:snd(),battleback1Name:'',battleback2Name:'',battlerHue:0,battlerName:'',boat:veh,currencyUnit:'',defeatMe:snd(),editMapId:2,elements:['',''],equipTypes:['','Weapon','Shield','Head','Body','Accessory'],gameTitle:'Astra và phi hành gia',gameoverMe:snd(),locale:'en_US',magicSkills:[],menuCommands:[false,false,false,false,false,true],optDisplayTp:false,optDrawTitle:false,optExtraExp:false,optFloorDeath:false,optFollowers:false,optSideView:false,optSlipDeath:false,optTransparent:true,partyMembers:[1],ship:veh,skillTypes:['',''],sounds:Array.from({length:24},(_,i)=>snd(so[i])),startMapId:1,startX:8,startY:6,switches:[...SW,...Array(21-SW.length).fill('')],terms:{basic:['Level','Lv','HP','HP','MP','MP','TP','TP','EXP','EXP'],commands:['Fight','Escape','Attack','Guard','Item','Skill','Equip','Status','Formation','Lưu game','Thoát game','Tuỳ chỉnh','Weapon','Armor','Key Item','Equip','Optimize','Clear','Chơi từ đầu','Chơi tiếp',null,'Về màn hình chính','Quay lại',null,'Buy','Sell'],params:['Max HP','Max MP','Attack','Defense','M.Attack','M.Defense','Agility','Luck','Hit','Evasion'],messages:msg},testBattlers:[],testTroopId:1,title1Name:'ManHinhChinh',title2Name:'',titleBgm:snd('ManHinhChinh'),variables:[...VA,...Array(21-VA.length).fill('')],versionId:10000001,victoryMe:snd(),weaponTypes:['',''],windowTone:[0,0,0,0]});
// ---------- lõi chạy game, plugin, phông chữ
const cp=(a,b)=>{const p=path.join(OUT,b);fs.mkdirSync(path.dirname(p),{recursive:true});fs.copyFileSync(path.join(ROOT,a),p)};
for(const f of fs.readdirSync(ROOT+'/cs/js/libs'))cp('cs/js/libs/'+f,'js/libs/'+f);for(const n of['core','managers','objects','scenes','sprites','windows'])cp(`cs/dist/rpg_${n}.js`,`js/rpg_${n}.js`);
cp('cs/js/main.js','js/main.js');cp('src/Astra.js','js/plugins/Astra.js');cp('cs/LICENSE','js/LICENSE-corescript.txt');cp('package/400Regular/PatrickHand_400Regular.ttf','fonts/PatrickHand-Regular.ttf');cp('font-license.txt','fonts/LICENSE-PatrickHand.txt');
const ps={};fs.readFileSync(ROOT+'/src/Astra.js','utf8').replace(/@param (.+)\n \* @desc .*\n \* @default (.*)/g,(_,k,v)=>{ps[k.trim()]=v.trim()});
put('js/plugins.js',`// Generated by RPG Maker.\n// Do not edit this file directly.\nvar $plugins =\n[\n${JSON.stringify({name:'Astra',status:true,description:'Giao diện và hiệu ứng riêng của "Astra và phi hành gia".',parameters:ps})}\n];\n`);
put('fonts/gamefont.css','@font-face {\n    font-family: GameFont;\n    src: url("PatrickHand-Regular.ttf");\n}\n');
put('index.html',fs.readFileSync(ROOT+'/cs/template/index.html','utf8').replace('<title></title>','<title>Astra và phi hành gia</title>'));
put('package.json',JSON.stringify({name:'astra',main:'index.html','js-flags':'--expose-gc',window:{title:'Astra và phi hành gia',toolbar:false,width:816,height:624,icon:'icon/icon.png'}},null,4));
put('Game.rpgproject','RPGMV 1.6.1');
for(const d of['audio/bgs','audio/me','img/animations','img/battlebacks1','img/battlebacks2','img/enemies','img/sv_actors','img/sv_enemies','img/titles2','movies','save'])fs.mkdirSync(path.join(OUT,d),{recursive:true});
console.log('sự kiện:',fs.readdirSync(OUT+'/data').filter(f=>/^Map\d/.test(f)).map(f=>f+':'+(JSON.parse(fs.readFileSync(OUT+'/data/'+f)).events.length-1)).join(' '),'param',Object.keys(ps).length);
