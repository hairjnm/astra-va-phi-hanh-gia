Object.assign(scenes,{
/* ==================== CHAPTER 2 ==================== */
async recap(){ // chỉ chạy khi vào thẳng Chapter 2
 S.f={song:'Bảy ngày'};marks=0;enter('night',1.2,4,'down');hero.lie=1;play('night');goal('');await light();await talk('Nhắc lại Chapter 1 một chút.');
 S.f.har=await ask('astra','ok','Với Harris, Astra đã…',['khen cậu ấy không tiếc lời.','chọc cậu ấy là chính.'])?0:3;
 S.f.tak=await ask('astra','ok','Với Takeru, Astra đã…',['trêu cho cậu ấy đỏ tai.','chỉ nói chuyện bình thường.'])?0:3;
 go('chat');
},
async chat(){
 marks=0;enter('night',1.2,4,'down');hero.lie=1;play('night');goal('');await light();
 const DR='cậu có tin là có phi hành gia không. hôm nay tớ không đùa đâu';
 S.f.told=(S.f.told||[]).slice(0,1);let a=S.f.told[0];canhWide('nem');await sleep(600);await pause(3200);noPicture();if(!a){a=await phone.list(DR);S.f.told=[a]}
 await CHAT[a](0);phone.shut();await sleep(700);
 song=null;ghost=1;await sleep(1500);ghost=0;play('night');await sleep(500);await talk('2 giờ 31.','Màn hình chưa tắt.');
 const b=await phone.list('cậu còn thức không',[a]);S.f.told=[a,b];await CHAT[b](1);phone.shut();
 await talk(['astra','down','…'],['astra','ok','Ngủ thôi.']);
 if(told('jarvis')){song=null;await black('3 giờ sáng.');phone.open('jarvis','3:00');await light();await phone.typing(1500);const c=mk(360,360),g=c.getContext('2d');g.scale(1.8,1.8);G=g;seed=1;cnt=0;blackhole(g,0);bubble('them pic',c);blip(76,.07,.04);await pause(2200);phone.shut();picture((g,t)=>blackhole(g,t));await sleep(600);await pause(6000);noPicture();await sleep(400)}
 go('day2');
},
async day2(){
 marks=0;enter('bed',4,7);play('morning');goal('Đi học');let asked=S.f.book!=null;const M=told('molly');
 const book=async()=>{const i=await ask('astra','ok','(Quyển sách mượn của Molly.)',['Bỏ vào cặp','Để lại trên kệ']);S.f.book=i==0;asked=true;await talk(i?'Quyển sách nằm lại chỗ cũ.':'Cặp nặng thêm một chút.')};
 thing(7,0,1,3,()=>talk('Lịch đã lật sang trang mới. Chưa có vạch nào.'),{top:'Cuốn lịch'});
 thing(8,0,2,3,()=>talk(['astra','ok','Kẻ mắt đậm lên là được.'],'Astra kéo tay áo xuống. Rồi kéo thêm chút nữa.'),{top:'Cái gương'});
 thing(4,1,2,2,()=>talk('Trên kính chỉ có bụi.',['astra','worry','…']));
 thing(0,1,4,2,()=>talk('Một góc poster bong ra. Astra ấn nó lại. Nó lại bong ra.'));
 thing(6,3,4,2,()=>talk('Blog có một bình luận mới. “dạo này bạn không đăng ảnh bầu trời nữa à?”','Ngăn kéo dán hai lớp băng keo.'),{desktop:'Bàn học'});
 thing(0,3,3,4,()=>talk('Chăn vẫn còn ấm.'));
 thing(0,9,2,2,()=>M?book():talk('Quyển sách của Molly vẫn ở đó.'));
 thing(4,10,2,1,0,{solid:0,step:async()=>{if(M&&!asked)await book();await talk('Trên bồn rửa có một cái bát, một đôi đũa, một hộp băng cá nhân mở nắp.',['astra','ok','Con đi đây.'],'Tiếng tủ lạnh.');go('hall2')}});marker={x:5,y:10};
 await light();await talk('6 giờ 40 sáng.');
},
async hall2(){
 enter('hall',1,5,'right');play('school');goal('Tới lớp');const M=told('molly');
 thing(4,0,2,3,()=>talk(told('jarvis')?'Con mèo trên tủ hôm nay có thêm một cái vòng tròn quanh đầu. Mực còn ướt.':'Con mèo trên tủ vẫn ở đó. Ai đó đã gỡ mất chữ “kỳ”, chỉ chừa lại con mèo.'));
 thing(11,0,3,3,()=>talk('Đêm nhạc cuối tháng. Có người đã khoanh tròn hàng ghế đầu bằng bút dạ.'));
 thing(9,3,1,1,()=>talk('Hôm nay đất ướt. Có người vừa tưới.'));thing(15,3,2,1,()=>talk('Ghế dài. Trống.'));
 thing(19,2,2,1,async()=>go('klass2'));marker={x:20.2,y:1};
 if(!M){const g=()=>talk(['girlA','','Chào Astra.'],['girlB','','Ê, mày làm bài Sử chưa?']);person('girlA',11,5,'right',g,{stay:1});person('girlB',12,5,'left',g,{stay:1});person('stA',18,5,'up',()=>talk(['stA','','Cho hỏi, có thấy thẻ học sinh của mình rơi đâu không?'],['astra','ok','Không thấy.'],['stA','','Chết rồi.']))}
 else{ // đám đông: chỉ thấy họ né ra, không ai nói vì sao
  const P=(w,x,y,d,t)=>person(w,x,y,d,()=>talk([w,'',t]),{stay:1});
  const A=[P('girlA',5,4,'right','Ủa, chào Astra.'),P('girlB',6,4,'down','Trời hôm nay mát ghê.'),P('stA',5,6,'up','Tao đi lấy nước đây.'),P('stB',6,5,'left','…Căng tin mở chưa nhỉ?')];
  const B=[P('stC',10,4,'down','Mai có kiểm tra Sử không mày?'),P('stD',11,4,'down','Mai Chủ nhật mà.'),P('stE',10,5,'up','Ờ. Chủ nhật.'),P('stA2',11,6,'up','Giày mới hả? Đẹp đó.')];
  const C=[P('stF',18,4,'right','…'),P('stB2',19,4,'left','Vào lớp thôi.'),P('girlC',20,4,'left','Chuông reo chưa vậy?'),P('stD2',19,5,'up','…')];
  const zone=(x,fn)=>{let d=0;thing(x,3,1,5,0,{solid:0,step:async()=>{if(!d){d=1;await fn()}}})};
  const part=async(L,ds)=>{await Promise.all(L.map((p,i)=>ds[i]?walk(p,ds[i],1.5):0));L.forEach((p,i)=>p.dir=i%2?'left':'right')};
  zone(3,async()=>{blip(50,.1,.04);await part(A,['up','up','down','down down'])});
  zone(8,async()=>{B.forEach(p=>p.dir='left');await sleep(900);await talk(['stC','','…Mai có kiểm tra Sử không mày?'],['stD','','Mai Chủ nhật mà.']);await part(B,['up','up','down down','down'])});
  zone(15,async()=>{C.forEach(p=>p.dir='left');await sleep(600);await part(C,['down down down','down down down','right','left left down'])});
 }
 await light();
},
async klass2(){
 const M=told('molly'),H=told('harris'),K=told('takeru'),J=told('jarvis');
 enter('klass',11,4,'down');play('school');goal('');const f={};const who=['harris','takeru','molly','jarvis'];
 const left=()=>{const n=who.filter(k=>f[k]).length;if(n<4){goal(`Nói chuyện với mọi người (${n}/4)`)}else{goal('Về chỗ ngồi');marker={x:2,y:9}}};
 desks(Object.assign(['Hình trái tim vẫn bị gạch. Ai đó vừa khắc lại một hình mới, nhỏ hơn.','Sách của Molly, xếp thẳng với mép bàn.','Bàn của Harris. Trên mặt bàn có vết băng keo cá nhân.',0,'Bàn của Takeru. Bút chì xếp theo độ dài.','Vụn tẩy của Jarvis, gom thành một ngọn núi nhỏ.','Bàn trống.'],{nomilk:1}));
 things.find(o=>o.x==2&&o.y==9).act=()=>f.harris&&f.takeru&&f.molly&&f.jarvis?(async()=>{await talk('Chuông reo.');go('lesson')})():talk('Bàn của Astra.');
 thing(3,0,7,3,()=>talk('Ai đó vẽ một cái mặt cười ở góc bảng. Người khác đã xoá mất cái miệng.'));thing(5,3,3,1,()=>talk('Bàn giáo viên.'));
 const crowd=M?[person('stC',9,5,'right',()=>talk(['stC','','Ê, trưa nay ăn gì?']),{stay:1}),person('girlA',10,5,'down',()=>talk(['girlA','','Mình đang tính đi vệ sinh.']),{stay:1}),person('girlB',10,7,'up',()=>talk(['girlB','','Chào cậu nha.']),{stay:1}),person('stE',9,7,'up',()=>talk(['stE','','…Ừ thì, trời đẹp.']),{stay:1})]:[];

 /* ---- HARRIS ---- */
 const gear=H?thing(9,4,1,1,()=>talk('Cái ampli. Núm âm lượng dán băng keo đen ở vạch số 10.'),{pic:'amp'}):null;
 const harris=person('harris',8,5,'down',async()=>{
  if(f.harris)return talk(...(has('har')>=2?[['harris','ok','Đêm nhạc đừng ngồi chỗ khác nha. Chỗ cậu là ở trước mặt tớ.']]:[['harris','ok','Còn hai tuần nữa. Dư sức.'],'Trên cổ tay cậu ấy vẫn còn chữ “đoạn giữa”.']));
  if(!H){
   await talk(['harris','ok','Tối qua tớ tập tới hai giờ sáng. Mở loa hết cỡ luôn.'],['astra','ok','Không ai la hả?'],['harris','smile','Không ai la.']);
   await pick('harris','ok','Sướng không?','har',[['Hai giờ sáng cả xóm phải nghe cậu sai nốt à?',[0,1],['harris','ok','Nghe chứ. Nghe miễn phí luôn.'],['harris','worry','…']],['Nhà cậu thích thật.',0,['harris','ok','Ừ. Rộng lắm.']],['Hôm nào cho tớ qua nghe với.',1,['harris','smile','Thật hả? Để tớ dọn. Khỏi cần báo trước.']],['Hai giờ sáng mà hàng xóm cũng không la à?',0,['harris','ok','…Chắc họ quen rồi.'],'Harris bấm một hợp âm, không gảy.']]);
   f.harris=1;return left()}
  const hi=has('har')>=2;
  await talk(...(hi?[['harris','smile','Khán giả số một tới rồi! Đứng đây, chỗ này nghe hay nhất.'],['harris','ok','Hôm qua nói rồi nha. Có tớ là khỏi lo.']]:[['harris','ok','À, tối qua tớ ngủ quên mất. Sorry nha.'],['harris','smile','Mà thôi, nghe cái này đã.']]));
  await goTo(hero,6,4,1.6);hero.dir='right';harris.dir='left';harris.axe=1;
  await talk(['harris','smile','“Playing God”. Polyphia. Ai chơi được bài này thì khỏi cần đi học nữa.'],['takeru','worry','Cậu… có xin phép cô chưa?'],['harris','ok','Nghệ thuật không xin phép.']);
  song=null;await sleep(400);const riff=async(L,d)=>{for(const n of L){if(n>0){blip(n,.2,.075,'sawtooth');blip(n+12,.1,.02,'triangle')}else if(n<0){blip(-n,.45,.1,'sawtooth');blip(-n+1,.45,.08,'square')}await sleep(d)}};
  await riff([57,64,69,72,76,72,69,64,60,67,72,76,79,76,72,67],85);await riff([62,69,-71,74,-66,0,-61],120);await sleep(600);
  await talk(['harris','ok','…Đoạn đó tớ cố ý.']);await riff([57,64,69,72,76,79,81,84,-80,-70,0,-49],85);await sleep(700);
  await pick('harris','worry','…','har',[['(Vỗ tay)',1,'Bộp. Bộp. Bộp.',['harris','smile','Cảm ơn, cảm ơn. Ngồi xuống đi mọi người.']],['Chậm lại một chút thử coi.',[1,-1],['harris','ok','Chậm thì ai chẳng chơi được.'],['harris','worry','…']],['(Cắn môi để khỏi cười)',[0,1],['harris','cold','…'],['harris','ok','Loa hôm nay bị sao ấy.']]]);
  const cô=person('teacher',12,4,'left',0,{solid:0});await talk(['teacher','','HARRIS!']);play('panic');
  const loop='left '.repeat(7)+'down down down '+'right '.repeat(10)+'up up up up';harris.solid=0;const chase=walk(cô,'left down '+'left '.repeat(10)+'down down down '+'right '.repeat(10)+'up',1.9);await sleep(260);harris.axe=0;const axe=thing(8,5,1,1,0,{pic:'guitar'});goal('“Giờ này mà mở loa!”');
  await talk(['harris','panic','Thôi chết.']);goal('“Tôi đã nhắc em bao nhiêu lần rồi!”');await walk(harris,loop,2.6);harris.dir='left';
  await talk(['harris','panic','Astra! Cầm đàn về hộ tớ nha! Đừng để nó ngủ dưới đất!']);goal('“Đứng lại!”');await walk(harris,'right',2.6);harris.hide=1;await chase;await walk(cô,'up up up right',1.9);cô.hide=1;await sleep(500);play('school');
  await talk('Tiếng chân xa dần ở cuối hành lang.',...(f.molly?[]:[['molly','cold','…Ồn thật.']]),['takeru','ok','Cậu ấy chạy giỏi hơn chơi.']);goal('Cầm cây guitar');marker={x:8,y:5};
  axe.act=async()=>{axe.gone=1;hero.carry='guitar';marker=null;blip(52,.8,.1,'sawtooth');await talk('Cây đàn nặng hơn vẻ ngoài.');f.harris=1;left()};
 });

 /* ---- TAKERU ---- */
 const takeru=person('takeru',3,7,'right',async()=>{
  if(f.takeru)return talk(...(K?[['takeru','ok','Cái đó… để trong tối thì thích hơn.'],'Cậu ấy nói xong thì cúi xuống xếp lại mấy cây bút chì.']:[['takeru','ok','Tớ viết thêm mục bốn rồi. Mục bốn là nghe.']]));
  await talk('Một tờ giấy rơi ra khỏi vở Takeru.','“1. Thời tiết. 2. Sữa đậu. 3. Đừng nói về thời tiết nữa.”',['takeru','panic','Đó là… bài tập. Môn… môn nói.']);
  await pick('takeru','worry','Cậu đọc hết chưa?','tak',[['Mục ba cậu làm tốt hơn rồi đó.',0,['takeru','smile','Thật hả? Hôm nay tớ chưa nói chữ “trời” lần nào.'],['takeru','worry','…Vừa nói mất rồi.']],['Với tớ thì cậu khỏi cần danh sách.',[1,1],['takeru','panic','…'],['takeru','smile','Vậy tớ… tớ giữ lại làm kỷ niệm.']],['Chưa, tớ chỉ thấy số thôi.',0,['takeru','smile','À. May quá.']]]);
  f.takeru=1;left()},{stay:1});
 const gift=async()=>{ // Takeru chủ động tới, đứng giữa lớp
  await goTo(hero,7,7,1.5);hero.dir='left';await goTo(takeru,6,7,1.1);takeru.dir='right';const tier=has('tak');
  await talk(['takeru','worry','Astra. Cậu… cậu ngủ được không?'],['takeru','worry','Cậu mặc áo dài tay à. Hôm nay nóng.'],['astra','ok','Tớ lạnh.'],['takeru','worry','…Ừ.']);
  const i=await pick('takeru','worry',tier>=2?'Tớ định nhắn thêm mà sợ làm cậu thức.':'Hôm qua tớ nói hơi dở. Xin lỗi cậu.','tak',[['Được. Nhờ nói chuyện với cậu đó.',[1,1],['takeru','smile','Nhờ… tớ á.']],['Được vài tiếng.',0,['takeru','worry','Vài là ba hay là năm?'],['takeru','ok','…Ba cũng được. Ba là có ngủ.']],['Cậu thức à? Mắt thâm kìa.',0,['takeru','panic','Không! Cái này là… bóng của gọng kính.']]]);
  if(tier>=3)await talk(['takeru','ok','Hôm trước cậu hỏi nếu đi được thì tớ rủ ai.'],['takeru','worry','Tớ có câu trả lời rồi. Nhưng mà… nhưng mà sắp vào tiết rồi.']);
  else if(tier>=2)await talk(['takeru','ok','Phòng tư vấn mở tới năm giờ. Tớ chỉ nói vậy thôi. Tớ không có ép.']);
  else await talk(['takeru','ok','Hôm nay căng tin có cháo. Ăn cháo thì… dễ ăn.']);
  song=null;await sleep(500);await talk('Takeru chìa tay ra. Trong lòng bàn tay là một chiếc móc khoá.');picture((()=>{const k=keyItem();return g=>k.draw(g)})());blip(88,.3,.05,'sine');await sleep(300);await talk(...(tier>=2?[['takeru','worry','Tớ đi ngang qua thấy nó. Rồi đi ngang lại. Bốn lần.']]:[['takeru','worry','Cái này… tớ thấy hợp với cậu. Với chìa khoá của cậu.']]));noPicture();
  for(const p of folk)if(p!=takeru)face2(p,hero.x,hero.y);await sleep(1300);
  await talk(...(H||!f.harris?[['harris','smile','Ồ…']]:[]),['takeru','panic','Chỉ là móc khoá thôi.'],['molly','cold','Dễ thương ghê.']);
  await ask('astra','ok','(Cả lớp đang nhìn.)',['Cảm ơn cậu.','Tớ móc vào cặp luôn nè.','…Đẹp ghê.']);await talk(['takeru','smile','Ừ.']);play('school');await goTo(takeru,3,7,1.6);takeru.dir='right';molly.dir='up';jarvis.dir='up';harris.dir='down';f.takeru=1};

 /* ---- MOLLY ---- */
 const molly=person('molly',5,7,'up',async()=>{
  if(f.molly)return talk(M?'Molly đang đọc một quyển khác.':'Molly cắt tờ báo tường ra, kẹp vào sách. Cắt rất thẳng.');
  if(!M){
   await talk('Báo tường tháng này có một bài thơ ngắn. Bên dưới ghi: “Mollie, lớp 11A3”.',['astra','ok','Ủa, in sai tên cậu rồi.'],['molly','ok','Ừm. In xong mới thấy.']);
   await pick('molly','ok','Không sao đâu, cũng gần đúng.','mol',[['Để tớ đi nói với ban báo.',1,['molly','worry','Đừng.'],['molly','ok','…Cậu nói thì họ sửa liền đó. Nên đừng.']],['Bài thơ hay mà.',0,['molly','ok','Cậu đọc rồi hả?'],['astra','worry','Ờ… đang đọc.'],['molly','smile','Có bốn câu thôi.']],['Mollie nghe cũng sang mà.',[0,1],['molly','smile','Ừ. Chắc hợp với ai khác.']],['Viết tay thêm vào là được.',0,['molly','ok','Viết rồi. Sáng nay ai lau mất.']]]);
   f.molly=1;return left()}
  if(S.f.book){await talk(['astra','ok','Sách của cậu nè. Xin lỗi, tớ giữ lâu quá.'],['molly','smile','Thôi, cậu giữ luôn đi. Tớ tặng cậu.'])}
  else await talk(['astra','worry','Quyển sách… tớ để quên ở nhà rồi.'],['molly','smile','Không sao. Cậu giữ luôn đi. Tớ tặng cậu.']);
  await pick('molly','ok','Dù gì cậu cũng cầm nó lâu hơn tớ rồi.','mol',[['Cậu thích quyển này lắm mà.',1,['molly','cold','…'],['molly','smile','Tớ thuộc rồi.']],['Cậu tặng vì hết muốn giữ chứ gì.',[0,1],['molly','smile','Cậu nghĩ nhiều quá.']],['Hôm nay hành lang đông ghê.',0,['molly','ok','Thế à? Tớ đọc sách nên không để ý.']],['Hôm qua… cái ảnh chụp màn hình…',0,['molly','smile','Máy tớ hay bị vậy mà.']]]);
  f.molly=1;left()},{stay:1});

 /* ---- JARVIS ---- */
 const jarvis=person('jarvis',8,10,'up',async()=>{
  if(f.jarvis)return talk(J?'Jarvis đã lật sang một trang trắng.':'Jarvis tẩy thêm một người nữa.');
  if(!J){
   await talk('Jarvis đang vẽ cả lớp. Trong tranh ai cũng quay lưng.',['astra','ok','Sao không vẽ mặt?'],['jarvis','cold','Quay mặt lại là người ta bắt đầu diễn.']);
   await pick('jarvis','ok','…','jar',[['Tớ ngồi đâu trong này?',0,'Jarvis chỉ vào một chỗ trống.',['jarvis','ok','Chưa vẽ. Khó.']],['(Kéo ghế ngồi xuống cạnh cậu ấy)',1,'Jarvis đặt một cây bút chì sang phía Astra.'],['Vẽ vui lên đi, ai cũng đang cười mà.',[0,1],['jarvis','cold','Ừ. Cậu cũng vậy.']],['Harris quay lưng mà vẫn thấy ồn.',0,['jarvis','ok','…Ừ.']]]);
   f.jarvis=1;return left()}
  song=null;const g={draw:(c,t)=>glimpse(c,g),cut:1,t0:tick};iv=g;$('item').hidden=false;$('item').classList.add('cut');$('itxt').textContent='';$('iopt').innerHTML='';await sleep(1500);blip(45,.08,.14);await sleep(700);noPicture();play('school');
  await pick('astra','worry','(…)','jar',[['Tối qua cậu gửi tớ…',0,['jarvis','cold','Ừ.']],['Trông ngầu xỉu! Cho tớ làm hình nền nha!',[0,1],['jarvis','cold','…Ừ. Hợp với màn hình lắm.']],['Cậu vẽ lúc ba giờ sáng à?',0,['jarvis','cold','Lúc đó yên.']],['Sao cậu ta lại bị kẹt?',1,['jarvis','cold','Cậu thấy là kẹt à.']]]);
  await talk(['astra','ok','Vì sao cậu vẽ cái đó?'],['jarvis','cold','Vì nghệ thuật thôi.'],'Cậu ấy rút một tờ giấy từ cuối sổ ra, đẩy qua bàn.');picture((c,t)=>blackhole(c,t));await sleep(300);await talk(['jarvis','ok','Cầm đi. Tớ nhớ rồi.']);noPicture();
  f.jarvis=1;left()},{stay:1});

 await light();
 if(crowd.length){await sleep(500);crowd.forEach(p=>p.dir='right');await sleep(800);crowd.forEach(p=>p.solid=0);await Promise.all([[10,10],[11,10],[10,11],[11,11]].map(([x,y],i)=>goTo(crowd[i],x,y,1.5)));crowd.forEach((p,i)=>{p.solid=1;p.dir=i%2?'left':'right'})}
 if(K)await gift();left();
},
async lesson(){
 enter('klass',2,10,'up');hero.carry=null;play('school');goal('');desks(Object.assign(['','','','','','',''],{nomilk:1}));
 const cô=person('teacher',8,3,'down',0);for(const[w,x,y]of[['molly',5,7],['takeru',5,10],['jarvis',8,10]])person(w,x,y,'up',0);if(!told('harris'))person('harris',8,7,'up',0);if(told('molly')){person('girlA',10,7,'left',0);person('stC',11,8,'left',0)}
 await light();
 const g=bgc.getContext('2d');g.setTransform(2,0,0,2,0,0);R(g,'#3e5a4e',53,8,102,26);g.fillStyle='#dfe9e2';g.font='9px "Itim",cursive';g.fillText('x² − 5x + 6 = 0',62,20);g.fillText('15 phút',112,31);
 await talk(['teacher','','Mười lăm phút. Bài này đầu năm mình làm rồi.'],['harris','worry','…Đầu năm nào vậy cô?'],['takeru','ok','Hai nghiệm đó. Dễ mà.'],['takeru','panic','Ý tớ là… dễ với ai học rồi.'],['astra','ok','Lần này mình làm cho đàng hoàng.']);
 await tietToan();await talk('Còn chín phút.');hero.dir='left';song=null;ghost=1;await sleep(1900);await talk(['astra','worry','…'],'Cậu ấy đứng ngoài cửa sổ. Tầng ba.',['astra','ok','(Cậu có biết làm không?)']);await sleep(700);ghost=0;await sleep(500);play('school');hero.dir='up';
 await talk(['teacher','','Astra. Em nhìn gì ngoài đó vậy?']);await ask('astra','ok','(Cả lớp quay lại.)',['Dạ, trời đẹp quá cô.','Dạ em đang nhẩm.','Dạ không có gì.']);await talk(['teacher','','Ừ. Nộp bài đi các em.'],'Astra nộp một tờ giấy toàn vết gạch.');
 await black('Hết tiết.');go('home2');
},
async home2(){
 marks=0;enter('night',5,9,'up');play('night');goal('Xem lại đồ được tặng');const t=S.f.told||['harris','takeru'],seen=[];let n=0;const sp=[[3,7],[7,7]];
 const text={harris:['Cây đàn được dựng vào tường. Nó không ngủ dưới đất.'],takeru:['Chiếc móc khoá.'],molly:S.f.book===false?['Quyển sách của Molly, vẫn ở trên kệ từ hôm trước. Giờ nó là của Astra.']:['Quyển sách của Molly.'],jarvis:['Tờ giấy vẫn còn mùi chì.']};
 thing(4,1,2,2,()=>talk('Cửa sổ. Trên kính chỉ có bụi.'));const cal=thing(7,0,1,3,()=>talk('Chưa có vạch nào.'),{top:'Cuốn lịch'});thing(8,0,2,3,()=>talk(['astra','ok','…Chào.']),{top:'Cái gương'});thing(0,1,4,2,()=>talk('Góc poster lại bong ra.'));thing(6,3,4,2,()=>talk('Nhóm chat có 46 tin chưa đọc. 31 tin là của Harris.'),{desktop:'Bàn học'});thing(0,3,3,4,()=>talk(['astra','ok','Chưa buồn ngủ.']));thing(0,9,2,2,()=>talk('Kệ sách.'));thing(4,10,2,1,()=>talk('Ngoài phòng khách tối om.'));
 t.slice(0,2).forEach((w,i)=>{const[x,y]=sp[i],o=thing(x,y,1,1,async()=>{
  const second=!seen.includes(w)&&seen.length==1;if(!seen.includes(w))await talk(...text[w]);const it=GIFT[w].make();
  if(second)it.after=async()=>{song=null;$('itxt').textContent='';await sleep(500);await knock()};
  await inspect(it);if(!seen.includes(w)){seen.push(w);if(seen.length==2){ghost=1;goal('');hero.dir='up';await sleep(700);things.find(q=>q.x==4&&q.y==1).act=async()=>{marker=null;go('suit')};marker={x:4.5,y:1.6}}else goal('Xem món còn lại')}},{pic:GIFT[w].pic})});
 await light();await talk('7 giờ tối.');
},
async suit(){
 enter('night',5,3,'up');goal('');song=null;thing(4,1,2,2,0);await light();ghost=1;blip(50,.4,.06,'triangle');await sleep(900);
 await talk(['astra','worry','…'],['astro','','… rè … tớ có mang theo cái này.']);play('title');
 await suitUp();$('item').hidden=true;await talk(['astra','ok','Sao lại có cỡ của tớ?'],['astro','','Có lâu rồi.']);
 canhWide('mu');song=null;for(let i=0;i<2;i++){blip(30,.8,.09,'sawtooth');await sleep(900);blip(27,.9,.07,'sawtooth');await sleep(900)}
 await talk(['astra','worry','Trong này nghe ồn ghê.'],['astro','','Cậu đang thở đó.']);await menu($('iopt'),['Nắm tay']);blip(64,.3,.08,'triangle');await sleep(300);go('c2moon');
},
/* hành tinh socola: phi hành gia chạy trước, bánh kẹo bị điều khiển, THE MED */
async c2moon(){
 goal('');const di=nguoiTruoc('astro',choDoi(BAN.socola),{loi:['… rè … nhanh lên.','… rè … lối này.','… rè … sông ngọt lắm. Đừng nếm.','… rè … còn một đoạn nữa.','… rè … đừng uống gì hết.']});let day=0;
 const p=tran({ban:BAN.socola,chu:{a:'keomut',b:'keodeo',c:'banhquy'},nen:'choc',boss:'med',nhac:'run',nguoi:()=>[di],luat:(tr,dt)=>{di.buoc(tr,dt);if(!day&&tr.E.some(e=>e.chet&&e.tinh)){day=1;tr.dung++;talk('Cái kẹo mở mắt ra. Hai vòng xoáy biến mất.',['astra','worry','Ơ… cậu tỉnh rồi hả?']).then(()=>tr.dung--)}},
  vaovung(tr,z){goal(['Đuổi theo phi hành gia','Đuổi theo phi hành gia','Qua sông','Tìm đường qua cổng kẹo','Có thứ gì đó rất to ở phía trên',''][z]||'')},
  manh:{1:()=>talk('Một ổ bánh mì cắm thẳng xuống đất, như một cái cọc.',['astra','ok','Ai chấm dở rồi bỏ lại đây vậy?']),
   2:()=>talk('Một chiếc thuyền bánh quy mắc bên bờ sông. Đằng mũi đã bị cắn mất một nửa.',['astra','worry','…Chuyện này mình nghe rồi. Mà không nhớ khúc sau.']),
   3:()=>talk('Một vỉ thuốc rỗng, to bằng cánh cửa.',['kid','smile','Mẹ ăn kẹo hả?'],['me','','Ừ. Kẹo của mẹ.'],['kid','ok','Cho con với.'],['me','','Kẹo này đắng.'],['astra','down','…']),
   4:()=>talk('Một cái ly nhựa có in mặt cười. Còn nửa ly nước. Mép ly dính một vệt son.',['kid','ok','Ba ơi, mẹ ngủ từ sáng tới giờ.'],['dad','','Suỵt. Để mẹ ngủ.']),
   P:()=>talk('Một mảnh giấy bạc gói socola, mắc giữa hai cây kẹo.','Astra vuốt phẳng, cho vào túi áo.')},
  hinhmanh:{1(g,x,y){R(g,INK,x-4,y-17,8,18);R(g,'#d9a566',x-3,y-16,6,16);R(g,'#b07a42',x-3,y-12,6,1);R(g,'#b07a42',x-3,y-8,6,1)},2(g,x,y){R(g,INK,x-10,y-8,20,8);R(g,'#d9a566',x-9,y-7,18,5);R(g,'#5d3424',x-4,y-6,2,2);R(g,'#5d3424',x+3,y-5,2,2);R(g,'#e7b98d',x+6,y-8,5,5)},3(g,x,y){R(g,INK,x-9,y-14,18,15);R(g,'#c8cfd6',x-8,y-13,16,13);for(let i=0;i<6;i++)R(g,'#8a94a6',x-6+i%3*5,y-11+(i/3|0)*6,3,4)},4(g,x,y){R(g,INK,x-6,y-13,12,14);R(g,'#fff6e0',x-5,y-12,10,12);R(g,'#9fd0e0',x-5,y-6,10,6);R(g,INK,x-3,y-9,1.6,1.6);R(g,INK,x+1.4,y-9,1.6,1.6);R(g,INK,x-3,y-5,6,1);R(g,'#c9384a',x+1,y-13,4,1.6)},P(g,x,y,t){R(g,INK,x-6,y-9,12,10);R(g,'#dfe6ee',x-5,y-8,10,8);R(g,'#fff',x-4+(t*6|0)%6,y-8,2,8);R(g,'#8a3a4a',x-5,y-3,10,3)}}}),tr=TR;
 tr.dung++;await light();if(!tr.tiep){await talk(['astra','panic','…Mình đang đứng trên socola.'],['astro','','… rè … theo tớ.']);await talk(['astra','worry','Này! Chờ với!'],'Mấy cái kẹo quay lại. Mắt chúng xoáy tròn.');goal('Đuổi theo phi hành gia')}tr.dung--;
 await p;S.f.candy=1;go('c2tau');
},
async c2tau(){
 chiTranhThoi();canhWide('tau');play('title');await light();await sleep(900);
 await talk('Phi hành gia gom vỏ thuốc, ống hút, bánh quy. Gõ gõ. Vặn vặn.','Thành một con tàu.',['astra','smile','Cậu biết làm tàu luôn hả?'],['astro','','… rè … bay được. Chắc vậy.'],['astra','ok','Vậy mình đi thôi.']);
 await talk('Bên trong chỉ có một cái ghế.',['astra','worry','…Còn cậu?'],['astro','','Tàu này chỉ đi được một người.']);
 await ask('astra','worry','(…)',['Vậy để tớ ở lại.','Chen vào cũng được mà.','Cậu làm tàu sai rồi.']);
 await talk(['astro','','… rè …'],['astro','','Ở nhà có người đang đợi.'],['astra','down','…Ai?'],'Cửa tàu đóng lại.');song=null;blip(30,1.4,.2,'sawtooth');blip(34,1.4,.12,'sawtooth');sfx('ẦM',50,36);await sleep(900);
 canhWide('bay');await sleep(700);await pause(3400);await talk(['astra','panic','Này! Cậu làm sao mà về?'],'Cậu ấy giơ tay lên. Không rõ là vẫy, hay là che nắng.','Nhỏ dần.');await pause(1800);await black();noPicture();go('dawn');
},
async papa(){
 enter('kid',4,6);hero.hide=1;play('papa');goal('');const kid=person('kid',1.2,4,'down',0,{lie:1}),ba=person('dad',3,5,'left',0);
 await light();await sleep(700);await knock();
 await talk(['kid','smile','Ai đó?'],['dad','','Phi hành gia đây. Cho tôi hạ cánh nhờ.'],['kid','smile','Hôm nay hạ cánh ở đâu?'],['dad','','Để xem bản đồ nào… À. Hành tinh socola.']);
 picture(tale(0));await talk(['dad','','Ở đó núi là socola. Mưa cũng là socola. Người ta ra đường không mang dù, mang bánh mì.'],['kid','smile','Để chấm!'],['dad','','Để chấm.']);
 picture(tale(1));await talk(['dad','','Phi hành gia chèo thuyền bánh quy qua sông. Tới giữa sông thì đói bụng.'],['kid','panic','Đừng ăn thuyền!'],['dad','','Ăn mất một nửa rồi.']);
 picture(tale(2));await talk(['kid','smile','Rồi sao nữa?'],['dad','','Thì vừa bơi vừa uống.']);
 picture(tale(3));await talk(['dad','','Trước khi về, phi hành gia bẻ một miếng núi, gói lại, bỏ vào túi áo.'],['kid','ok','Để ăn dọc đường hả ba?'],['dad','','Không. Ở nhà có người đang đợi.']);
 noPicture();await sleep(500);await talk(['kid','ok','Nó có chảy mất không?'],['dad','','Có. Vẫn phải mang về.'],['kid','smile','Vậy mang về cho con nha.'],['dad','','Ừ. Cho con.']);
 song=null;for(let i=0;i<2;i++){for(let j=0;j<6;j++){blip(j%2?79:83,.07,.05);await sleep(70)}await sleep(600)}ba.dir='down';await sleep(900);
 await talk(['dad','','Ba nghe điện thoại một chút.'],['kid','worry','Còn hành tinh đồ chơi nữa mà.'],['dad','','Mai. Mai ba kể tiếp.']);
 await walk(ba,'right down down down down',.9);ba.hide=1;room.dim=1;blip(46,.2,.1,'triangle');await sleep(1300);await talk(['dad','','Dạ, em nghe anh.']);await sleep(900);await talk(['dad','','…Dạ. Thứ Hai này hả anh?']);await sleep(1500);go('dawn2');
},
async dawn(){ // tỉnh dậy
 marks=0;enter('night',1.2,4,'down');hero.lie=1;goal('');song=null;afterRoom();const coat=thing(5,8,1,1,async()=>{marker=null;goal('');await talk('Trong túi áo khoác có một tờ giấy bạc, gấp nhỏ.');await inspect(foilItem());go('papa')},{pic:'coat'});
 await light();await sleep(500);blip(62,.1,.08);hero.hide=0;Object.assign(hero,{x:3,y:4,fx:3,fy:4,lie:0,dir:'up'});await talk(['astra','panic','…!']);await sleep(700);hero.dir='down';await sleep(700);
 await talk('4 giờ 12.',['astra','panic','…'],['astra','down','…']);play('night');goal('Áo khoác');marker={x:5,y:7.3};
},
async dawn2(){ // sau khi nhớ ra
 marks=0;enter('night',5,9,'up');play('night');goal('');afterRoom();thing(5,8,1,1,()=>talk('Tờ giấy bạc đã gấp lại như cũ.'),{pic:'coat'});
 things.find(o=>o.top=='Cuốn lịch').act=async()=>{marker=null;goal('');await talk('Cây bút bạc nằm dưới sàn. Astra nhặt nó lên.');marks=1;paintRoom();blip(74,.9,.12,'sine');await sleep(1600);await black();finish(2)};
 await light();await sleep(900);await talk(['astra','down','…']);goal('Cuốn lịch');marker={x:7,y:1};
},


});
