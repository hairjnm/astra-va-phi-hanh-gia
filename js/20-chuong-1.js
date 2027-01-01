Object.assign(scenes,{
/* ==================== CHAPTER 1 ==================== */
async morning(){
 marks=7;enter('bed',4,7);play('morning');goal('Chuẩn bị đi học');
 thing(7,0,1,3,()=>talk('Bảy vạch bút bạc.',['astra','down','…Bảy.']),{top:'Cuốn lịch'});
 thing(8,0,2,3,async()=>{canhWide('guong');await sleep(500);await talk('Kẻ mắt từ hôm qua. Trông như cố ý.',['astra','ok','Cũng ngầu. Nếu đừng nhìn lâu quá.']);noPicture()},{top:'Cái gương'});
 thing(4,1,2,2,()=>talk('Trời sáng, gió nhẹ. Dưới đường có người dắt chó đi dạo.'));
 thing(0,1,4,2,()=>talk('Poster một ban nhạc mà cả trường chỉ có Astra và Harris nghe.',['astra','smile','Harris bảo tháng sau sẽ chơi được đoạn solo.'],['astra','smile','Cậu ấy nói câu đó bốn tháng rồi.']));
 thing(6,3,4,2,()=>talk('Blog vẫn mở. Một tấm ảnh bầu trời, 212 lượt thích.','Bình luận mới nhất: “ảnh đẹp, bạn là ai vậy?”','Ngăn kéo bàn hé ra một chút. Astra đẩy nó vào.'),{desktop:'Bàn học'});
 thing(0,3,3,4,()=>talk(['astra','down','Nằm thêm năm phút là thành năm tiếng mất.']));
 thing(0,9,2,2,async()=>{await talk('Truyện tranh, đĩa CD cũ, một quyển Molly cho mượn từ học kỳ trước.');const i=await ask('astra','ok','“Hoá Thân”. Giấy nhớ vẫn kẹp ở chỗ cũ.',['Mở ra xem','Để đó']);if(i)return;await inspect(sachItem());S.f.doc=1;await talk(['astra','down','…'],['astra','worry','Phải trả cho Molly thôi.'])},{top:'Kệ sách'});
 thing(4,10,2,1,0,{solid:0,step:async()=>{await talk(['astra','ok','Rồi.'],['astra','smile','…'],['astra','ok','Được rồi. Đi thôi.']);go('hall')}});marker={x:5,y:10};
 await light();await talk('6 giờ 40 sáng.');
},
async hall(){
 enter('hall',1,5,'right');play('school');goal('Tới lớp ở cuối hành lang');let seen=0,met=0;
 const girls=async()=>{if(met++)return talk(['girlB','','Tụi mình đang nói chuyện bài tập ấy mà.']);
  await talk(['girlA','','…cả đống khuyên như vậy mà cô cũng không nói gì.'],['girlB','','Suỵt.']);
  await pick('girlA','','A, Astra! Khuyên xinh ghê nha.','',[['Cảm ơn.',0,['girlA','','Ừ, hợp với cậu lắm.']],['Muốn đeo thử không?',0,['girlA','','Ơ… thôi. Tai tớ dễ bị dị ứng.']],['(Gật đầu rồi đi tiếp)',0,['girlB','','…Thấy chưa.']]]);await talk('Phía sau có tiếng cười.')};
 person('girlA',5,4,'right',girls,{stay:1});person('girlB',6,4,'left',girls,{stay:1});
 thing(4,0,2,3,()=>talk('Tủ của Astra. Có một mẩu giấy ghi “kỳ”. Ai đó đã vẽ thêm vào cho thành một con mèo.',['astra','smile','Nét này quen.']));
 thing(11,0,3,3,()=>talk('CLB Guitar: đêm nhạc cuối tháng. Chữ HARRIS to gấp đôi những cái tên còn lại. Mép giấy còn dính bút dạ.'));
 thing(9,3,1,1,()=>talk('Chậu cây của trường. Đất khô, nhưng lá mới vẫn mọc.'));thing(15,3,2,1,()=>talk('Ghế dài. Có một vệt sữa đậu khô, tròn đúng bằng đáy hộp.'));
 thing(15,3,1,5,0,{solid:0,step:async()=>{if(seen)return;seen=1;song=null;ghost=1;await sleep(1100);await talk(['astra','panic','…']);ghost=0;await sleep(600);await talk(['astra','down','…Trễ mất.']);play('school')}});
 thing(19,2,2,1,async()=>go('mythuat'));marker={x:20.2,y:1};
 await light();
},
async mythuat(){ // tiết một: vẽ thứ mình nhìn nhiều nhất
 enter('klass',2,10,'up');play('morning');goal('');marker=null;const f={};desks(Object.assign(['Mặt bàn có vết màu của lớp trước.','Cây thước của Molly. Nhãn tên dán ngay ngắn.','Bàn của Harris. Giấy nháp vò thành ba cục.','Bàn của Astra.','Bàn của Takeru. Bút chì chuốt nhọn hết.','Bàn của Jarvis. Cục tẩy chưa dùng lần nào.','Bàn trống.'],{nomilk:1}));
 const F={};const left=()=>{const n=BAN4.filter(k=>f[k]).length;goal(n<4?`Xem tranh của mọi người (${n}/4)`:'Về chỗ ngồi');if(n==4)marker={x:2,y:9}};
 const xem=(w,lead,key,q,L,sau)=>async()=>{if(!S.f.vexong)return talk(NAME[w]+' đang vẽ. Một tay che lại.');if(f[w]){const i=await ask(w,'ok','…',['Cho tớ xem lại','Thôi']);if(i)return;xemTranh(w);await pause(5200);noPicture();return}
  await talk(...lead);xemTranh(w);await sleep(900);await pause(3600);await pick('astra','ok',q,key,L);noPicture();if(sau)await talk(...sau);f[w]=1;left()};
 const cô=person('teacher',8,3,'down',()=>talk(['teacher','','Không có tranh nào sai. Chỉ có tranh chưa ký tên.']),{stay:1});
 F.harris=person('harris',8,7,'up',xem('harris',[['harris','smile','Đề là thứ mình nhìn nhiều nhất mà. Tớ nhìn gương.']],'har','(Nói gì về bức tranh đây?)',[['Giống. Mà ngoài đời cậu còn sáng hơn.',1,['harris','smile','Thấy chưa. Khiêm tốn quá nên vẽ tối lại.']],['Hàng đầu sao lại trống một chỗ?',0,['harris','ok','…Chỗ đó tớ vẽ thiếu.'],'Harris lấy cổ tay che góc tranh.'],['Đằng sau là mặt trời hay cái quạt máy?',[0,1],['harris','ok','Hào quang. HÀO QUANG.'],'Mấy bạn bàn bên cười.'],['(Im lặng một lúc lâu)',0,['harris','worry','Sao? Nói gì đi chứ.']]]));
 F.takeru=person('takeru',5,10,'up',xem('takeru',['Takeru úp tờ giấy xuống. Rồi lật lên. Rồi lại úp xuống.',['takeru','panic','Tớ vẽ… vẽ theo đề thôi.']],'tak','(Nói gì về bức tranh đây?)',[['Sáu với năm. Đúng luôn.',[1,1],['takeru','smile','Tớ đếm lại ba lần.']],['Cậu đếm số lần tớ nhìn cửa sổ hả?',0,['takeru','panic','Không đếm! Tự… tự nhớ thôi.']],['Bỏ bớt chữ đi thì đẹp hơn đó.',[0,-1],['takeru','worry','Bỏ… Ừ. Để tớ bỏ.'],'Cậu ấy gấp tờ giấy làm bốn, cất vào ví.'],['Một mét sáu hai là đo bằng gì?',[1,1],['takeru','ok','Bằng cửa lớp. Cậu hay đứng ngay dưới cái khung.'],['takeru','panic','Tiện mắt! Tiện mắt thôi!']]]));
 F.molly=person('molly',5,7,'up',xem('molly',['Tranh của Molly không lem chỗ nào. Dưới lớp màu vẫn còn ô vuông kẻ sẵn.',['molly','ok','Tớ không biết vẽ ai nên vẽ cậu.']],'mol','(Nói gì về bức tranh đây?)',[['Cậu vẽ tớ đẹp hơn tớ rồi.',1,['molly','smile','Tớ chỉ chép lại thôi.']],['Người đứng cạnh là ai vậy?',[1,-1],['molly','ok','À. Vẽ dư.'],['molly','ok','Lấn ra ngoài giấy nên thôi.']],['Thẳng ghê. Như in ra ấy.',[0,1],['molly','ok','Ừm.'],['molly','cold','Người ta cũng hay nói vậy.']],['(Giơ lên cho cả lớp xem)',[0,2],'Cả lớp quay lại.',['girlB','','Ủa, tranh của Astra hả? Đẹp ghê.'],['molly','smile','…Ừ. Của Astra đó.']]]));
 F.jarvis=person('jarvis',8,10,'up',xem('jarvis',['Jarvis không ký tên.',['jarvis','cold','Xem đi.']],'jar','(Nói gì về bức tranh đây?)',[['…Tớ trông như vậy hả?',1,['jarvis','cold','Lúc không ai gọi cậu thì vậy.']],['Sao không vẽ tớ cười?',[0,1],['jarvis','cold','Tuần này chưa thấy.'],['astra','smile','Tớ cười suốt mà!'],['jarvis','cold','Ừ.']],['Đẹp quá trời! Treo lên liền đi!',[0,1],['jarvis','cold','…'],'Jarvis kéo tờ giấy về phía mình.'],['(Nhìn thêm một lúc)',[1,-1],'Không ai nói gì.',['jarvis','ok','Chưa xong đâu.']]]));
 S.f.vexong=0;const ban=things.find(o=>o.x==2&&o.y==9);ban.act=async()=>{if(BAN4.filter(k=>f[k]).length<4)return talk('Bàn của Astra.');marker=null;goal('');await talk('Chuông reo.',['teacher','','Tranh cứ để lại. Cô treo cuối lớp.'],'Trong bốn bức, ba bức có cùng một khuôn mặt.');S.f.vexong=1;go('klass')};
 await light();await talk(['teacher','','Tiết một. Mỹ thuật.'],['teacher','','Đề dễ thôi. Vẽ thứ mà cả tuần nay các em nhìn nhiều nhất.'],['harris','smile','Em vẽ em được không cô?'],['teacher','','…Được.']);
 const o=await work(veTranh());S.f.tranh=o.net?o.anh():'';S.f.vexong=1;await goTo(cô,4,8,1.4);face2(cô,2,9);
 await talk(...(o.net?['Cô giáo dừng lại bên bàn Astra. Lâu hơn những bàn khác.',['teacher','','Ừm.'],['teacher','','Ký tên vào đi em.']]:['Tờ giấy vẫn trắng.',['teacher','','Trắng cũng được. Ký tên vào đi em.']]));await goTo(cô,8,3,1.5);cô.dir='down';await talk(['teacher','','Còn mười phút. Các em đi xem tranh của nhau đi.']);left()
},
async klass(){
 enter('klass',11,4,'down');play('school');marker=null;const f={};let part=1;
 const left=()=>{const n=['harris','takeru','molly'].filter(k=>f[k]).length;goal(n<3?`Chào mọi người (${n}/3)`:'Lại chỗ Jarvis');if(n==3)marker={x:7,y:9}};
 desks(['Ai đó khắc một hình trái tim rồi gạch đi.','Hai quyển sách của Molly, kẹp đầy giấy nhớ, xếp thẳng với mép bàn.','Bàn của Harris: ba cái pick guitar, không có bút.','Một hộp sữa đậu còn lạnh, đặt trên bàn Astra.','Bàn trống.','Sổ vẽ của Jarvis. Cậu ấy đang canh.','Bàn trống.']);
 thing(3,0,7,3,()=>talk('Trên bảng còn nguyên đồ thị của tiết trước.'));thing(5,3,3,1,()=>talk('Bàn giáo viên. Một chồng bài kiểm tra úp mặt xuống.'));
 const harris=person('harris',8,5,'down',async()=>{
  if(part==2){if(f.h2)return talk(['harris','worry','Mà này. Có gì thì cứ gọi. Tớ thức khuya lắm.']);f.h2=1;return pick('harris','ok','Đêm nhạc cuối tháng, cậu ngồi hàng đầu nha. Tớ để dành ghế rồi.','har',[['Tớ sẽ là người hét to nhất.',1,['harris','smile','Đó! Phải có người hiểu chuyện như vậy chứ.']],['Có ghế nào gần cửa không?',0,['harris','ok','Gần cửa thì chỉ nghe được tiếng trống thôi.'],['harris','worry','…Mà thôi, để tớ xem.']],['Để xem đã.',0,['harris','ok','“Để xem đã” là “có” nói chậm. Chốt nha.']]])}
  if(f.harris)return talk(['harris','ok','Khoan, đừng làm phiền. Thiên tài đang tìm vần.']);
  await pick('harris','smile','Astra! Đúng lúc. Tớ vừa viết xong bài hay nhất thập kỷ.','har',[['Thập kỷ này á? Tớ tin.',1,['harris','smile','Thấy chưa! Cả trường này chỉ có cậu là có gu.']],['Tuần trước cậu cũng viết xong bài hay nhất thập kỷ.',[0,1],['harris','ok','Đó là thập kỷ trước.']],['Có lời chưa, hay mới có tên cậu?',0,['harris','ok','Có tên tớ là coi như xong một nửa rồi.']]]);
  for(const n of[64,67,71,74,71,67,76,74,0,63,64]){if(n)blip(n,.16,.06,'sawtooth');await sleep(n==0?330:120)}
  await pick('harris','ok','Sao? Nói thật đi, tớ chịu được.','har',[['Hay nhất trường luôn.',1,['harris','smile','Trường thôi hả? Thôi được, từ từ rồi lên.']],['Đoạn giữa bị hụt một nhịp.',[1,-1],['harris','ok','Hụt là cố ý. Nghệ thuật đó.'],'Harris viết lên cổ tay: “đoạn giữa”.'],['Hay. Con mèo nhà tớ cũng hát được bài này.',[0,1],['harris','ok','Nhà cậu làm gì có mèo.'],['harris','worry','…']],['Ngón tay cậu dán ba miếng băng rồi kìa.',0,['harris','ok','Rockstar mà.'],['harris','worry','…'],['harris','ok','Nghe lại đoạn đầu không?']]]);
  const i=await pick('harris','ok','Đặt tên bài giùm tớ đi. Cậu chọn là tớ dùng thật.','har',[['“Bảy ngày”',0,['harris','ok','Nghe buồn mà hay. Bảy ngày gì vậy?'],['astra','smile','Nghe xuôi tai thôi.']],['“Mèo trên tủ sắt”',0,['harris','smile','Ha! Bài này phải có tiếng mèo thật.']],['“Harris vĩ đại”',1,['harris','smile','Cuối cùng cũng có người nói ra.']]]);
  S.f.song=['Bảy ngày','Mèo trên tủ sắt','Harris vĩ đại'][i];f.harris=1;left()});
 const takeru=person('takeru',3,6,'right',async()=>{
  if(part==2){if(f.t2)return talk(['takeru','worry','Cậu… về cẩn thận nhé.']);f.t2=1;return pick('takeru','worry','Tớ không hỏi gì đâu. Chỉ là hộp sữa đậu, cậu nhớ uống nhé.','tak',[['Uống chung không? Có hai ống hút mà.',1,['takeru','panic','Hai… à. Ừ. Hai ống hút.'],['takeru','smile','…']],['Tớ uống rồi. Ngon lắm.',0,['takeru','smile','Vậy à. Vậy thì tốt.']],['Để mai.',0,['takeru','ok','Ừ. Mai cũng được. Hạn tới thứ Năm.']]])}
  if(f.takeru)return talk(['takeru','ok','Hành tinh này quay một vòng mất ba mươi ba ngày. Một tháng chỉ có một buổi sáng.']);
  await pick('takeru','worry','A, Astra. Chào. Hôm nay… trời hôm nay… có trời.','tak',[['Trời đẹp vậy mà cậu nhìn đi đâu thế?',1,['takeru','panic','Tớ nhìn… tớ nhìn trời mà.'],'Takeru quay ra cửa sổ.'],['Ừ. Trời thì ngày nào cũng có.',0,['takeru','ok','Ừ nhỉ. May ghê.']],['Cậu tập câu đó bao lâu rồi?',0,['takeru','worry','Từ… từ cổng trường.']]]);
  await pick('takeru','ok','À, có ai để sữa đậu trên bàn cậu ấy. Tớ không biết ai. Tớ chỉ thấy vậy thôi.','tak',[['Người đó nhớ đúng vị tớ thích. Để ý kỹ ghê.',[1,1],['takeru','smile','Chắc… chắc người ta nhớ lâu.'],['takeru','worry','Cậu… cậu uống đi kẻo hết lạnh.']],['Cảm ơn cậu nhé, Takeru.',0,['takeru','smile','Tớ đâu có… à. Ừ. Không có gì.']],['Chắc ai đó để nhầm.',0,['takeru','down','Ừ… chắc vậy. Nhưng mà, cậu cứ uống đi.']]]);
  await talk('Trên bàn Takeru là một quyển thiên văn, mở ở trang có hành tinh màu xanh.',['takeru','ok','Cái này toàn nước. Cách mình hơn một trăm năm ánh sáng.']);
  await pick('takeru','ok','Không có đất liền luôn.','tak',[['Nếu đi được thì cậu rủ ai?',1,['takeru','panic','Tàu… tàu chắc chỉ có hai chỗ.'],['astra','smile','Tớ có hỏi mấy chỗ đâu.']],['Ở đó thở bằng gì?',0,['takeru','smile','Thật ra là không thở được. Áp suất, nhiệt độ, với cả… à. Xin lỗi. Tớ nói nhiều quá.']],['Nghe yên tĩnh nhỉ.',0,['takeru','ok','Ừ.'],['takeru','worry','…']]]);
  f.takeru=1;left()});
 const molly=person('molly',5,7,'up',async()=>{
  if(part==2)return f.m2?talk('Molly lật sang trang khác. Rồi lật lại.'):(f.m2=1,pick('molly','ok','Cậu đỡ chưa?','mol',[['Đỡ gì cơ?',0,['molly','ok','Toán ấy.']],['Ừ. Cảm ơn cậu đã hỏi.',1,['molly','ok','…Không có gì.'],['molly','worry','…'],['molly','ok','Cậu che mất đèn rồi.']],['Lúc nãy cậu thấy ồn hả?',0,['molly','cold','Tớ nói gì đâu.']]]));
  if(f.molly)return talk(['molly','ok','Ừm. Tớ đọc nốt chương này đã.']);
  await pick('molly','ok','Chào cậu. Khuyên mới à?','mol',[['Cái này tớ đeo từ hè rồi.',0,['molly','ok','Vậy à. Ai cũng khen ha.']],['Cậu đeo thử không? Hợp với cậu đó.',1,['molly','worry','Tớ á?'],['molly','smile','…'],['molly','cold','Thôi. Người ta nhìn.']],['Ừ, mới.',0,['molly','ok','Hè cậu cũng nói là mới.']]]);
  await pick('astra','ok','(Molly giữ một ngón tay ở trang đang đọc.)','mol',[['Cậu đang đọc gì thế?',1,['molly','ok','Chuyện một cô gái không ai nhớ tên.'],['astra','ok','Cuối cùng có ai nhớ không?'],['molly','smile','Cậu là người đầu tiên hỏi khúc cuối đó.'],['molly','ok','Tớ không kể đâu.']],['Quyển Hoá Thân mượn cậu, mai tớ trả nhé.',0,['molly','ok','Không vội đâu. Tớ cũng quên mất rồi.'],['molly','ok','Trang có giấy nhớ, cậu đừng làm rơi.']],['Cậu lúc nào cũng đọc ha. Giỏi ghê.',0,['molly','ok','Ừm.'],['molly','cold','Giỏi gì đâu.']]]);
  if(S.f.doc)await talk(['astra','ok','Khúc quả táo, tớ đọc rồi.'],['molly','ok','Ừm. Cậu thấy sao?']),await pick('molly','ok','…','mol',[['Tội anh ấy quá.',0,['molly','ok','Ừ.'],['molly','cold','Mà cả nhà anh ấy cũng tội.']],['Sao không ai lấy quả táo ra?',1,['molly','worry','Chắc tại nhìn ghê quá.'],['molly','ok','Khác người quá thì người ta sợ chạm vào.']],['Cậu đánh dấu trang đó làm gì?',0,['molly','ok','Để nhớ.'],['astra','ok','Nhớ gì?'],['molly','smile','Nhớ số trang.']]]);
  f.molly=1;left()});
 const jarvis=person('jarvis',8,8,'down',async()=>{
  if(part==2)return talk(['jarvis','cold','…Toán hả.'],['astra','smile','Toán.'],['jarvis','cold','Ừ.']);
  if(!(f.harris&&f.takeru&&f.molly)){if(f.j1)return talk('Jarvis vẫn đang vẽ.');f.j1=1;await pick('astra','ok','(Jarvis đang vẽ dở.)','jar',[['(Đứng xem, không nói gì)',1,'Một lúc sau, quyển sổ nhích qua một chút.'],['Vẽ gì thế?',0,['jarvis','cold','Chưa biết.']],['Lại vẽ tớ nữa hả?',0,['jarvis','cold','Không. Lần này là con chó.']],['Vui lên coi! Vẽ cái gì vui vui đi!',[0,1],['jarvis','cold','Cậu vẽ thử đi.'],['astra','smile','Haha.']]]);return}
  marker=null;goal('');await talk(['jarvis','cold','Astra. Xem này.'],'Một con chó nằm sát hàng rào. Hàng rào rất thấp.',['astra','ok','Sao nó không bước qua?'],['jarvis','cold','Tớ vừa đọc về cái này. “Learned helplessness”.'],['harris','ok','Tên ban nhạc hả?']);
  takeru.stay=1;await Promise.all([walk(takeru,'down down right right right',1.4),walk(harris,'right down down',1.2)]);takeru.dir=harris.dir=molly.dir='down';hero.dir='up';harris.dir='left';takeru.dir='right';
  await talk(['jarvis','cold','Người ta làm nó đau, ở chỗ nó không trốn được. Nhiều lần.'],['jarvis','cold','Xong rồi mở cửa.'],['jarvis','cold','Nó vẫn nằm yên.'],['harris','worry','…Trời, đang giờ ra chơi mà ông.'],['jarvis','cold','Dạo này cậu có ổn không?']);
  await ask('astra','ok','(Trả lời đi.)',['Ổn mà.','Tớ ổn, thật đấy.','Không.'],[0,1]);
  song=null;await sleep(600);await talk(['astra','blank','Không.']);await sleep(900);await talk(['takeru','worry','…Astra?'],['harris','worry','Khoan. “Không” là sao?'],['takeru','panic','Từ bao giờ? Cậu có ngủ được không? Cậu ăn gì chưa?'],['harris','worry','Kể đi. Tụi tớ nghe nè.'],['astra','panic','…']);
  play('panic');await eyes();play('school');
  await talk(['astra','smile','Trời ơi, mặt mấy cậu kìa! Ý tớ là bài kiểm tra Toán.']);
  await ask('astra','smile','(Nói thêm gì đó đi.)',['Tớ được ba điểm.','Ai cho tớ chép với.','Haha.']);
  await talk(['harris','smile','Làm hết hồn! Toán thì tớ cũng không ổn từ năm lớp sáu.'],['takeru','worry','À… Toán. Tớ kèm cậu nhé.'],['harris','ok','Kèm tớ luôn đi. À mà đêm nhạc ấy…']);molly.dir='left';await sleep(500);await talk(['astra','smile','Molly, cậu cũng đi chứ?'],['molly','cold','…'],['molly','ok','Sắp vào tiết rồi.']);jarvis.dir='down';await sleep(500);await talk(['takeru','worry','…']);
  part=2;goal('Nói thêm với mọi người, hoặc ra cửa để về');thing(12,4,1,1,0,{solid:0,step:async()=>{await talk('Bốn tiết học trôi qua.');go('night')}});marker={x:12,y:4};
 },{stay:1});
 left();await light();await talk('Giờ ra chơi.');
},
async night(){
 marks=7;enter('night',5,9,'up');play('night');goal('Về nhà');marker=null;let n=0;const f={};
 const mark=k=>{if(!f[k]){f[k]=1;n++;if(n>=2){goal('Lại gần giường');marker={x:1.5,y:4.5}}}};
 thing(6,3,4,2,async()=>{await talk('Nhóm chat “4 người và 1 con mèo”.',['harris','smile','“ai làm toán chưa cho xin tinh thần”'],['takeru','worry','“Astra về nhà chưa? Cậu về tới thì nhắn một chữ thôi cũng được.”']);
  await ask('astra','down','(Gõ gì đó đi.)',['“tớ về rồi”','“tớ về rồi :)))”','“thật ra hôm nay tớ không đùa”'],[2]);await talk('Đã gửi.','Hai giây sau, Takeru thả tim.');mark('phone')},{desktop:'Bàn học'});
 thing(7,0,1,3,async()=>{await talk('Bảy vạch. Còn một tiếng nữa là tám.','Cây bút bạc nằm ngay đó.');mark('cal')},{top:'Cuốn lịch'});
 thing(4,1,2,2,async()=>{song=null;ghost=1;await sleep(900);await talk(['astra','worry','Cậu lại tới à.']);ghost=0;await sleep(500);play('night');mark('win')});
 thing(8,0,2,3,()=>talk(['astra','blank','…'],['astra','blank','Hôm nay làm tốt lắm.']),{top:'Cái gương'});
 thing(0,1,4,2,()=>talk('Trên poster, ban nhạc vẫn đang gào. Không có tiếng.'));thing(0,9,2,2,()=>talk('Quyển sách của Molly vẫn ở đó.'));
 thing(4,10,2,1,()=>talk('Ngoài phòng khách chỉ có tiếng tủ lạnh.'));
 thing(0,3,3,4,async()=>{if(n<2)return talk(['astra','down','Chưa muốn nằm xuống.']);
  goal('');marker=null;await goTo(hero,3,4,1.3);Object.assign(hero,{x:1.2,y:4,fx:1.2,fy:4,t:1,dir:'down',lie:1});await sleep(900);await talk(['astra','down','Tối nay ồn quá.']);song=null;await sleep(1600);await talk(['astra','blank','…']);
  Object.assign(hero,{x:3,y:4,fx:3,fy:4,t:1,lie:0,dir:'right'});await sleep(500);await goTo(hero,6,5,.8);hero.dir='up';await sleep(700);blip(36,.25,.1,'triangle');picture(drawer);await sleep(1800);
  await talk('Con dao rọc giấy nằm dưới cùng.');await ask('astra','blank','…',['Đóng ngăn kéo lại.','Nhắn cho ai đó.','…'],[0,1]);await sleep(300);$('fade').classList.add('on');await sleep(900);noPicture();
  for(let i=0;i<3;i++){sfx('tách',42+i*8,46+i%2*4);blip(88,.03,.09);await sleep(620)}await sleep(2400);
  hero.hide=1;canhWide('san');await light();await sleep(900);await talk(['astra','down','…'],['astra','down','Bảy.'],['astra','down','Được có bảy.']);
  await black();noPicture();await knock();await sleep(500);go('sea')});
 await light();await talk('11 giờ đêm.');
},
async sea(){
 enter('sea',8,24,'up');play('sea');goal('');marker=null;let got=0;
 const astro=person('astro',8,21,'down',async()=>{
  if(got<7)return talk(['astro','','… rè … cậu làm rơi mấy thứ.']);
  marker=null;await talk(['astra','down','Mấy vạch này… không tính nữa đâu.'],['astro','','… rè … có ốc sên không?'],['astra','ok','Hả?'],['astro','','Ngày một.'],['astra','ok','…Có. Nó bò qua cửa sổ.'],['astro','','Vậy là có ngày một.']);
  await pick('astra','ok','(Nói gì đây?)','',[['Cậu là ai?',0,['astro','','… rè … rè …'],['astra','worry','Tớ nghe không rõ.']],['Sáng nay ở hành lang là cậu à?',0,['astro','','Cậu đi nhanh quá.']],['(Không nói gì)',0,['astro','','…'],['astro','','Ừ.']]]);
  goal('Đi theo');marker={x:9,y:13.4};astro.solid=0;const dy=astro.y-14;await walk(astro,'right '+'up '.repeat(dy).trim(),1.5);astro.solid=1;astro.dir='down';fence.act=cross;astro.act=()=>talk(['astro','','… rè … thấp mà.']);
 });
 const cross=async()=>{marker=null;goal('');await talk('Hàng rào chỉ cao tới đầu gối.');fence.gone=1;await walk(astro,'up up',.8);astro.dir='down';await talk(['astro','','Không được thì ngồi đây một lúc.']);await sleep(700);await walk(hero,'up up',.7);dog.dir='right';dog.awake=1;await talk(['astra','panic','…Ơ.']);await sleep(400);await walk(dog,'up up',1.6);
  canhWide('bien');await sleep(600);await pause(5200);noPicture();
  fence.gone=0;fence.act=()=>talk(['astra','ok','…Thấp thật.']);phone_.gone=0;goal('Có gì đó sáng ở phía chân trời');marker={x:8,y:9};astro.act=()=>talk(['astro','','Cái đó không phải gọi tớ.'])};
 const fence=thing(0,13,17,1,()=>talk('Hàng rào chỉ cao tới đầu gối.',['astra','down','…']),{fence:1});
 const dog=person('dog',6,14,'down',()=>talk(dog.awake?'Nó vẫy đuôi, nước bắn tung toé.':'Con chó nằm sát hàng rào, mắt mở.'),{stay:1});
 const phone_=thing(8,9,1,1,async()=>{marker=null;goal('');await talk('Màn hình vẫn sáng. Con trỏ vẫn nhấp nháy.',['astra','down','…'],['astro','','… rè … đang sáng kìa.']);
  const w=await phone.list('cậu có tin là có phi hành gia không. hôm nay tớ không đùa đâu');S.f.told=[w];blip(83,.1,.06);phone.open(w,'2:14');await phone.me('cậu có tin là có phi hành gia không. hôm nay tớ không đùa đâu');play('title');await phone.typing(2600);
  await black(`${NAME[w]} đang nhập…`);phone.shut();finish(1)},{gone:1,phone:1});
 for(const[x,y,t]of[[4,22],[12,23],[2,18],[14,19],[7,17],[11,16],[3,25]].map((p,i)=>[...p,['Ngày một. Mưa cả ngày, có một con ốc sên bò qua cửa sổ.','Ngày hai. Có ăn sáng.','Ngày ba. Harris chơi sai nốt, cả bọn cười đến đau bụng.','Ngày bốn.','Ngày năm. Con mèo trên tủ có thêm râu.','Ngày sáu. Molly để dành một chỗ cạnh cửa sổ trong thư viện.','Ngày bảy. Một hộp sữa đậu còn lạnh.'][i]])){const m=thing(x,y,1,1,0,{solid:0,mark:1,step:async()=>{m.gone=1;got++;blip(62+got*3,.6,.12,'sine');goal(`Nhặt lại các vạch bút (${got}/7)`);await talk(t);if(t=='Ngày bốn.')await talk(['astra','down','…']);if(got==7){goal('Nói chuyện với phi hành gia');marker={x:astro.x,y:astro.y}}}})}
 thing(13,21,1,1,()=>talk('Một cái bàn học, chìm một nửa. Trên mặt bàn có hình trái tim đã bị gạch đi. Nét gạch đang nhoè dần.'),{desk:1});
 await light();await talk('Nước chỉ sâu tới mắt cá chân.',['astra','panic','…Đây là đâu?'],['astro','','… rè … rè … nghe rõ không? Tốt.'],['astro','','Cậu làm rơi bảy thứ.']);goal('Nhặt lại các vạch bút (0/7)');
},


});
